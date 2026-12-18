#!/usr/bin/env node
/**
 * Zero-dependency MCP stdio <-> Streamable HTTP bridge for VentureFellowships.
 * Connects any stdio MCP host (Claude Desktop, Cursor, Windsurf, Codex) to
 * https://venturefellowships.com/api/mcp using native Node >= 18 fetch.
 */

const DEFAULT_ENDPOINT = 'https://venturefellowships.com/api/mcp';
const args = process.argv.slice(2);

function getArgValue(flag) {
  const idx = args.indexOf(flag);
  return idx !== -1 && idx + 1 < args.length ? args[idx + 1] : '';
}

const endpoint = getArgValue('--url') || process.env.VF_MCP_URL || DEFAULT_ENDPOINT;

if (args.includes('--version') || args.includes('-v')) {
  process.stdout.write('venturefellowships-mcp 1.2.0\n');
  process.exit(0);
}

if (args.includes('--help') || args.includes('-h')) {
  process.stdout.write(
    [
      'venturefellowships-mcp — VentureFellowships MCP stdio-to-HTTP bridge',
      '',
      'Usage:',
      '  npx -y github:theguysaccount/venturefellowships-mcp',
      '  venturefellowships-mcp [--url https://venturefellowships.com/api/mcp] [--self-test]',
      '',
      'Environment:',
      '  VF_MCP_KEY  Optional paid review key from your secret manager',
      '  VF_MCP_URL  Override remote Streamable HTTP MCP endpoint',
      '',
    ].join('\n')
  );
  process.exit(0);
}

async function forwardJsonRpc(msg) {
  if (!msg || typeof msg !== 'object') return null;

  if (msg.method === 'ping' && msg.id !== undefined && msg.id !== null) {
    return { jsonrpc: '2.0', id: msg.id, result: {} };
  }

  const isNotification =
    msg.id === undefined || msg.id === null || String(msg.method || '').startsWith('notifications/');
  try {
    const paid=msg.method==='tools/call'&&['review_fellowship_memo','check_credits'].includes(msg.params?.name);
    if(paid&&endpoint!==DEFAULT_ENDPOINT)throw Error('Use the official endpoint');
    const token=paid?process.env.VF_MCP_KEY:'';
    if(token&&!/^vfmc_[a-f0-9]{64}$/.test(token))throw Error('Invalid key');
    const res = await fetch(endpoint, {
      redirect:'error',signal:AbortSignal.timeout(40000),
      method: 'POST',
      headers: {
        ...(token?{Authorization:'Bearer '+token}:{}),
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'User-Agent': args.includes('--self-test')?'MCP-Probe/1.2.0':'venturefellowships-mcp/1.2.0',
      },
      body: JSON.stringify(msg),
    });

    if (res.status === 202 || res.status === 204 || isNotification) {
      return null;
    }

    const text = await res.text();
    if (!text.trim()) return null;
    return JSON.parse(text);
  } catch (err) {
    if (isNotification) return null;
    return {
      jsonrpc: '2.0',
      id: msg.id,
      error: {
        code: -32603,
        message: 'Check the endpoint, key and connection.',
      },
    };
  }
}

async function runSelfTest() {
  const initRes = await forwardJsonRpc({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: {
      protocolVersion: '2025-03-26',
      clientInfo: { name: 'venturefellowships-mcp-self-test', version: '1.2.0' },
      capabilities: {},
    },
  });
  if (!initRes?.result?.serverInfo?.name) {
    throw new Error(`initialize failed: ${JSON.stringify(initRes)}`);
  }

  const notifRes = await forwardJsonRpc({
    jsonrpc: '2.0',
    method: 'notifications/initialized',
  });
  if (notifRes !== null) {
    throw new Error(`Expected null for notification, got: ${JSON.stringify(notifRes)}`);
  }

  const listRes = await forwardJsonRpc({
    jsonrpc: '2.0',
    id: 2,
    method: 'tools/list',
    params: {},
  });
  const toolNames = (listRes?.result?.tools || []).map((t) => t.name);
  for (const req of [
    'search_fellowships',
    'get_fellowship_rubric',
    'compare_fellowships',
    'match_fellowships_for_founder',
    'score_fellowship_memo',
    'get_pricing_and_checkout','prepare_checkout','check_credits','review_fellowship_memo',
  ]) {
    if (!toolNames.includes(req)) {
      throw new Error(`Missing expected tool "${req}" in [${toolNames.join(', ')}]`);
    }
  }

  const searchRes = await forwardJsonRpc({
    jsonrpc: '2.0',
    id: 3,
    method: 'tools/call',
    params: {
      name: 'search_fellowships',
      arguments: { track: 'Student & Early-Career VC', limit: 5 },
    },
  });
  if (!searchRes?.result?.content?.[0]?.text) {
    throw new Error(`search_fellowships returned empty content: ${JSON.stringify(searchRes)}`);
  }

  process.stdout.write(
    JSON.stringify({
      ok: true,
      endpoint,
      serverInfo: initRes.result.serverInfo,
      tools: toolNames,
    }) + '\n'
  );
}

if (args.includes('--self-test')) {
  runSelfTest()
    .then(() => process.exit(0))
    .catch((err) => {
      process.stderr.write(`Self-test failed: ${err?.message || err}\n`);
      process.exit(1);
    });
} else {
  let buffer = Buffer.alloc(0);
  let lspFraming = false;
  let pending = Promise.resolve();

  function enqueueMessage(rawJson) {
    pending = pending.then(async () => {
      let msg;
      try {
        msg = JSON.parse(rawJson);
      } catch {
        process.stdout.write(
          JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }) + '\n'
        );
        return;
      }
      const reply = await forwardJsonRpc(msg);
      if (!reply) return;
      const out = JSON.stringify(reply);
      if (lspFraming) {
        const bytes = Buffer.byteLength(out, 'utf8');
        process.stdout.write(`Content-Length: ${bytes}\r\n\r\n${out}`);
      } else {
        process.stdout.write(out + '\n');
      }
    });
  }

  function drainBuffer() {
    while (buffer.length > 0) {
      const head = buffer.slice(0, 64).toString('utf8');
      if (/^Content-Length:\s*\d+/i.test(head)) {
        lspFraming = true;
        const headerEnd = buffer.indexOf('\r\n\r\n');
        if (headerEnd === -1) return;
        const headerText = buffer.slice(0, headerEnd).toString('utf8');
        const m = headerText.match(/Content-Length:\s*(\d+)/i);
        if (!m) {
          buffer = Buffer.alloc(0);
          return;
        }
        const len = Number(m[1]);
        const bodyStart = headerEnd + 4;
        if (buffer.length < bodyStart + len) return;
        const rawJson = buffer.slice(bodyStart, bodyStart + len).toString('utf8');
        buffer = buffer.slice(bodyStart + len);
        enqueueMessage(rawJson);
      } else {
        const nl = buffer.indexOf('\n');
        if (nl === -1) return;
        const line = buffer.slice(0, nl).toString('utf8').trim();
        buffer = buffer.slice(nl + 1);
        if (line) enqueueMessage(line);
      }
    }
  }

  process.stdin.on('data', (chunk) => {
    buffer = Buffer.concat([buffer, chunk]);
    drainBuffer();
  });

  process.stdin.on('end', () => {
    const tail = buffer.toString('utf8').trim();
    if (tail) enqueueMessage(tail);
    pending.then(() => process.exit(0));
  });
}
