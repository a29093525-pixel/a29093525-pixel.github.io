// peerjs.min.js 是 PeerJS 1.5.4，MIT 授權，https://peerjs.com
// 房間連線：用 PeerJS 讓手機直接互連。房主是中心，收到每個人的狀態後轉給大家。
// 每個人只維護一份「自己的狀態」，斷線重連時整份重送，所以漏掉訊息也接得回來。
{
const PRE='jian-big2-v8-',BEAT=3000,DEAD=12000;
const small=o=>{try{return JSON.stringify(o).length<6000}catch(e){return false}};
window.peerBase={join(code,host){return new Promise((ok,no)=>{
  const peer=new Peer(host?PRE+code:undefined,window.PEER_OPTS||{}),boss=PRE+code;
  let mine={},all={},conn=null,ended=false,ready=false,retry=0,subs=[];
  const links=new Map(); // 房主：peer id → {c, t}
  let heardAt=Date.now(),list=[];
  const tell=()=>{list=[[peer.id,mine],...Object.entries(all)].map(([p,s])=>({peer:p,presence:s,sameTab:p===peer.id,kind:'viewer'}));subs.forEach(f=>f({peers:list}))};
  const fail=t=>{if(!ready&&!ended){end();no(new Error(t))}};
  const late=setTimeout(()=>fail('timeout'),20000);
  const send=(c,o)=>{try{if(c&&c.open)c.send(o)}catch(e){}};
  function spread(){const o={all:[[peer.id,mine],...Object.entries(all)]};links.forEach(l=>send(l.c,o))}
  // 麥克風：開的人直接打給房間裡每個人，聽的人只接不回；不經過房主，也不保存
  let whisper=()=>{};let mic=null,voice=()=>{};const out=new Map(),inn=new Map();
  function dialVoice(){
    const ids=mic?list.filter(p=>!p.sameTab).map(p=>p.peer):[];
    out.forEach((c,id)=>{if(!ids.includes(id)){out.delete(id);try{c.close()}catch(e){}}});
    ids.forEach(id=>{if(out.has(id)||peer.disconnected)return;const c=peer.call(id,mic);if(!c)return;out.set(id,c);const off=()=>{if(out.get(id)===c)out.delete(id)};c.on('close',off);c.on('error',off)});
    inn.forEach((c,id)=>{if(!list.some(p=>p.peer===id)){inn.delete(id);try{c.close()}catch(e){}voice(id,null)}});
  }
  peer.on('call',c=>{
    if(!list.some(p=>p.peer===c.peer))return c.close();
    inn.get(c.peer)?.close();inn.set(c.peer,c);c.on('stream',st=>voice(c.peer,st));
    const off=()=>{if(inn.get(c.peer)===c){inn.delete(c.peer);voice(c.peer,null)}};c.on('close',off);c.on('error',off);c.answer();
  });
  function lose(id,c){const l=links.get(id);if(!l||l.c!==c)return;links.delete(id);delete all[id];try{c.close()}catch(e){}spread();tell()}
  function accept(c){ // 房主收到新朋友
    if(!host||(links.size>=8&&!links.has(c.peer)))return c.close();
    c.on('open',()=>{const old=links.get(c.peer);links.set(c.peer,{c,t:Date.now()});if(old)try{old.c.close()}catch(e){}spread()});
    c.on('data',m=>{const l=links.get(c.peer);if(!l||l.c!==c)return;l.t=Date.now();
      if(m&&m.s&&typeof m.s==='object'&&small(m.s)){const s={name:m.s.name};for(const k of['act','coin','chat','toss','gift','mic','st','tip','rdy','sex'])if(m.s[k]!==undefined)s[k]=m.s[k];all[c.peer]=s;spread();tell()}});
    c.on('close',()=>lose(c.peer,c));c.on('error',()=>lose(c.peer,c));
  }
  function dial(){ // 朋友連到房主
    if(ended||host||peer.disconnected)return;
    retry=Date.now();const c=conn=peer.connect(boss,{reliable:true});
    c.on('open',()=>{if(c!==conn)return;heardAt=Date.now();send(c,{s:mine})});
    c.on('data',m=>{if(c!==conn)return;heardAt=Date.now();if(m&&m.w)whisper(m.w);
      if(m&&Array.isArray(m.all)){all={};m.all.forEach(x=>{if(Array.isArray(x)&&x[0]!==peer.id&&x[1]&&typeof x[1]==='object')all[String(x[0])]=x[1]});done();tell()}});
    c.on('close',()=>{if(c===conn){conn=null;all={};tell()}});
  }
  function done(){if(!ready){ready=true;clearTimeout(late);ok(room)}}
  peer.on('open',()=>{if(host){tell();done()}else if(!conn)dial()});
  peer.on('connection',accept);
  peer.on('error',e=>{if(e.type==='unavailable-id')fail('taken');else if(e.type==='peer-unavailable'){if(!ready){conn=null;fail('missing')}}else if(!ready&&/network|server|browser|ssl|socket/.test(e.type))fail('server')});
  const tick=setInterval(()=>{
    dialVoice();
    const now=Date.now();
    if(peer.disconnected&&!peer.destroyed)try{peer.reconnect()}catch(e){}
    if(host)links.forEach((l,id)=>{if(now-l.t>DEAD)lose(id,l.c);else send(l.c,{beat:1})});
    else if(conn&&conn.open&&now-heardAt<=DEAD)send(conn,{beat:1});
    else if(ready&&now-retry>5000){const c=conn;conn=null;if(c)try{c.close()}catch(e){}if(Object.keys(all).length){all={};tell()}dial()}
  },BEAT);
  function end(){ended=true;clearInterval(tick);clearTimeout(late);subs=[];try{peer.destroy()}catch(e){}}
  const room={peers:()=>list,connected:()=>true,
    onPeers(f){subs.push(f);setTimeout(()=>f({peers:list}));return()=>{subs=subs.filter(x=>x!==f)}},
    async presence(p){for(const k in p)if(p[k]===null)delete mine[k];else mine[k]=p[k];host?spread():send(conn,{s:mine});tell()},
    tell(id,w){const l=links.get(id);if(l)send(l.c,{w})},onTell(f){whisper=f}, // 只給一個人看的，例如他自己的兩張牌
    onVoice(f){voice=f},setMic(st){if(!st)out.forEach(c=>{try{c.close()}catch(e){}});if(!st)out.clear();mic=st;dialVoice()},
    async leave(){end()}};
})}};
}
