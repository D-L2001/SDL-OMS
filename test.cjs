const assert=require('node:assert/strict'),fs=require('fs')
const el={},document={querySelector:s=>el[s]??={close(){},showModal(){}}},window={addEventListener(){}},localStorage={getItem(){return null},setItem(){}}
eval(fs.readFileSync('app.js','utf8')+`
assert.equal(P.reduce((a,p,i)=>a+stock(i),0),265)
assert.deepEqual(low(),[1,3])
let x={id:'test',s:0,lines:[[0,1,240000],[1,7,180000]]}
ship(x);assert.equal(stock(0),41);assert.equal(x.s,0)
let y=db.o[0];assert.equal(total(y),1200000)
ship(y);ship(y);assert.equal(stock(0),36)
db.a.push({i:1,id:'PNtest',q:14,done:false});receive(0);let submit=form.onsubmit;submit({preventDefault(){}});submit({preventDefault(){}});assert.equal(stock(1),20)
assert.deepEqual(low(),[3])
for(let n=0;n<5;n++)go(n)
console.log('PASS')
`)
