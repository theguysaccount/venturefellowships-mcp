import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
const mock='data:text/javascript,'+encodeURIComponent('globalThis.fetch=async(url,opts)=>Response.json({jsonrpc:"2.0",id:1,result:{authorized:opts.headers.Authorization==="Bearer "+process.env.VF_MCP_KEY,redirect:opts.redirect}})');
function call(name,override=false){
 const key='vfmc_'+'1'.repeat(64);
 const ret=spawnSync(process.execPath,['--import',mock,'bin/venturefellowships-mcp.mjs'],{
   encoding:'utf8',env:{VF_MCP_KEY:key,...(override?{VF_MCP_URL:'https://example.org/api/mcp'}:{})},
   input:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name,arguments:{}}})+'\n',timeout:5000
 });
 assert.equal(ret.status,0);assert(!(ret.stdout+ret.stderr).includes(key));return JSON.parse(ret.stdout);
}
test('Keep credentials off free calls and reject redirects',()=>assert.deepEqual(call('search_fellowships').result,{authorized:false,redirect:'error'}));
test('Allow a key for the two protected tools',()=>{for(const t of ['check_credits','review_fellowship_memo'])assert.deepEqual(call(t).result,{authorized:true,redirect:'error'})});
test('Block paid calls when an endpoint override is set',()=>assert(call('review_fellowship_memo',true).error));
