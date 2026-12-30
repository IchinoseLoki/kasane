// Kasane · pitch-synchronous overlap-add for a single speaking voice.
// The same engine runs in an AudioWorklet, the clip renderer and Node tests.
class Kasane {
  constructor(sr) {
    this.sr=sr;
    this.delay=Math.round(.048*sr);
    this.mask=32767;
    this.x=new Float32Array(this.mask+1);
    this.smooth=new Float32Array(this.mask+1);
    this.out=new Float32Array(this.mask+1);
    this.weight=new Float32Array(this.mask+1);
    this.t=0; this.next=0; this.mark=0; this.period=sr/160;
    this.alpha=0; this.gain=1; this.lo=0; this.high=0; this.lp=0;
    this.dc=0; this.shape=1; this.ratio=1; this.wet=1; this.voiced=false;
    this.last=-1e9; this.f0=0;
    this.aDC=1-Math.exp(-2*Math.PI*62/sr);
    this.aLP=1-Math.exp(-2*Math.PI*950/sr);
    this.aLo=1-Math.exp(-2*Math.PI*410/sr);
    this.aHi=1-Math.exp(-2*Math.PI*4200/sr);
    this.rate=Math.max(1,Math.round(sr/8000));
    this.corr=new Float32Array(300);
    this.set({}); this.ratio=this.pitch; this.shape=this.form;
  }
  set(p){
    const range=(x,a,b,def=0)=>Number.isFinite(x)?Math.max(a,Math.min(x,b)):def;
    this.pitch=2**(range(p.pitch,-6,12)/12);
    this.form=1+range(p.form,-18,32)/100;
    this.body=10**(range(p.body,-8,8)/20)-1;
    this.air=10**(range(p.air,-6,9)/20)-1;
    this.wantGain=10**(range(p.level,-18,12)/20);
    this.mix=p.bypass?0:1;
  }
  // Normalized autocorrelation with a short-lag preference to avoid octave errors.
  detect(at){
    const stride=this.rate, max=Math.round(this.sr/stride/70), min=Math.floor(this.sr/stride/400);
    const count=Math.round(.019*this.sr/stride);
    const mid=at-((count*stride)>>1), buf=this.smooth, mask=this.mask;
    let peak=0, best=0;
    for(let k=min-1;k<=max+1;k++){
      const off=k*stride;
      let ab=0,aa=0,bb=0;
      for(let j=0,i=mid-(off>>1);j<count;j++,i+=stride){
        const a=buf[i&mask], b=buf[(i+off)&mask];
        aa+=a*a; bb+=b*b; ab+=a*b;
      }
      const score=2*ab/(aa+bb+0.00003);
      this.corr[k]=score;
      if(k>=min && k<=max && score>peak){peak=score;best=k}
    }
    if(peak<.5){this.f0=0;return}
    for(let k=min;k<best;k++){
      if(this.corr[k]>=Math.max(.6,peak*.91)&&this.corr[k]>=this.corr[k+1]&&this.corr[k]>this.corr[k-1]){
        best=k;break;
      }
    }
    const a=this.corr[best-1],b=this.corr[best],c=this.corr[best+1];
    const d=Math.max(-.5,Math.min(.5,(a-c)/((a+c-2*b)*2||1)));
    this.period=(best+d)*stride;
    this.f0=this.sr/this.period;
  }
  grain(){
    const t=this.t,sr=this.sr;
    if(t-this.last>=.007*sr){
      this.detect(t-this.delay+Math.round(sr*.007));
      this.last=t;
    }
    this.ratio+=.38*(this.pitch-this.ratio);
    this.shape+=.38*(this.form-this.shape);
    const voice=this.f0>0;
    const period=this.period;
    const hop=voice?period/this.ratio:sr*.005;
    const half=Math.round(Math.max(sr*.0032,hop));
    const center=t+half-this.delay;
    // Reuse or skip whole cycles. Fricatives keep their original speed and timing.
    const scaled=voice?this.shape:1;
    let anchor=center;
    if(voice && this.voiced)anchor=this.mark+Math.round((center-this.mark)/period)*period;
    this.mark=anchor; this.voiced=voice;
    const mask=this.mask;
    for(let i=-half;i<half;i++){
      const pos=anchor+i*scaled, n=Math.floor(pos), frac=pos-n;
      const a=this.x[n&mask], b=this.x[(n+1)&mask];
      const w=.5+.5*Math.cos(Math.PI*i/half), j=(t+i+half)&mask;
      this.out[j]+=(a+(b-a)*frac)*w;
      this.weight[j]+=w;
    }
    this.next+=hop;
  }
  render(input,dest){
    const mask=this.mask;
    for(let k=0;k<dest.length;k++){
      const j=this.t&mask, s=input?input[k]:0;
      this.dc+=this.aDC*(s-this.dc);
      this.x[j]=s-this.dc;
      this.lp+=this.aLP*(this.x[j]-this.lp);
      this.smooth[j]=this.lp;
      if(this.t>=this.next)this.grain();
      const original=this.x[(this.t-this.delay)&mask];
      const y=this.weight[j]>.025?this.out[j]/this.weight[j]:original;
      this.out[j]=0;this.weight[j]=0;
      this.lo+=this.aLo*(y-this.lo);
      this.high+=this.aHi*(y-this.high);
      this.gain+=.002*(this.wantGain-this.gain);
      this.wet+=.002*(this.mix-this.wet);
      const fx=(y+this.body*this.lo+this.air*(y-this.high))*this.gain;
      const mix=original+this.wet*(fx-original);
      const mag=Math.abs(mix);
      dest[k]=mag<.78 ? mix : Math.sign(mix)*(.78+.21*Math.tanh((mag-.78)/.21));
      this.t++;
    }
    return dest;
  }
}
function installKasane(){
  class VoiceNode extends AudioWorkletProcessor {
    constructor(opts){
      super();
      this.engine=new Kasane(sampleRate);
      this.engine.set(opts.processorOptions||{});
      this.n=0;this.max=0;this.buf=new Float32Array(1024);this.offset=0;this.record=false;
      this.port.onmessage=({data:p})=>{
        if(p.type==='start'){this.record=true;this.offset=0;this.skip=this.engine.delay;this.remaining=sampleRate*60+this.skip}
        else if(p.type==='finish'){
          // Drain the effect delay to capture the speaker's last syllable.
          if(this.record)this.remaining=Math.min(this.remaining,this.engine.delay);
        }else this.engine.set(p);
      };
    }
    process(inputs,outputs){
      const block=outputs[0][0];
      if(!block)return true;
      this.engine.render(inputs[0][0],block);
      for(let k=0;k<block.length;k++){
        const v=block[k];
        this.max=Math.max(this.max,Math.abs(v));
        if(this.record){
          if(this.skip>0)this.skip--;
          else this.buf[this.offset++]=v;
          if(--this.remaining===0){
            this.record=false;
            this.port.postMessage({end:true,pcm:this.buf.slice(0,this.offset)});
            this.offset=0;
          }
          if(this.offset===this.buf.length){this.port.postMessage({pcm:this.buf});this.offset=0}
        }
      }
      this.n+=block.length;
      if(this.n>=sampleRate/25){
        this.port.postMessage({peak:this.max,f0:this.engine.f0});
        this.n=0;this.max=0;
      }
      return true;
    }
  }
  registerProcessor('kasane-voice',VoiceNode);
}
if(typeof AudioWorkletProcessor!=='undefined')installKasane();
if(typeof module!=='undefined')module.exports=Kasane;
