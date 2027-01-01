// Cuts a video to the kept ranges and writes an MP4. Everything runs on the device.
// Built into ./video/ with: esbuild video.src.js --bundle --splitting --format=esm --minify --legal-comments=linked --outdir=video
// Uses mediabunny and @mediabunny/aac-encoder 1.66.8 (MPL-2.0), https://github.com/Vanilagy/mediabunny
import {Input,ALL_FORMATS,BlobSource,Output,BufferTarget,Mp4OutputFormat,CanvasSink,VideoSampleSource,VideoSample,AudioBufferSource,Quality,canEncodeAudio,getFirstEncodableVideoCodec} from 'mediabunny';
const fail=name=>Object.assign(new Error(name),{name});
// segs: kept [from,to] sample ranges of buf, the decoded sound of the same file.
export async function cutVideo(blob,segs,buf,FADE,progress,signal){
  if(!self.VideoEncoder||!self.VideoDecoder)throw fail('unsupported');
  const input=new Input({source:new BlobSource(blob),formats:ALL_FORMATS});
  let output=null;
  const check=()=>{if(signal.aborted)throw fail('AbortError')};
  try{
    const vt=await input.getPrimaryVideoTrack(),at=await input.getPrimaryAudioTrack();
    if(!vt)throw fail('novideo');if(!await vt.canDecode())throw fail('unsupported');
    const SR=buf.sampleRate,w0=await vt.getDisplayWidth(),h0=await vt.getDisplayHeight(),k=Math.min(1,1920/Math.max(w0,h0),1080/Math.min(w0,h0)),even=x=>Math.max(2,Math.round(x*k/2)*2),width=even(w0),height=even(h0);
    // The decoded sound starts at the sound track's first timestamp, which may be later than the picture.
    const shift=at?Math.max(0,await at.getFirstTimestamp()):0;
    const quality=new Quality('high'),codec=await getFirstEncodableVideoCodec(['avc','hevc','vp9'],{width,height,quality});
    if(!codec)throw fail('unsupported');
    const n=Math.min(2,buf.numberOfChannels),aac={numberOfChannels:n,sampleRate:SR,quality};
    if(!self.AudioEncoder||!await canEncodeAudio('aac',aac))(await import('@mediabunny/aac-encoder')).registerAacEncoder();
    check();
    const out=new Output({format:new Mp4OutputFormat(),target:new BufferTarget()});output=out;
    const vs=new VideoSampleSource({codec,quality}),as=new AudioBufferSource({codec:'aac',quality});
    out.addVideoTrack(vs);out.addAudioTrack(as);await out.start();
    const total=segs.reduce((t,[a,b])=>t+b-a,0)/SR,sink=new CanvasSink(vt,{width,height,fit:'fill',poolSize:1});
    const picture=async()=>{let base=0,last=-1;
      for(const [a,b] of segs){const from=a/SR+shift,to=b/SR+shift;
        for await(const f of sink.canvases(from,to)){check();
          const s=Math.max(f.timestamp,from),e=Math.min(f.timestamp+f.duration,to),t=base+s-from;if(e-s<.001||t<=last)continue;last=t;
          const v=new VideoSample(f.canvas,{timestamp:t,duration:e-s});try{await vs.add(v)}finally{v.close()}progress(Math.min(1,t/total))}
        base+=(b-a)/SR}
      if(last<0)throw fail('novideo');vs.close()};
    const sound=async()=>{
      for(const [a,b] of segs){const fade=Math.min(FADE,(b-a)>>1);
        for(let p=a;p<b;p+=SR){check();const len=Math.min(SR,b-p),x=new AudioBuffer({length:len,numberOfChannels:n,sampleRate:SR});
          for(let c=0;c<n;c++){const d=x.getChannelData(c);d.set(buf.getChannelData(c).subarray(p,p+len));
            for(let i=0;i<len;i++){const q=p+i;if(q-a<fade||b-1-q<fade)d[i]*=Math.min(1,a>0?(q-a)/fade:1,b<buf.length?(b-1-q)/fade:1)}}
          await as.add(x)}}
      as.close()};
    await Promise.all([picture(),sound()]);check();await out.finalize();output=null;
    return new Blob([out.target.buffer],{type:'video/mp4'});
  }finally{if(output)await output.cancel().catch(()=>{});input.dispose?.()}
}
