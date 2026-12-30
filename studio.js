const cast = [
  {"name": "Shuri Himejima", "show": "High School DxD", "mood": "Gentle · warm", "pitch": 6.5, "form": 16, "body": 1, "air": 2, "level": 1, "source": "https://anilist.co/character/199905/Shuri-Himejima", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b199905-N2k5bNup806g.png"},
  {"name": "Yoruichi Shihouin", "show": "Bleach", "mood": "Smoky · playful", "pitch": 4, "form": 12, "body": 2.5, "air": 3, "level": 1, "source": "https://anilist.co/character/908/Yoruichi-Shihouin", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b908-JSYUkJLCw1f0.png"},
  {"name": "Tsunade", "show": "Naruto", "mood": "Deep · grounded", "pitch": 2.5, "form": 8, "body": 4, "air": 1.5, "level": 0, "source": "https://anilist.co/character/2767/Tsunade-Senju", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b2767-r61Cj9v8I0wl.png"},
  {"name": "Boa Hancock", "show": "One Piece", "mood": "Regal · clear", "pitch": 6, "form": 18, "body": -1, "air": 3.5, "level": 1, "source": "https://anilist.co/character/16342/Hancock-Boa", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b16342-kVOF6V5Q94go.png"},
  {"name": "Esdeath", "show": "Akame ga Kill!", "mood": "Icy · commanding", "pitch": 4.5, "form": 14, "body": 1, "air": 5, "level": 0, "source": "https://anilist.co/character/65239/Esdeath", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b65239-2S3t2vSyUew9.png"},
  {"name": "Albedo", "show": "Overlord", "mood": "Silky · dramatic", "pitch": 7.5, "form": 19, "body": 1.5, "air": 3, "level": 1, "source": "https://anilist.co/character/89122/Albedo", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b89122-Gj7MBs7F5cMJ.png"},
  {"name": "Rangiku Matsumoto", "show": "Bleach", "mood": "Warm · teasing", "pitch": 5.5, "form": 16, "body": 3, "air": 3.5, "level": 0, "source": "https://anilist.co/character/904/Rangiku-Matsumoto", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b904-bdfi2xqHicCj.png"},
  {"name": "Fubuki", "show": "One Punch Man", "mood": "Cool · composed", "pitch": 5, "form": 17, "body": 0, "air": 4, "level": 1, "source": "https://anilist.co/character/81931/Fubuki", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b81931-fmouMoprPVbV.png"},
  {"name": "Yor Forger", "show": "Spy × Family", "mood": "Soft · bright", "pitch": 8, "form": 23, "body": -1, "air": 4.5, "level": 1, "source": "https://anilist.co/character/138102/Yor-Forger", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b138102-ZOAu9jI2d5ke.png"},
  {"name": "Retsu Unohana", "show": "Bleach", "mood": "Quiet · smooth", "pitch": 4.5, "form": 10, "body": 2, "air": -1, "level": 1, "source": "https://anilist.co/character/3845/Retsu-Unohana", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b3845-B0r5OCEkdJOR.png"},
  {"name": "Makima", "show": "Chainsaw Man", "mood": "Calm · close", "pitch": 5.5, "form": 13, "body": 0, "air": 1, "level": 1, "source": "https://anilist.co/character/137080/Makima", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b137080-UHcynYNjb5ZU.png"},
  {"name": "Nico Robin", "show": "One Piece", "mood": "Mellow · dry", "pitch": 3, "form": 10, "body": 3, "air": 0, "level": 0, "source": "https://anilist.co/character/61/Robin-Nico", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b61-ywXUyyocEEqt.png"},
  {"name": "Midnight", "show": "My Hero Academia · Nemuri Kayama", "mood": "Velvety · bold", "pitch": 5, "form": 12, "body": 3.5, "air": 4, "level": -1, "source": "https://anilist.co/character/127427/Nemuri-Kayama", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b127427-urv42J2E7TZ2.png"},
  {"name": "Venelana Gremory", "show": "High School DxD", "mood": "Rich · elegant", "pitch": 4, "form": 11, "body": 3, "air": -1.5, "level": 1, "source": "https://anilist.co/character/198013/Venelana-Gremory", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b198013-8TObdlHvCmUk.jpg"},
  {"name": "Grayfia Lucifuge", "show": "High School DxD", "mood": "Precise · cool", "pitch": 4, "form": 15, "body": -1.5, "air": 2.5, "level": 1, "source": "https://anilist.co/character/58345/Grayfia-Lucifuge", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b58345-IpPKSXuiAQEi.jpg"},
  {"name": "Shizuka Marikawa", "show": "Highschool of the Dead", "mood": "Light · airy", "pitch": 8.5, "form": 25, "body": 1, "air": 5.5, "level": 0, "source": "https://anilist.co/character/6046/Shizuka-Marikawa", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b6046-Ay3cdQMsDdFv.png"},
  {"name": "Wiz", "show": "KonoSuba", "mood": "Tender · round", "pitch": 7, "form": 17, "body": 2, "air": 1, "level": 1, "source": "https://anilist.co/character/120655/Wiz", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b120655-LfUD7Mb1Mncg.jpg"},
  {"name": "Freya", "show": "DanMachi", "mood": "Low · luminous", "pitch": 3.5, "form": 14, "body": 2, "air": 4, "level": 0, "source": "https://anilist.co/character/142533/Freya", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b142533-8HA0L1bjmF2P.png"},
  {"name": "Shion", "show": "That Time I Got Reincarnated as a Slime", "mood": "Energetic · strong", "pitch": 6.5, "form": 22, "body": 2, "air": 5, "level": 0, "source": "https://anilist.co/character/128033/Shion", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b128033-fLbTgW4M2yj3.png"},
  {"name": "Mirajane Strauss", "show": "Fairy Tail", "mood": "Bright · sweet", "pitch": 9, "form": 24, "body": 0, "air": 3, "level": 1, "source": "https://anilist.co/character/5190/Mirajane-Strauss", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b5190-Xql1rGKUv1ql.png"},
  {"name": "Erza Scarlet", "show": "Fairy Tail", "mood": "Firm · resonant", "pitch": 4.5, "form": 15, "body": 2.5, "air": 2, "level": 1, "source": "https://anilist.co/character/5189/Erza-Scarlet", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b5189-GR1xdok9SFsN.jpg"},
  {"name": "Balalaika", "show": "Black Lagoon", "mood": "Dark · gravelly", "pitch": 1, "form": 5, "body": 4.5, "air": -2, "level": 0, "source": "https://anilist.co/character/461/Balalaika", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b461-1hBKMLSpTY0e.png"},
  {"name": "Echidna", "show": "Re:Zero", "mood": "Crisp · curious", "pitch": 7, "form": 22, "body": -2, "air": 4, "level": 1, "source": "https://anilist.co/character/129330/Echidna", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b129330-ZUtYw4n7N0uH.png"},
  {"name": "Mamako Oosuki", "show": "Do You Love Your Mom and Her Two-Hit Multi-Target Attacks?", "mood": "Kind · sunny", "pitch": 7.5, "form": 20, "body": 2.5, "air": 1.5, "level": 0, "source": "https://anilist.co/character/141136/Mamako-Oosuki", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b141136-MPmK9rmwGKsF.png"},
  {"name": "Irene Belserion", "show": "Fairy Tail", "mood": "Deep · imperial", "pitch": 2, "form": 9, "body": 3.5, "air": 3, "level": 0, "source": "https://anilist.co/character/129635/Irene-Belserion", "img": "https://s4.anilist.co/file/anilistcdn/character/large/b129635-5Gq5tyFpjI00.jpg"}
];
'use strict';
const $=id=>document.getElementById(id);
const fields=[
  ['pitch','Pitch',-6,12,.5,' st'],['form','Resonance',-18,32,1,'%'],
  ['body','Warmth',-8,8,.5,' dB'],['air','Air',-6,9,.5,' dB'],
  ['level','Output gain',-18,12,.5,' dB']
];
let page=0, index=0, bypass=false, ctx, moduleReady, node, stream, source, send;
let drainTimeout, pendingStop=false, captureRate=48000, connecting=false;
let clip=null, playing=false, busy=false, recording=false, finishing=false, takeURL='', chunks=[], timer, started;
const state={}, slots=$('bank'), choose=$('choose');
const signed=x=>(x>0?'+':'')+x;
const post=()=>{if(node)node.port.postMessage({...state,bypass})};
function note(text,warn=false){
  $('notice').textContent=text;
  $('notice').classList.toggle('warn',warn);
}
function showKnobs(){
  for(const [key,,,,,unit] of fields){
    $(key).value=state[key];
    $(key+'Val').textContent=signed(state[key])+unit;
  }
  $('compare').setAttribute('aria-pressed',String(bypass));
  $('compare').textContent=bypass?'Hear effect':'Hear original';
  post();
}
function numbers(){
  const p=cast[index], r=Number($('range').value);
  Object.assign(state,{pitch:p.pitch-[0,3.5,6][r],form:p.form-[0,8,15][r],body:p.body,air:p.air,level:p.level});
  bypass=false;
  showKnobs();
}
function gallery(){
  slots.replaceChildren();
  $('page').textContent=(page*5+1)+'–'+(page*5+5)+' / 25';
  const start=page*5;
  for(let i=start;i<start+5;i++){
    const v=cast[i],btn=document.createElement('button');
    btn.className='family';
    btn.dataset.initials=v.name.split(' ').map(w=>w[0]).join('');
    btn.setAttribute('aria-pressed',String(i===index));
    const pic=new Image();
    pic.referrerPolicy='no-referrer';
    pic.alt='';
    pic.onerror=()=>{pic.hidden=true;btn.title='Portrait unavailable · '+v.name};
    pic.src=v.img;
    const label=document.createElement('span'),sub=document.createElement('small');
    label.textContent=v.name; sub.textContent=v.mood; label.append(sub);
    btn.append(pic,document.createElement('b'),label);
    btn.onclick=()=>selectVoice(i);
    slots.append(btn);
  }
  slots.scrollLeft=0;
}
function selectVoice(i){
  const p=cast[i];
  index=i;
  if($('search').value){$('search').value='';filterVoices()}
  choose.value=i;
  $('rank').textContent='Voice '+String(i+1).padStart(2,'0')+' / 25 · '+p.mood;
  $('name').textContent=p.name;
  $('tag').textContent=p.show;
  $('credit').href=p.source;
  if(page!==Math.floor(i/5)||!slots.childElementCount){
    page=Math.floor(i/5);
    gallery();
  }
  [...slots.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(page*5+j===i)));
  const item=slots.children[i%5];
  if(item)slots.scrollLeft=Math.max(0,item.offsetLeft-slots.offsetLeft-(slots.clientWidth-item.clientWidth)/2);
  numbers();
}
for(const [key,title,min,max,step] of fields){
  const label=document.createElement('label'),input=document.createElement('input'),out=document.createElement('output');
  label.htmlFor=key;label.textContent=title;out.id=key+'Val';
  input.type='range';Object.assign(input,{id:key,min,max,step});
  input.oninput=()=>{state[key]=Number(input.value);bypass=false;showKnobs()};
  label.append(out,input);$('knobs').append(label);
}
function filterVoices(){
  const term=$('search').value.toLowerCase().trim();
  choose.replaceChildren();
  cast.forEach((p,i)=>{
    if((p.name+' '+p.show+' '+p.mood).toLowerCase().includes(term))
      choose.add(new Option(String(i+1).padStart(2,'0')+' · '+p.name,i));
  });
  const size=choose.options.length;
  choose.disabled=!size;
  if(term)choose.add(new Option(size?size+' found · choose a voice':'No matches',''),0);
  choose.value=term?'':String(index);
}
$('search').oninput=filterVoices;
$('search').onkeydown=e=>{
  if(e.key==='Enter'&&choose.options.length>1)selectVoice(Number(choose.options[1].value));
};
filterVoices();
choose.onchange=()=>{if(choose.value!=='')selectVoice(Number(choose.value))};
$('next').onclick=()=>{page=(page+1)%5;gallery()};
$('prev').onclick=()=>{page=(page+4)%5;gallery()};
$('compare').onclick=()=>{bypass=!bypass;showKnobs()};
$('reset').onclick=$('range').onchange=numbers;
selectVoice(0);
document.querySelectorAll('a[href="#guide"]').forEach(a=>a.onclick=()=>{$('guide').open=true});

const labelOf=id=>$(id).selectedOptions[0]?.textContent||'';
const isCable=name=>/\b(?:vb[- ]?audio|cable)\b/i.test(name);
function controls(){
  const live=!!stream;
  $('mode').textContent=live?(recording?'Recording':$('monitor').checked?'Mic on · sending':'Mic on · isolated'):(playing?'Playing clip':'Mic off');
  $('mode').classList.toggle('live',live||playing);
  $('mic').textContent=live?'Stop mic':'Start mic';
  $('mic').disabled=(busy||finishing||connecting)&&!live;
  $('demo').disabled=$('open').disabled=busy||live||finishing||connecting;
  $('demo').textContent=playing?'Stop playback':'Play demo';
  $('open').parentNode.style.opacity=(busy||live) ? .45 : 1;
  $('play').textContent=playing?'Stop':'Play clip';
  $('clipTools').hidden=!clip||live||finishing;
  $('record').disabled=!live||finishing||busy;
  $('record').textContent=recording?'■ Finish':'● Record';
  $('record').setAttribute('aria-pressed',String(recording));
  $('monitor').disabled=!live||busy||connecting;
  $('cable').disabled=busy||connecting||finishing||playing||!('setSinkId' in (window.AudioContext?.prototype||{}));
  const cable=isCable(labelOf('sink'));
  $('path').textContent=cable?
    (live&&$('monitor').checked?'In your game choose CABLE Output':'Cable selected · sending off'):
    (live&&$('monitor').checked?'Sending to '+labelOf('sink'):'Game output off');
  $('input').disabled=busy||recording||finishing;
  $('sink').disabled=busy||connecting||finishing||!('setSinkId' in (window.AudioContext?.prototype||{}));
  $('export').disabled=busy;
}
function lock(x){busy=x;controls()}
const cv=$('wave'),g=cv.getContext('2d'), levels=new Float32Array(114);
function plot(v=0,f=0){
  levels.copyWithin(0,1);levels[levels.length-1]=Math.min(1,Math.sqrt(v)*1.4);
  g.clearRect(0,0,cv.width,cv.height);
  for(let i=0;i<levels.length;i++){
    const h=Math.max(2,levels[i]*125);
    g.fillStyle=levels[i]>.95?'#ffb3aa':'#cca6ff';
    g.fillRect(5+i*8,74-h/2,5,h);
  }
  $('meter').textContent=(f?Math.round(f)+' Hz in · ':'')+(v>.0001?Math.round(20*Math.log10(v))+' dBFS':'Output · idle');
}
function idle(){levels.fill(0);plot()}
async function audio(){
  if(!window.AudioContext)throw Error('Open Kasane in a current desktop browser.');
  if(!ctx){
    ctx=new AudioContext({latencyHint:'interactive'});
    ctx.addEventListener?.('sinkchange',()=>{
      if(stream&&$('monitor').checked&&$('sink').value!==(ctx.sinkId||'')){
        mute();note('The output device changed. Check your selection before sending again.',true);
      }
    });
    if(ctx.audioWorklet){
      const code=Kasane.toString()+'\n'+installKasane.toString()+'\ninstallKasane();';
      const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
      moduleReady=ctx.audioWorklet.addModule(url).then(()=>true,()=>false).finally(()=>URL.revokeObjectURL(url));
    }
  }
  await ctx.resume();
  if(!await moduleReady)throw Error('Audio worklets are unavailable. Try Chrome or Edge over HTTPS.');
}
async function devices(){
  if(!navigator.mediaDevices?.enumerateDevices)return;
  const list=await navigator.mediaDevices.enumerateDevices();
  for(const [id,kind,label] of [['input','audioinput','System default'],['sink','audiooutput','Default output']]){
    const box=$(id), old=box.value;
    const options=list.filter(d=>d.kind===kind&&d.deviceId&&d.deviceId!=='default'&&d.deviceId!=='communications');
    box.replaceChildren(new Option(label,''));
    options.forEach((d,i)=>box.add(new Option(d.label||label+' '+(i+1),d.deviceId)));
    if(options.some(d=>d.deviceId===old))box.value=old;
    else if(old && stream){
      mute();note('A device disconnected. Check your routing before sending audio.',true);
    }
  }
}
function mute(){
  $('monitor').checked=false;
  if(send&&stream){send.gain.cancelScheduledValues(ctx.currentTime);send.gain.value=0}
  controls();
}
async function route(dest=$('sink').value){
  if(dest && !ctx.setSinkId)throw Error('This browser only supports the default output.');
  if(ctx.setSinkId && ctx.sinkId!==dest)await ctx.setSinkId(dest);
}
function wire(src,live){
  source=src;
  node=new AudioWorkletNode(ctx,'kasane-voice',{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1],channelCount:1,channelCountMode:'explicit',processorOptions:{...state,bypass}});
  send=ctx.createGain();
  send.gain.value=live?0:1;
  source.connect(node).connect(send).connect(ctx.destination);
  node.onprocessorerror=()=>{stop();note('The audio engine stopped. Reload this page to restart.',true)};
  node.port.onmessage=({data})=>{
    if(data.pcm && (recording||finishing))chunks.push(data.pcm);
    if(data.end && (recording||finishing))finishTake();
    if(data.peak!==undefined)plot(data.peak,data.f0);
  };
}
function disconnect(){
  if(source)source.disconnect();
  if(send)send.disconnect();
  if(node){
    node.disconnect();
    node.port.onmessage=null;
    node.port.close();
  }
  node=source=send=null;
  idle();
}
function stop(){
  if(playing){
    playing=false;
    if(source){source.onended=null;try{source.stop()}catch{}}
  }
  if(stream){
    mute();
    for(const t of stream.getTracks()){t.onended=null;t.stop()}
    stream=null;
  }
  $('monitor').checked=false;
  if(recording||finishing){
    pendingStop=true;
    if(source){source.disconnect();source=null}
    if(recording)endTake();
    controls();
    return;
  }
  disconnect();
  controls();
}
let micRequest=0;
async function startMic(){
  const request=++micRequest;
  stop(); lock(true);
  let incoming;
  try{
    if(!navigator.mediaDevices?.getUserMedia)throw Error('Mic access requires HTTPS or a trusted local page.');
    await audio();
    note('Allow microphone access when prompted. Live output starts muted.');
    const id=$('input').value;
    incoming=await navigator.mediaDevices.getUserMedia({audio:{
      ...(id?{deviceId:{exact:id}}:{}),channelCount:1,
      echoCancellation:false,noiseSuppression:true,autoGainControl:false
    }});
    if(request!==micRequest){incoming.getTracks().forEach(t=>t.stop());return}
    await devices();await route();
    if(request!==micRequest){incoming.getTracks().forEach(t=>t.stop());return}
    stream=incoming;
    const track=stream.getAudioTracks()[0];
    track.onended=()=>{stop();note('The microphone disconnected. Choose an input and start again.',true)};
    const active=track.getSettings().deviceId;
    if(active&&[...$('input').options].some(o=>o.value===active))$('input').value=active;
    wire(ctx.createMediaStreamSource(stream),true);
    note('Mic is on. Record a test or choose an output and turn on live sending. Use headphones.');
  }catch(e){
    if(incoming)incoming.getTracks().forEach(t=>t.stop());
    stop();note(e.name==='NotAllowedError'?'Mic access was blocked. Allow it in site settings or try Play demo.':e.message,true);
  }finally{lock(false)}
}
$('mic').onclick=()=>{if(stream){micRequest++;stop();note('Mic stopped.')}else startMic()};
$('input').onchange=()=>{if(stream)startMic()};
$('sink').onchange=async()=>{
  if(playing)stop();
  mute();connecting=true;controls();
  try{
    if(ctx&&stream)await route();
    note(stream?'Output changed. Turn on live sending when you’re ready.':'Output selected for live voice. Clips play through the system default device.');
  }catch(e){$('sink').value='';note('Could not select that output. Refresh the device list and retry.',true)}
  finally{connecting=false;controls()}
};
$('cable').onclick=async()=>{
  if(!stream){note('Start the mic first to show the available audio devices.');return}
  mute();
  try{await devices()}catch{note('Could not list audio devices.',true);return}
  const cable=[...$('sink').options].find(o=>/\bcable input\b/i.test(o.textContent));
  if(!cable){
    note('CABLE Input was not found. Check your virtual cable installation, refresh devices or choose an output manually.',true);
    return;
  }
  $('sink').value=cable.value;
  await $('sink').onchange();
  if($('sink').value===cable.value)note('Turn on live sending. In your game or Discord select CABLE Output as the microphone.');
};
$('monitor').onchange=()=>{
  if(!send||!stream)return;
  const micName=stream.getAudioTracks()[0].label||labelOf('input');
  if($('monitor').checked&&isCable(micName)&&(isCable(labelOf('sink'))||!$('sink').value)){
    mute();note('To avoid feedback, choose a physical microphone before sending to the virtual cable.',true);return;
  }
  if($('monitor').checked && ($('sink').value!==(ctx.sinkId||''))){
    mute();note('Choose the output again before you send audio.',true);return;
  }
  send.gain.setTargetAtTime($('monitor').checked?1:0,ctx.currentTime,.005);
  note($('monitor').checked?'Sending to '+$('sink').selectedOptions[0].textContent+'. Keep this tab open.':'Live sending is off. You can still record a test.');
  controls();
};
$('refresh').onclick=async()=>{
  try{await devices();note('Device list refreshed. Start the mic to reveal device names.')}
  catch{note('Cannot list devices in this browser.',true)}
};
navigator.mediaDevices?.addEventListener?.('devicechange',()=>{if(stream){
    mute();note('Audio devices changed. Check the input and output, then turn live sending back on.',true);
  }
  devices().then(controls).catch(()=>{})});
window.addEventListener('pagehide',()=>{micRequest++;stop();ctx?.close();ctx=null;moduleReady=null});

function wav(samples,sr){
  const bytes=new ArrayBuffer(44+samples.length*2),d=new DataView(bytes);
  function text(i,s){for(let j=0;j<s.length;j++)d.setUint8(i+j,s.charCodeAt(j))}
  text(0,'RIFF');d.setUint32(4,bytes.byteLength-8,true);text(8,'WAVEfmt ');
  d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);
  d.setUint32(24,sr,true);d.setUint32(28,sr*2,true);d.setUint16(32,2,true);d.setUint16(34,16,true);
  text(36,'data');d.setUint32(40,samples.length*2,true);
  for(let i=0;i<samples.length;i++)d.setInt16(44+2*i,Math.round(32767*Math.min(1,Math.max(-1,samples[i]))),true);
  return new Blob([bytes],{type:'audio/wav'});
}
function play(){
  stop();
  const src=ctx.createBufferSource();
  src.buffer=clip;wire(src,false);
  src.onended=()=>setTimeout(()=>{if(source===src){stop();note('Clip finished. Change a voice or adjust the sliders and play it again.')}},100);
  playing=true;controls();src.start();
}
async function readClip(file){
  if(stream||busy)return;
  stop();lock(true);
  try{
    if(file&&file.size>12*1024*1024)throw Error('Choose a file under 12 MiB.');
    await audio();await route('');
    const data=file?await file.arrayBuffer():Uint8Array.from(atob($('sample').getAttribute('src').split(',')[1]),c=>c.charCodeAt(0)).buffer;
    const decoded=await ctx.decodeAudioData(data);
    if(decoded.duration>60)throw Error('Choose a clip up to 60 seconds long.');
    const mono=ctx.createBuffer(1,decoded.length+Math.round(ctx.sampleRate*.06),ctx.sampleRate);
    const dest=mono.getChannelData(0);
    for(let ch=0;ch<decoded.numberOfChannels;ch++){
      const channel=decoded.getChannelData(ch);
      for(let i=0;i<decoded.length;i++)dest[i]+=channel[i]/decoded.numberOfChannels;
    }
    clip=mono;
    note((file?'Your clip':'Synthetic demo')+' · '+decoded.duration.toFixed(1)+' seconds. Select another voice to compare.');
    play();
  }catch(e){stop();note(e.message||'Could not decode that clip. Try a short WAV or MP3.',true)}
  finally{lock(false)}
}
$('demo').onclick=()=>{if(playing){stop();note('Stopped.')}else readClip()};
$('open').onchange=e=>{const f=e.target.files[0];if(f)readClip(f);e.target.value=''};
$('play').onclick=async()=>{
  if(playing){stop();note('Stopped.');return}
  try{await audio();await route('');play()}catch(e){stop();note(e.message,true)}
};
$('forget').onclick=()=>{stop();clip=null;controls();note('Clip cleared.')};
$('export').onclick=()=>{
  if(!clip||busy)return;
  stop();lock(true);
  const settings={...state,bypass},who=index,src=clip.getChannelData(0),sr=clip.sampleRate;
  const engine=new Kasane(sr);engine.set(settings);
  const y=new Float32Array(src.length);
  let i=0;
  function step(){
    const end=Math.min(i+32768,src.length);
    engine.render(src.subarray(i,end),y.subarray(i,end));
    i=end;
    if(i<src.length){note('Rendering '+Math.round(100*i/src.length)+'%');setTimeout(step,0);return}
    const link=document.createElement('a');
    const length=src.length-Math.round(sr*.06);
    link.href=URL.createObjectURL(wav(y.subarray(engine.delay,engine.delay+length),sr));
    link.download='kasane-'+(settings.bypass?'original':String(who+1).padStart(2,'0'))+'.wav';
    link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    note('WAV ready.');lock(false);
  }
  step();
};

function discard(){
  const el=$('take').querySelector('audio');
  el.pause();el.removeAttribute('src');el.load();
  if(takeURL)URL.revokeObjectURL(takeURL);
  takeURL='';$('take').hidden=true;
}
function finishTake(){
  clearTimeout(drainTimeout);clearInterval(timer);
  const limit=Math.min(captureRate*60,chunks.reduce((n,c)=>n+c.length,0));
  const data=new Float32Array(limit);
  let pos=0;
  for(const c of chunks){
    if(pos>=limit)break;
    data.set(c.subarray(0,limit-pos),pos);pos+=c.length;
  }
  chunks=[];finishing=recording=false;
  if(limit){
    discard();
    takeURL=URL.createObjectURL(wav(data,captureRate));
    $('take').querySelector('audio').src=$('saveTake').href=takeURL;
    $('take').hidden=false;
    $('timer').textContent=(limit/captureRate).toFixed(1)+'s · recording ready';
    note('Your take is ready. Playback uses the browser’s default device. Save it before recording again.');
  }
  if(pendingStop){pendingStop=false;disconnect()}
  controls();
}
function endTake(){
  clearInterval(timer);
  recording=false;finishing=true;controls();
  drainTimeout=setTimeout(()=>{
    if(!finishing)return;
    finishTake();
    note('The device stopped responding. Only audio already received was saved.',true);
  },1600);
  node.port.postMessage({type:'finish'});
}
$('record').onclick=()=>{
  if(!stream||!node)return;
  if(recording){endTake();return}
  if(takeURL&&!confirm('Replace your current recording? Save it first if you want to keep it.'))return;
  discard();captureRate=ctx.sampleRate;chunks=[];recording=true;started=performance.now();
  node.port.postMessage({type:'start'});
  $('timer').textContent='0 / 60s';controls();
  timer=setInterval(()=>{
    const s=(performance.now()-started)/1000;
    $('timer').textContent=Math.min(60,Math.floor(s))+' / 60s';
    if(s>=60)endTake();
  },200);
};
$('discard').onclick=()=>{discard();$('timer').textContent='Up to 60 seconds · WAV'};
idle();controls();
devices().then(controls).catch(()=>{});
