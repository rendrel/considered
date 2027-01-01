// Preload only inside child tests. Mark attempts even if the caller catches errors.
if (process.env.CONSIDERED_TEST_GUARD==='yes'){
 const deny=()=>{process.stderr.write('Unexpected external operation\n');process.exit(77)}
 for(const [mod,methods] of Object.entries({
  net:['connect','createConnection'],http:['request','get'],https:['request','get'],
  dns:['lookup','resolve'],dgram:['createSocket'],tls:['connect'],
  child_process:['spawn','spawnSync','exec','execFile','execFileSync','execSync','fork']
 }))for(const method of methods)require('node:'+mod)[method]=deny
 require('node:net').Socket.prototype.connect=deny
 globalThis.fetch=deny
 require('node:module').syncBuiltinESMExports()
}
