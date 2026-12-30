const assert=require('node:assert/strict');
const test=require('node:test');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const Voice=require('./voice.js');
const get=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
function tone(sr,hz,len=sr){
  return Float32Array.from({length:len},(_,i)=>.2*Math.sin(2*Math.PI*i*hz/sr));
}
function processTone(sr,hz,config){
  const v=new Voice(sr);
  v.set(config);
  const y=v.render(tone(sr,hz),new Float32Array(sr));
  let count=0;
  for(let j=sr/2;j<sr;j++)if(y[j-1]<0&&y[j]>=0)count++;
  return {v,y,pitch:count*2};
}
for(const sr of [44100,48000,96000]){
  test('pitch tracking and transposition at '+sr+' Hz',()=>{
    for(const [hz,shift] of [[110,7],[180,4],[220,-3]]){
      const {v,pitch}=processTone(sr,hz,{pitch:shift,form:12});
      assert.ok(Math.abs(v.f0-hz)<2);
      assert.ok(Math.abs(pitch-hz*2**(shift/12))<=3);
    }
  });
}
test('resonance moves independently of fundamental pitch',()=>{
  const a=processTone(48000,130,{pitch:6,form:22});
  const b=processTone(48000,130,{pitch:6,form:8});
  assert.ok(Math.abs(a.pitch-b.pitch)<=2);
  assert.notDeepEqual(a.y.subarray(30000,30100),b.y.subarray(30000,30100));
});
test('dry comparison preserves fundamental',()=>{
  assert.equal(processTone(48000,160,{pitch:10,bypass:true}).pitch,160);
});
test('silence stays silent and reports no pitch',()=>{
  const v=new Voice(48000),y=new Float32Array(10000);
  v.render(undefined,y);assert.ok(y.every(x=>x===0));assert.equal(v.f0,0);
});
test('rendering in 128-frame blocks is sample accurate',()=>{
  const x=tone(48000,140,32768),y=new Float32Array(x.length);
  const a=new Voice(48000),b=new Voice(48000);
  for(let i=0;i<x.length;i+=128)a.render(x.subarray(i,i+128),y.subarray(i,i+128));
  assert.deepEqual(y,b.render(x,new Float32Array(x.length)));
});
test('processing handles abrupt changes and limits the output',()=>{
  const v=new Voice(48000);
  const pulse=Float32Array.from({length:128},(_,i)=>i%2?2:-2);
  for(let i=0;i<250;i++){
    v.set({pitch:i%2?12:-6,body:8,form:i%2?32:-18,level:12,air:9});
    assert.ok(v.render(pulse,new Float32Array(128)).every(x=>Number.isFinite(x)&&Math.abs(x)<=1));
  }
});
test('all 25 voices have distinct settings and matching AniList IDs',()=>{
  const cast=vm.runInNewContext(get('studio.js').split('const $=')[0]+'\ncast');
  assert.equal(cast.length,25);assert.equal(cast[0].name,'Shuri Himejima');
  assert.equal(new Set(cast.map(x=>x.name)).size,25);
  assert.equal(new Set(cast.map(x=>[x.pitch,x.form,x.body,x.air].join())).size,25);
  for(const p of cast){
    const id=new URL(p.source).pathname.split('/')[2];
    assert.ok(new URL(p.img).hostname.endsWith('.anilist.co'));
    assert.ok(p.img.includes(id));
  }
});
test('the worklet captures processed samples and flushes a partial block',()=>{
  const messages=[];
  let Processor;
  const sandbox={sampleRate:48000,AudioWorkletProcessor:class{
    constructor(){this.port={postMessage:m=>messages.push(structuredClone(m))}}
  },registerProcessor:(name,cls)=>{assert.equal(name,'kasane-voice');Processor=cls}};
  vm.runInNewContext(get('voice.js'),sandbox);
  const node=new Processor({processorOptions:{pitch:5}});
  node.port.onmessage({data:{type:'start'}});
  const x=tone(48000,180,128*65);
  for(let j=0;j<x.length;j+=128)node.process([[x.subarray(j,j+128)]],[[new Float32Array(128)]]);
  node.port.onmessage({data:{type:'finish'}});
  // The processor drains exactly the 48 ms algorithmic delay after Finish.
  for(let j=0;j<18;j++)node.process([[]],[[new Float32Array(128)]]);
  assert.equal(messages.reduce((n,m)=>n+(m.pcm?.length||0),0),x.length);
  assert.ok(messages.some(m=>m.peak>0));
  assert.equal(messages.filter(m=>m.end).length,1);
});

test('recording is capped at 60 seconds independent of tab timers',()=>{
  let captured=0, ends=0, Processor;
  const sr=8000;
  const sandbox={sampleRate:sr,AudioWorkletProcessor:class{
    constructor(){this.port={postMessage:m=>{if(m.pcm)captured+=m.pcm.length;if(m.end)ends++}}}
  },registerProcessor:(_,cls)=>Processor=cls};
  vm.runInNewContext(get('voice.js'),sandbox);
  const node=new Processor({processorOptions:{}});
  node.port.onmessage({data:{type:'start'}});
  for(let i=0;i<sr*61;i+=128)node.process([[]],[[new Float32Array(128)]]);
  assert.equal(captured,sr*60);
  assert.equal(ends,1);
});
