import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

test('the published skill contains only the declared runtime and its guidance',()=>{
 const root='considered'
 const files=fs.readdirSync(root,{recursive:true}).filter(f=>fs.statSync(path.join(root,f)).isFile()).map(f=>f.split(path.sep).join('/'))
 const manifest=JSON.parse(fs.readFileSync('considered/scripts/package-files.json'))
 assert.deepEqual(files.sort(),manifest.sort())
 for(const file of files.filter(f=>f.endsWith('.md'))){
  const text=fs.readFileSync(path.join(root,file),'utf8')
  for(const [,href] of text.matchAll(/\]\(([^)]+)\)/g)){
   if(/^(https?:|#)/.test(href))continue
   const dest=path.posix.join(path.posix.dirname(file),href.split('#')[0])
   assert.ok(files.includes(dest),file+' refers to missing '+href)
  }
 }
})
