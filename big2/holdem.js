// 德州撲克。共用 index.html 的牌面、聲音、荷官、連線和設定；這裡是規則、電腦和牌桌流程。
const TX=(()=>{
// ---------- 比牌 ----------
const pv=c=>(rk(c)+1)%13,PR=i=>R[(i+12)%13]; // 點數：0 是 2，12 是 A
function score(cs){ // 5 到 7 張裡最大的一手，數字越大越大
  const n=new Int8Array(13),s=[0,0,0,0],sc=[0,0,0,0];let all=0;
  for(const c of cs){const v=pv(c),k=su(c);n[v]++;s[k]|=1<<v;sc[k]++;all|=1<<v}
  const run=m=>{for(let h=12;h>3;h--)if((m>>(h-4)&31)===31)return h;return(m&4111)===4111?3:-1};
  const pack=(t,l)=>{let x=t;for(let i=0;i<5;i++)x=x*13+(l[i]||0);return x},top=(m,k)=>{const o=[];for(let v=12;v>=0&&o.length<k;v--)if(m>>v&1)o.push(v);return o};
  const f=sc.findIndex(x=>x>4);
  if(f>=0){const r=run(s[f]);if(r>=0)return pack(8,[r])}
  let q=-1,t=-1,p=-1,p2=-1;for(let v=12;v>=0;v--){if(n[v]===4)q=q<0?v:q;else if(n[v]===3&&t<0)t=v;else if(n[v]>1)p<0?p=v:p2<0&&(p2=v)}
  if(q>=0)return pack(7,[q,...top(all&~(1<<q),1)]);
  if(t>=0&&p>=0)return pack(6,[t,p]);
  if(f>=0)return pack(5,top(s[f],5));
  const r=run(all);if(r>=0)return pack(4,[r]);
  if(t>=0)return pack(3,[t,...top(all&~(1<<t),2)]);
  if(p2>=0)return pack(2,[p,p2,...top(all&~(1<<p)&~(1<<p2),1)]);
  if(p>=0)return pack(1,[p,...top(all&~(1<<p),3)]);
  return pack(0,top(all,5));
}
const five=cs=>{const t=score(cs);if(cs.length<6)return cs;for(let i=0;i<cs.length;i++)for(let j=i+1;j<cs.length+(cs.length===6?1:0);j++){const q=cs.filter((_,k)=>k!==i&&k!==j);if(q.length===5&&score(q)===t)return q}return cs}; // 湊成最大一手的那五張
function called(cs){ // 這手牌叫什麼
  if(cs.length<5){const[a,b]=cs.map(pv).sort((x,y)=>y-x);return a===b?`一對 ${PR(a)}`:`高牌 ${PR(a)}`}
  let x=score(cs);const d=[];for(let i=0;i<5;i++){d.unshift(x%13);x=Math.floor(x/13)}
  const span=`${d[0]===3?'A':PR(d[0]-4)} 到 ${PR(d[0])}`;
  return[()=>`高牌 ${PR(d[0])}`,()=>`一對 ${PR(d[0])}`,()=>`兩對 ${PR(d[0])} 和 ${PR(d[1])}`,()=>`三條 ${PR(d[0])}`,()=>`順子 ${span}`,()=>`同花，最大 ${PR(d[0])}`,()=>`葫蘆 ${PR(d[0])}`,()=>`鐵支 ${PR(d[0])}`,
    ()=>{const s=[0,1,2,3].find(k=>cs.filter(c=>su(c)===k).length>4);return`${SN[s]}同花順 ${span}`}][x]();
}
// ---------- 牌局：只有單機或房主的手機會跑，座位 0 是自己 ----------
const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function table(names,hum,stacks,bb,btn){
  const n=names.length,z=x=>Array(n).fill(x),deck=mix([...Array(52).keys()]);
  const T={id:Date.now(),n,names,hum,bb,btn,st:stacks.slice(),from:stacks.slice(),put:z(0),bet:z(0),fold:z(0),acted:z(0),heat:z(0),way:names.map(()=>[]),board:[],stage:0,cur:bb,min:bb,turn:-1,over:0,k:0,ev:[]};
  T.hole=names.map(()=>[deck.pop(),deck.pop()]);T.deck=deck;
  const sb=n===2?btn:(btn+1)%n,big=(sb+1)%n;T.sb=sb;T.big=big;pay(T,sb,Math.max(1,Math.floor(bb/2)));pay(T,big,bb);
  T.turn=(big+1)%n;if(!T.st[T.turn]||T.st.filter(x=>x).length<2&&T.bet[T.turn]>=T.cur)T.turn=seek(T,T.turn);
  note(T,{t:'deal'});if(T.turn<0)street(T);return T;
}
function pay(T,p,x){x=Math.min(x,T.st[p]);T.st[p]-=x;T.bet[p]+=x;T.put[p]+=x;return x}
const pot=T=>T.put.reduce((a,b)=>a+b,0),alive=T=>T.fold.map((f,i)=>f?-1:i).filter(i=>i>=0);
function note(T,e){const{st,put,bet,fold,acted,board,stage,cur,min,turn,over}=T;T.ev.push({k:++T.k,...e,s:JSON.parse(JSON.stringify({st,put,bet,fold,acted,board,stage,cur,min,turn,over}))});if(T.ev.length>10)T.ev.shift()}
function seek(T,p){ // 從 p 開始找下一個還要表示的人
  const can=alive(T).filter(i=>T.st[i]>0);
  for(let i=0;i<T.n;i++){const q=(p+i)%T.n;if(T.fold[q]||!T.st[q])continue;if(T.bet[q]<T.cur)return q;if(!T.acted[q]&&can.length>1)return q}
  return-1;
}
// 可以做的事：call 要補多少、最少加到多少、最多加到多少（0 表示不能加）
function options2(T,p=T.turn){
  const call=Math.min(T.cur-T.bet[p],T.st[p]),max=T.bet[p]+T.st[p],rival=T.fold.some((f,i)=>i!==p&&!f&&T.st[i]>0);
  const ok=!T.acted[p]&&max>T.cur&&rival;return{call:Math.max(0,call),min:ok?Math.min(T.cur+T.min,max):0,max:ok?max:0};
}
function step(T,a){ // a：{a:'fold'|'call'|'raise', to}
  if(T.over||T.turn<0)return false;const p=T.turn,o=options2(T);let t;
  if(a.a==='fold'){T.fold[p]=1;t='fold'}
  else if(a.a==='raise'&&o.max){
    const to=Math.max(o.min,Math.min(o.max,Math.round(a.to)||0)),up=to-T.cur;t=T.cur?'raise':'bet';pay(T,p,to-T.bet[p]);T.heat[p]++;
    if(up>=T.min){T.min=up;T.acted=T.acted.map(()=>0)}T.cur=to;
  }else{t=o.call?'call':'check';pay(T,p,o.call)}
  if(t!=='fold')T.way?.[p]?.push([T.stage,t==='check'?0:t==='call'?1:2]);
  T.acted[p]=1;if(t!=='fold'&&t!=='check'&&!T.st[p])t='all';
  const left=alive(T);T.turn=left.length>1?seek(T,(p+1)%T.n):-1;
  note(T,{t,p,to:T.bet[p],x:o.call});
  if(left.length<2)settle(T);else if(T.turn<0)street(T);
  return true;
}
function street(T){
  for(;;){
    if(T.stage===3)return settle(T);
    T.stage++;T.board.push(...T.deck.splice(0,T.stage===1?3:1));T.bet=T.bet.map(()=>0);T.acted=T.acted.map(()=>0);T.cur=0;T.min=T.bb;
    T.turn=seek(T,(T.btn+1)%T.n);const run=T.turn<0;note(T,{t:'board',n:T.stage,run});if(!run)return;
  }
}
function settle(T){ // 分錢：全下的人只能贏自己出得起的那一份
  const live=alive(T),won=T.put.map(()=>0),back=T.put.map(()=>0),sc=live.length>1?T.hole.map((h,i)=>T.fold[i]?-1:score(h.concat(T.board))):null;let low=0;
  for(const lv of[...new Set(T.put)].filter(x=>x).sort((a,b)=>a-b)){
    const on=T.put.map((x,i)=>x>=lv?i:-1).filter(i=>i>=0),sum=T.put.reduce((a,x)=>a+Math.max(0,Math.min(x,lv)-low),0);let c=on.filter(i=>!T.fold[i]);low=lv;
    if(on.length===1){back[on[0]]+=sum;continue}
    if(!c.length)c=live;
    const b=sc?Math.max(...c.map(i=>sc[i])):0,w=sc?c.filter(i=>sc[i]===b):live,each=Math.floor(sum/w.length);w.forEach(i=>won[i]+=each);won[w[0]]+=sum-each*w.length;
  }
  T.st=T.st.map((x,i)=>x+won[i]+back[i]);T.over=1;T.turn=-1;
  note(T,{t:'end',won,back,show:sc?T.hole.map((h,i)=>T.fold[i]?0:h):0});
}
// ---------- 電腦：不偷看別人的牌，用還沒出現的牌隨機猜 ----------
const open2=h=>{const[a,b]=h.map(pv).sort((x,y)=>y-x),hi=[1,1.5,2,2.5,3,3.5,4,4.5,5,6,7,8,10][a];if(a===b)return Math.max(5,hi*2);const g=a-b-1;return hi+(su(h[0])===su(h[1])?2:0)-[0,1,2,4][g]-(g>3?5:0)+(g<2&&a<10?1:0)};
let ORD=null;const pct=h=>{if(!ORD){ORD=[];for(let a=0;a<52;a++)for(let b=0;b<a;b++)ORD.push(open2([a,b]));ORD.sort((x,y)=>x-y)}const s=open2(h);let l=0,r=ORD.length;while(l<r){const m=l+r>>1;ORD[m]<s?l=m+1:r=m}return l/ORD.length};
// 勝算。tight：對手加注過就猜他牌比較好
function chance(h,board,foes2,tries,ms=250){ // foes2：每個對手的積極程度
  const rest=[...Array(52).keys()].filter(c=>!h.includes(c)&&!board.includes(c)),need=5-board.length,t0=Date.now();let w=0,n=0;
  for(;n<tries&&(n<40||n%16||Date.now()-t0<ms);n++){
    let L=rest.length;const take=()=>{const j=Math.random()*L|0,c=rest[j];rest[j]=rest[--L];rest[L]=c;return c};
    const opp=foes2.map(heat=>{let b=[take(),take()];if(heat>0){let bs=board.length?score(b.concat(board)):pct(b);for(let i=0;i<heat;i++){const sv=L,c=[take(),take()],cs=board.length?score(c.concat(board)):pct(c);if(cs>bs){b=c;bs=cs}else L=sv}}return b});
    const bd=board.slice();for(let i=0;i<need;i++)bd.push(take());
    const me=score(h.concat(bd));let tie=1,win=1;for(const o of opp){const x=score(o.concat(bd));if(x>me){win=0;break}if(x===me)tie++}w+=win/tie;
  }
  return w/n;
}
// 每一級的性格：sz 下注大小、slow 裝弱、edge 跟注要多好才跟、re 再加注門檻、val 下注門檻、bl 嚇人
// 高手：從每個人做過的動作猜他可能有什麼牌，再算每一種做法平均能賺多少，選最賺的
const PRO={o:-.07,b:.05,t:.89,tries:420,phi:.5,r:.87,mar:.1,raiseT:.7,callT:.43,pr:.7,pc:.35,leak:.12,jam:0,big:.93,sz:[.5,.8,1.3]};
const TOP={...PRO,tries:600,pf:3}; // 賭神：有人加注時，翻牌前也這樣算
function pro(T,p,Y,fear){
  const o=options2(T,p),opp=alive(T).filter(i=>i!==p),h=T.hole[p],B=T.board,P=pot(T),t0=Date.now();
  const rest=[...Array(52).keys()].filter(c=>!h.includes(c)&&!B.includes(c)),L0=rest.length,base=[];
  const deal=()=>{const a=Math.random()*L0|0;let b=Math.random()*(L0-1)|0;if(b>=a)b++;return[rest[a],rest[b]]};
  for(let i=0;i<160;i++)base.push(score(deal().concat(B)));base.sort((a,b)=>a-b);
  if(!B.length)base.length=0;
  const rank=x=>{let l=0,r=base.length;while(l<r){const m=l+r>>1;base[m]<x?l=m+1:r=m}return l/base.length};
  // 每個人做過的動作換成門檻：翻牌前、翻牌後各看最強的一次
  const need=opp.map(i=>{const w=T.way?.[i]||[],g=f=>w.filter(f);const pr=g(x=>!x[0]&&x[1]===2).length,pc=g(x=>!x[0]&&x[1]===1).length,br=g(x=>x[0]&&x[1]===2).length,bc=g(x=>x[0]&&x[1]===1).length;
    return{a:pr?Math.min(.93,Y.pr+(pr-1)*.15):pc?Y.pc:0,b:br?Math.min(.95,Y.raiseT+(br-1)*.08):bc?Math.min(.8,Y.callT+(bc-1)*.08):0}});
  const S=[];
  for(let n=0;n<Y.tries&&(n<60||n%16||Date.now()-t0<260);n++){
    const used=new Set(),hs=[];
    for(const q of need){let b,k=0;for(;;){b=deal();if(used.has(b[0])||used.has(b[1]))continue;if(k++>14||((!q.a||pct(b)>=q.a||Math.random()<Y.leak)&&(!q.b||rank(score(b.concat(B)))>=q.b||Math.random()<Y.leak)))break}used.add(b[0]).add(b[1]);hs.push(b)}
    const bd=B.slice();while(bd.length<5){const c=rest[Math.random()*L0|0];if(!used.has(c)){used.add(c);bd.push(c)}}
    const fin=hs.map(b=>score(b.concat(bd)));
    S.push({me:score(h.concat(bd)),fin,now:hs.map((b,j)=>!B.length?pct(b):B.length<5?rank(score(b.concat(B)))*.65+rank(fin[j])*.35:fin[j]),go:[]});
  }
  const N=S.length;opp.forEach((_,j)=>{S.map((x,i)=>[x.now[j]+Math.random()*1e-6,i]).sort((a,b)=>a[0]-b[0]).forEach(([,i],r)=>S[i].go[j]=r/N)}); // 這個人的牌在他自己的可能範圍裡排第幾
  const share=(x,on)=>{let t=1;for(const j of on){if(x.fin[j]>x.me)return 0;if(x.fin[j]===x.me)t++}return 1/t},all=opp.map((_,j)=>j);
  const e=S.reduce((a,x)=>a+share(x,all),0)/N,last=B.length===5,late=opp.every(i=>(i-T.btn-1+2*T.n)%T.n<(p-T.btn-1+2*T.n)%T.n),rr=last?1:late?1:Y.r;
  let best=o.call?{v:0,a:{a:'fold'}}:{v:e*P*rr,a:{a:'call'}};if(o.call){const c=o.call,v=e*(P+c)*rr-c;if(v>0)best={v,a:{a:'call'}}}
  if(o.max&&T.heat[p]<4){
    const u=T.bb>=20?T.bb/2:1,tos=new Set(Y.sz.map(f=>{const x=Math.round((T.cur+Math.max(T.min,(P+o.call)*f))/u)*u;return x>o.max*.65?o.max:Math.max(o.min,x)}));if(o.max-T.bet[p]<P*2.2*Y.jam)tos.add(o.max);
    for(const to of tos){const add=to-T.bet[p];let v=0;
      for(const x of S){const on=[];let sum2=P+add,back=0;for(const j of all){const i=opp[j],c=Math.min(T.st[i],to-T.bet[i]);if(!T.st[i]){on.push(j);continue}const f=Math.min(.9,c/(P+add)*Y.phi*fear);if(x.go[j]>=f){on.push(j);sum2+=c;if(x.go[j]>Y.big&&to<o.max)back=1}}
        if(!on.length){v+=P;continue}const s=share(x,on);v+=s*sum2-add-(back&&s<.9?add*.35:0)}
      v=v/N;if(v>best.v+P*Y.mar)best={v,a:{a:'raise',to}};
    }
  }
  return best.a;
}
const STYLE=[0,0,{sz:[.5],slow:0,edge:0,re:.16,val:.42,bl:.05},{sz:[.5,.66],slow:.25,edge:0,re:.16,val:.38,bl:.1},{sz:[.75,1],slow:0,edge:.06,re:.16,val:.34,bl:.25}];
const ROOM=[3,5,5.5,6]; // 四種房間的電腦強度；5.5 是有一半的時候用賭神的打法
function think(T,p,lv,habit){if(lv%1){lv=Math.random()<.5?lv+.5:lv-.5;habit=null}const Z=lv===6?TOP:PRO,top=lv>4;if(top){if(T.board.length||Z.pf&&T.cur>T.bb&&alive(T).length<=Z.pf+1)return pro(T,p,Z,habit&&habit.n>12?Math.max(.55,Math.min(1.5,.4+habit.f/habit.n*1.5)):1);lv=4}
  const Y=STYLE[lv]; // lv：1 到 5
  const o=options2(T,p),opp=alive(T).filter(i=>i!==p),h=T.hole[p],P=pot(T),pre=!T.board.length,rnd=Math.random;
  const noise=[0,.16,.1,.07,.01][lv],heat=opp.map(i=>lv<3?0:Math.min(3,Math.round(T.heat[i]*(pre?1:.8))));
  let e=chance(h,T.board,heat,[0,60,140,260,500][lv]);e+=(rnd()-.5)*2*noise;
  const fair=1/(opp.length+1),odds=o.call/(P+o.call||1),late=(p-T.btn+T.n)%T.n===0||(p-T.btn+T.n)%T.n===T.n-1;
  const size=f=>{const x=T.cur+Math.max(T.min,(P+o.call)*f),u=T.bb>=20?T.bb/2:1;const to=Math.round(x/u)*u;return to>o.max*.7?o.max:to},raise=f=>o.max?{a:'raise',to:size(f)}:{a:'call'},call={a:'call'},out=o.call?{a:'fold'}:call;
  const shy=habit&&habit.n>12?habit.f/habit.n:.4; // 玩家常不常蓋牌
  if(lv===1){ // 新手：愛跟，少加注，偶爾亂來
    if(!o.call)return e>fair*1.7&&rnd()<.5||rnd()<.05?raise(.5):call;
    if(e>fair*2&&rnd()<.35)return raise(.6);return e>odds-.1||rnd()<.12?call:out;
  }
  if(pre){ // 翻牌前：看牌好不好和位置，房間越高級挑得越準
    const q=pct(h)+(rnd()-.5)*noise,up=T.cur>T.bb,n=opp.length,need=(n>4?.72:n>2?.62:n>1?.5:.3)-(late?.14:0)+(top?Z.o:0);
    if(!up){if(q>need+(lv===2?.12:0)&&T.heat[p]<3)return raise(lv===2?.5:.8);return o.call&&q<need-(lv===2?.22:.12)?out:lv>2&&o.call&&rnd()<.6&&q<need?out:call}
    const big=o.call/(T.st[p]+T.bet[p]||1),bar=(lv===2?.68:.74)+(top?Z.b:0)+Math.min(.22,big*.5)-(n<2?.18:0);
    if(q>(top?Z.t:.965)-(n<2?.06:0)&&T.heat[p]<3)return raise(.9);
    if(lv>2&&late&&q>.55&&q<.75&&rnd()<.07&&big<.1)return raise(.9);
    return q>bar||odds<.12&&q>.45?call:out;
  }
  const value=fair+(1-fair)*Y.val,draw=T.stage<3&&e>fair*.7&&e<value;
  const bluff=Y.bl*(opp.length>2?.25:opp.length>1?.6:1)*(lv===4?.5+shy*1.3:1)*(late?1.3:1);
  if(!o.call){
    if(e>value){if(lv>2&&e>.9&&T.stage<3&&rnd()<Y.slow)return call;return raise(Y.sz[rnd()*Y.sz.length|0])}
    return o.max&&rnd()<(draw?bluff*1.8:bluff)?raise(lv===2?.5:.6):call;
  }
  const edge=Y.edge+(lv===4&&shy>.5?.03:0);
  if(e>Math.max(.5,value+Y.re)&&T.heat[p]<3&&o.max)return T.stage<3&&rnd()<Y.slow*.7?call:raise(.8);
  if(e>odds+edge)return call;
  return o.max&&lv>2&&opp.length===1&&T.heat[p]<1&&o.call<T.st[p]*.2&&rnd()<bluff*.5?raise(.9):out;
}
// ---------- 牌桌：畫面和流程。T 是完整的牌局（單機或房主才有），G 是自己看到的樣子 ----------
const sum=a=>a.reduce((x,y)=>x+y,0),nums=a=>Array.isArray(a)?a.map(x=>Math.max(0,Math.floor(Number(x))||0)):[];
const rel=(a,s)=>a.map((_,i)=>a[(i+s)%a.length]),bare=n=>Number(n).toLocaleString('en-US');
const wide=()=>matchMedia('(orientation:landscape) and (max-height:620px)').matches;
const live2=()=>G&&!G.over,mineNow=()=>live2()&&G.turn===0;
const src=()=>G?.T||net?.d; // 事件從哪裡來
const seatBox=()=>`<div class="set"><label for="seats">幾個人玩</label><select id="seats8">${[2,3,4,5,6,7,8].map(n=>`<option value="${n}"${cfg.seats===n?' selected':''}>${n} 個人</option>`).join('')}</select></div>`.replace('for="seats"','for="seats8"');
const seatPick=()=>{const e=$('seats8');if(e)e.onchange=()=>{cfg.seats=Math.max(2,Math.min(8,+e.value||4));save()}};
// 座位：順序固定從左到右，轉動只改畫面位置
let made='';
function seats(n,tx=''){
  if(made===n+tx)return;const first=!made;made=n+tx;if(first&&n===3&&!tx)return;
  $('seats').innerHTML=seatHTML(n);handKey='';shown='';$('hand').innerHTML='';$('table').style.cssText='';for(const k of['hand','act'])$(k).style.cssText='';
}
function slots(){ // 每個對手放在哪一格
  const m=G.n-1,nr=Math.ceil((m-1)/2),nl=m-1-nr,f=look&&look<=m?look:G.turn>0&&!G.over?G.turn:nr+1,rows=Math.max(1,nl,nr),w=wide(),o={};
  for(let p=1;p<=m;p++){const k=((p-f+nr)%m+m)%m,side=(c,n)=>w?n===1?'2':['1','2','3'][n===2?c*2:c]:n===1?`2/span ${rows}`:String(2+c);
    o[p]=k===nr?{a:'1/2',front:1}:k<nr?{a:`${side(nr-1-k,nr)}/3`}:{a:`${side(k-nr-1,nl)}/1`}}
  return{o,rows,w};
}
function spin(){
  const m=G.n-1,all=Array.from({length:m},(_,i)=>seatOf(i+1)),old=all.map(b=>b.getBoundingClientRect()),{o,rows,w}=slots();let moved=false;
  const put=(e,a,c)=>{const[r,k]=[a.replace(/\/(\d)$/,''),c];e.style.gridRow=r;e.style.gridColumn=k};
  all.forEach((b,i)=>{const a=o[i+1],c=a.a.at(-1),key=a.a;if(b.dataset.at!==key)moved=true;b.dataset.at=key;put(b,a.a,c);b.classList.toggle('front',!!a.front)});
  $('table').style.gridArea=w?'2/2':`2/2/span ${rows}/auto`;$('hand').style.gridArea=w?'3/2':`${rows+2}/1/auto/-1`;$('act').style.gridArea=w?'1/4/span 3/auto':`${rows+3}/1/auto/-1`;
  if(!moved||$('game').hidden||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  all.forEach((b,i)=>{const q=b.getBoundingClientRect(),dx=old[i].left+old[i].width/2-q.left-q.width/2,dy=old[i].top+old[i].height/2-q.top-q.height/2;if(old[i].width&&(dx||dy))b.animate?.([{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],{duration:420,easing:'cubic-bezier(.3,.7,.3,1)'})});
}
addEventListener('resize',()=>{if(G?.tx&&!$('game').hidden)spin()});
// 聲音的位置：照座位排在耳朵周圍，從右邊繞到左邊，不跟著畫面轉
const place=p=>{if(!p)return[0,-.5,-.7];const m=(G.n||4)-1,a=Math.PI*(p-.5)/m;return m===1?[0,.3,-3]:[2.5*Math.cos(a),.2,-.5-2.7*Math.sin(a)]};
// 籌碼
const TINT=['#e9e4da','#c8202f','#1f7a4d','#1b1b1f','#6a3fa0','#e0a526'];
const coinArt=(x,y,c)=>`<ellipse cx="${x}" cy="${y+4}" rx="15" ry="6" fill="#0006"/><ellipse cx="${x}" cy="${y+2.5}" rx="15" ry="6" fill="${c}"/><ellipse cx="${x}" cy="${y}" rx="15" ry="6" fill="${c}" stroke="#fff" stroke-width="2" stroke-dasharray="5 4"/>`;
function heap(x){ // 押得越多堆得越高
  if(!x)return'';const k=Math.min(6,1+Math.floor(Math.log2(x/G.bet+1)/1.3)),o=[];
  for(let i=0;i<k;i++){const h=Math.min(8,2+Math.floor(Math.log2(x/G.bet+1))-Math.abs(i-(k-1)/2)|0);for(let j=0;j<Math.max(1,h);j++)o.push(coinArt(18+i*33,56-j*5,TINT[(i*2+1)%6]))}
  return`<svg viewBox="0 0 ${k*33+4} 64">${o.join('')}</svg>`;
}
function throwChips(p,back,n=5){ // 籌碼從座位飛到中間，或從中間飛到贏家
  if($('game').hidden||!$('panel').hidden||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const mid=e=>{const q=e.getBoundingClientRect();return[q.left+q.width/2-15,q.top+q.height/2-15]},A=mid(p?seatOf(p):$('hand')),B=mid($('pot')),[a,b]=back?[B,A]:[A,B];
  for(let i=0;i<n;i++){const e=document.createElement('div');e.className='chipfly';e.setAttribute('aria-hidden','true');e.innerHTML=`<svg viewBox="0 -8 30 24">${coinArt(15,4,TINT[1+i%5])}</svg>`;document.body.append(e);
    const j=()=>Math.random()*24-12,t=q=>`translate(${q[0]+j()}px,${q[1]+j()}px)`;e.animate([{transform:t(a)},{transform:t([(a[0]+b[0])/2,Math.min(a[1],b[1])-22])},{transform:t(b)}],{duration:back?620:380,delay:i*45,fill:'both',easing:'ease-out'});setTimeout(()=>e.remove(),(back?640:400)+i*45)}
}
const role=p=>[p===G.btn?'莊家':'',p===G.sb?'小盲':p===G.big?'大盲':''].filter(Boolean).join('，');
const toCall=()=>Math.min(Math.max(0,G.cur-G.bets[0]),G.st[0]);
const limits=()=>{const max=G.bets[0]+G.st[0],rival=G.fold.some((f,i)=>i&&!f&&G.st[i]>0),ok=!G.acted[0]&&max>G.cur&&rival;return{min:ok?Math.min(G.cur+G.min,max):0,max:ok?max:0}};
const inPot=()=>sum(G.put);
function draw(){
  $('game').classList.add('tx');heads('桌面','你的牌','跟注和加注');seats(G.n-1,'t');document.body.classList.toggle('dark',cfg.face!=='light');
  const key=NAMES.join();if(key!==shown){shown=key;document.querySelectorAll('.seat').forEach(b=>{const p=+b.dataset.p;b.querySelector('em').innerHTML=face(POOL[NAMES[p]]||p%3+1,p)})}
  document.querySelectorAll('.seat').forEach(b=>{const p=+b.dataset.p,think=G.turn===p&&!G.over,f=G.fold[p],all=!f&&!G.st[p]&&!G.over;
    b.querySelector('b').textContent=NAMES[p];b.querySelector('span').innerHTML=`${f?'蓋牌':all?'全下':bare(G.st[p])}<u>${G.bets[p]?`押 ${bare(G.bets[p])}`:''}</u>${p===G.btn?'<i class="dl">莊</i>':''}`;
    b.classList.toggle('on',think);b.classList.toggle('gone',!!f);
    b.setAttribute('aria-label',`${NAMES[p]}，${think?'正在想，':''}${f?'蓋牌了':all?'全下了':`有 ${yuan(G.st[p])}`}${G.bets[p]?`，押 ${yuan(G.bets[p])}`:''}${G.last[p]?'，剛剛'+G.last[p]:''}${role(p)?'，'+role(p):''}${gifts(p).length?`，面前有${gifts(p).map(k=>GIFT[k].n).join('、')}`:''}${micOf(p)?'，麥克風開著':''}`);
    b.querySelector('.gifts').innerHTML=gifts(p).slice(-2).map(k=>`<svg viewBox="0 0 100 100">${GIFT[k].art}</svg>`).join('')});
  if(G.turn===0&&turned!==0)look=0;turned=G.turn;spin();
  $('pot').innerHTML=heap(inPot())+`<span>${inPot()?yuan(inPot()):''}</span>`;
  $('pile').innerHTML=G.board.map((c,i)=>`<span class="${cls(c)}${i>=(G.old||0)?' fly':''}" style="--x:-60px;--y:-70px;--r:20deg;animation-delay:${Math.max(0,i-(G.old||0))*.2}s;animation-fill-mode:backwards">${cardIn(c)}</span>`).join('');G.old=G.board.length;
  tpos=0;adj();
  const H=$('hand'),hk=JSON.stringify([G.hole,G.fold[0]]);if(hk!==handKey){handKey=hk;H.innerHTML=(G.hole?`<div class="mine" aria-hidden="true">${G.hole.map(c=>`<span class="${cls(c)}">${cardIn(c)}</span>`).join('')}</div>`:'')+'<button id="my"><p></p></button>'}
  H.classList.toggle('off',!!G.fold[0]);H.querySelector('p').textContent=G.fold[0]?'你蓋牌了':'';H.setAttribute('aria-label','你的手牌');
  $('my').setAttribute('aria-label',myText());
  acts();
}
const myText=()=>G.hole?`你的牌是${G.hole.map(nm).join('、')}${G.fold[0]?'，你蓋牌了':''}，面前有 ${yuan(G.st[0])}`:'還沒拿到牌';
const turnText=()=>G.over?'':G.turn>0?`現在是${NAMES[G.turn]}。`:G.turn===0?`現在換你，${toCall()?`要跟 ${yuan(toCall())}`:'可以過牌'}。`:'';
const deskText=()=>`桌面${G.board.length?`：${G.board.map(nm).join('、')}`:'還沒翻牌'}，中間總共 ${yuan(inPot())}`;
function adj(){const e=$('tadj');e.setAttribute('aria-label',turnText()+deskText());if(!PC)e.setAttribute('aria-valuetext',tpos?nm(G.board[tpos-1]):G.board.length?`${G.board.length} 張`:'沒有牌')}
function swipe(e){if(PC)return;const v=+e.value,n=G.board.length+1;e.value=50;if(v!==50)tpos=(tpos+(v<50?1:n-1))%n;adj()}
const tell=()=>say(turnText()+deskText()+(G.log.length?`。這一輪：${G.log.join('，')}`:''),false);
function acts(){
  const on=mineNow(),c=toCall(),skip=!!G.T&&!net&&G.fold[0]&&!G.over;
  $('mic').hidden=!net;$('act').classList.toggle('net',!!net);$('mic').textContent=live?'麥克風 開':'麥克風 關';$('mic').setAttribute('aria-label',live?'麥克風，開':'麥克風，關');$('mic').classList.toggle('live',!!live);
  $('me').textContent=`我\n${yuan(coin)}`;$('me').setAttribute('aria-label',`我，有 ${yuan(coin)}，點兩下看戰績和設定`);
  $('call').textContent=skip?'跳到結果':!on||!c?'過牌':c===G.st[0]?`全下 ${yuan(c)}`:`跟 ${yuan(c)}`;if(!on&&!skip)$('call').textContent=c&&!G.over&&!G.fold[0]?`跟 ${yuan(c)}`:'過牌';
  $('call').setAttribute('aria-disabled',!on&&!skip);$('raise').textContent=G.cur?'加注':'下注';$('raise').setAttribute('aria-disabled',!on||!limits().max);$('fold').setAttribute('aria-disabled',!on);
}
// ---------- 開局 ----------
function view(d,seat,hole,T){ // 換成以自己為第 0 位
  const n=d.names.length,at=p=>(p-seat+n)%n;
  return{tx:true,id:d.id,n,bet:Number(d.bb)||50,T,seat,seen:0,base:coin,hole,btn:at(d.btn),sb:at(d.sb),big:at(d.big),turn:-1,over:false,live:true,last:Array(n).fill(''),log:[],st:nums(rel(d.from,seat)),put:Array(n).fill(0),bets:Array(n).fill(0),fold:Array(n).fill(0),acted:Array(n).fill(0),board:[],cur:0,min:0};
}
function deal(swap){
  const V=net?net.rule:LV[level],cap=V.bet*100,was=G?.tx?G.T:null;
  if(!coin)return net?oops('你的錢不夠這個房間了，房間已經關閉。'):refill();
  if(coin<Math.max(V.need,V.bet))return net?oops('你的錢不夠這個房間了，房間已經關閉。'):rooms();
  let names,hum=null,st;const keepSt=(n,i)=>{const k=!swap&&was?.names.indexOf(n),x=k>0?was.st[k]:0;return x>V.bet*20?Math.min(x,V.bet*250):V.bet*(60+Math.random()*60|0)};
  if(net){
    const o=others().filter(p=>cash(p)>=Math.max(V.need,V.bet)),old=(net.hum||[]).slice(1).filter(p=>p&&o.some(x=>x.peer===p)),ids=[...old,...o.map(p=>p.peer).filter(p=>!old.includes(p))].slice(0,7),n=Math.max(cfg.seats,ids.length+1,2);
    const nm2=ids.map(id=>clean(o.find(x=>x.peer===id).presence.name,'朋友')),pool=Object.keys(POOL).filter(x=>x!==cfg.name&&!nm2.includes(x)),stay=swap?[]:(was?.names||net.names||[]).filter(x=>pool.includes(x)),bots=[...stay,...mix(pool.filter(x=>!stay.includes(x)))];
    const seat=[...ids.map((id,i)=>({id,n:nm2[i]}))];while(seat.length<n-1)seat.splice(Math.random()*(seat.length+1)|0,0,{n:bots.shift()});
    names=[cfg.name,...seat.map(x=>x.n)];hum=[mePeer(),...seat.map(x=>x.id||null)];st=names.map((x,i)=>!i?Math.min(coin,cap):hum[i]?Math.min(cash(o.find(p=>p.peer===hum[i])),cap):keepSt(x,i));
  }else{
    const n=cfg.seats,keep=!swap&&was&&was.n===n;names=keep?NAMES.slice():['你',...mix(Object.keys(POOL).filter(x=>!NAMES.includes(x))).concat(mix(NAMES.slice(1).filter(x=>POOL[x]))).slice(0,n-1)];
    NAMES=names;st=names.map((x,i)=>i?keepSt(x,i):Math.min(coin,cap));
  }
  const T=table(names,hum||[],st,V.bet,was&&was.n===names.length?(was.btn+1)%names.length:Math.random()*names.length|0);
  if(net){net.hum=hum;net.names=names;net.away.clear();net.bal=[]}
  sit(T);
}
function sit(T){
  NAMES=['你',...T.names.slice(1)];G=view(T,0,T.hole[0],T);if(net){net.id=T.id;net.seat=0;net.ready=false;publish2()}
  save();seatDown();
}
function seatDown(){look=0;close();draw();sfx('deal');pose('deal',1600);music();clearTimeout(timer);wait(next,900)}
// 朋友的錢：他還沒回報上一局的結果，就由房主先算
const cash=p=>{const c=Math.floor(Number(p.presence.coin))||0,L=net.last,i=L?L.hum.indexOf(p.peer):-1;return i<0||p.presence.rdy===L.id?c:Math.max(0,c+L.d[i])};
function publish2(){
  const T=G.T,{id,n,names,hum,bb,btn,sb,big,from,ev}=T;net.d={g:'t',id,n,names,hum,bb,btn,sb,big,from,ev:ev.slice(-8)};
  hum.forEach((h,i)=>{if(i&&h)net.room.tell(h,{id,h:T.hole[i]})});net.room.presence({d:net.d}).catch(()=>{});
}
function told(w){if(!net||net.host||!w)return;const h=cards(w.h);if(h.length===2)net.hole={id:w.id,h};if(G?.tx&&G.id===w.id&&!G.hole&&h.length===2){G.hole=h;if(scene)draw()}}
function join(){ // 朋友：房主發了新的一局就坐下
  if(!net||net.host)return false;const d=net.d;if(!d||d.g!=='t'||!Array.isArray(d.hum)||!Array.isArray(d.names)||d.names.length<2||d.names.length>8)return false;
  const s=d.hum.indexOf(mePeer());if(s<0){if(G&&!net.spect)G=null;return false}
  if(net.id===d.id)return false;
  net.id=d.id;net.seat=s;net.ready=false;NAMES=rel(d.names,s).map((x,i)=>i?clean(x,'朋友'):'你');
  G=view(d,s,net.hole?.id===d.id?net.hole.h:null);net.room.presence({act:null}).catch(()=>{});seatDown();return true;
}
function adopt(){ // 打到一半開房間
  const T=G.T;net.hum=[mePeer(),...Array(T.n-1).fill(null)];net.names=[cfg.name,...NAMES.slice(1)];net.seat=0;net.ready=false;net.bal=[];T.hum=net.hum;T.names=net.names;net.id=T.id;publish2();
}
// ---------- 流程：一件一件念，念完才輪到下一個 ----------
function next(){
  const watch=net&&net.spect;if(watch)return spectate();
  if(!G?.tx||!$('panel').hidden)return;
  const D=src();if(!D||D.id!==G.id)return;
  if(!G.hole){if(net?.hole?.id===G.id){G.hole=net.hole.h;draw()}else return}
  const e=D.ev.find(x=>x.k>G.seen);
  if(e)return show(e.k>G.seen+1?D.ev.at(-1):e,e.k>G.seen+1);
  if(G.over){if(!G.done)result();return}
  const T=G.T;if(!T||T.turn<=0)return;
  const p=T.turn,peer=net&&T.hum[p];let a;
  if(peer&&!net.away.has(peer)){const x=others().find(q=>q.peer===peer)?.presence.act;if(!x||x.id!==T.id||x.i!==T.k)return;a={a:x.a,to:Number(x.to)||0}}
  else a=peer?{a:options2(T).call?'fold':'call'}:think(T,p,ROOM[tier(T.bb)],net?null:cfg.habit);
  step(T,a);if(net)publish2();save();next();
}
function take(e){ // 把事件後的桌面換成自己的角度
  const s=e.s,S=G.seat,r=a=>rel(nums(a),S);G.seen=e.k;G.st=r(s.st);G.put=r(s.put);G.bets=r(s.bet);G.fold=r(s.fold);G.acted=r(s.acted);G.board=cards(s.board);G.cur=Number(s.cur)||0;G.min=Number(s.min)||0;G.turn=s.turn<0?-1:(Number(s.turn)-S+G.n)%G.n;
}
const at=p=>(Number(p)-G.seat+G.n)%G.n;
function line(e){ // 這件事怎麼念
  const N=NAMES,p=at(e.p||0),x=Number(e.to)||0;
  if(e.t==='deal'){const r=(p,t)=>p?`${t}是${N[p]}`:`你是${t}`;return`${cfg.maid==='none'?'':any1(MS.deal)+'。'}${r(G.sb,'小盲')}，${r(G.big,'大盲')}${G.hole?`。你的牌是 ${G.hole.map(nm).join('、')}`:''}`}
  if(e.t==='board'){const c=G.board.slice(e.n===1?0:-1).map(nm).join('、'),d=`${['','翻開三張牌','第四張牌','最後一張牌'][e.n]}，${c}`;return`${e.run&&!G.ran?'全部人都全下了，直接翻牌。':''}${d}`}
  if(e.t==='end'){const w=rel(nums(e.won),G.seat),sh=e.show?rel(e.show,G.seat).map(h=>h?cards(h):0):null,win=w.map((v,i)=>v?i:-1).filter(i=>i>=0);
    return`${sh?'':'其他人都蓋牌了，'}${win.length>1&&new Set(win.map(i=>w[i]>>1)).size===1?'平手，大家平分。':''}${win.map(i=>`${N[i]}贏了 ${yuan(w[i])}${sh&&sh[i]?`，${called(sh[i].concat(G.board))}`:''}`).join('。')}`}
  return`${N[p]}${{fold:'蓋牌',check:'過牌',call:`跟注 ${yuan(Number(e.x)||0)}`,bet:`下注 ${yuan(x)}`,raise:`加注到 ${yuan(x)}`,all:`全下，${yuan(x)}`}[e.t]||''}`;
}
const BEFORE={deal:['chip',3],fold:['foldc'],check:['pass'],call:['chip',5],bet:['chip',8],raise:['chip',11],all:['allin'],board:['flip',1],end:['rake',20]};
function show(e,jump){
  const from=G.turn,wasBet=G.bets;take(e);const p=at(e.p||0);let t=line(e),[fxn,k]=BEFORE[e.t]||['pass'];
  if(e.t==='board'){k=e.n===1?3:1;G.log=[];G.last=G.last.map((x,i)=>G.fold[i]||x==='全下'?x:'')}
  if(e.run)G.ran=true;
  if(!['deal','board','end'].includes(e.t)){const d=line(e);G.log.push(d);G.last[p]=d.slice(NAMES[p].length);if(k)k=Math.min(18,3+Math.round(Math.log2(Math.max(1,(G.bets[p]-wasBet[p])/G.bet)+1)*3))}
  if(!net?.spect&&!G.paid)coin=Math.max(0,G.base-G.put[0]);
  if(e.t==='end'){G.over=true;G.turn=-1;settleUp(e);k=Math.min(34,8+Math.round(Math.log2(inPot()/G.bet+1)*4))}
  save();draw();
  if(jump)t=`${deskText()}。${t}`;
  const who=e.t==='end'?Math.max(0,G.end.won.findIndex(x=>x)):e.t==='board'?null:p,big=(e.t==='raise'||e.t==='bet'||e.t==='all')&&p&&G.bets[p]>=G.bet*12&&cfg.maid!=='none'&&Math.random()<.5;
  if(e.t==='deal'){throwChips(G.sb,false,2);throwChips(G.big,false,3)}else if(['call','bet','raise','all'].includes(e.t))throwChips(p,false,e.t==='all'?12:Math.min(8,k||5));
  if(e.t==='end'){G.end.won.forEach((x,i)=>x&&throwChips(i,true,12));if(G.end.won[0])pose('happy',3000)}
  if(big)pose('happy',1800);
  const lead=cfg.sound?{allin:900,rake:700+(k||0)*35,flip:200+(k||1)*200}[fxn]||420:0;
  if(G.turn===0&&!G.over)return cue(t,fxn,k,who,lead);
  if(cfg.sound)emit((c,out,T0)=>FX[fxn](k)[1](kit(c,out,T0,who===null?[0,.2,-1.6]:place(who))),FX[fxn](k)[0]+.4,undefined,.95);
  const full=t+(big?`，${any1(MS.bet)}`:'')+(G.turn>0&&!G.over?`，換${NAMES[G.turn]}`:''),g=G;clearTimeout(cueT);lastSay=full;$('say').textContent=full;
  cueT=setTimeout(()=>{if(G===g&&$('panel').hidden)say(full)},lead);
  wait(next,lead+800+full.length*cfg.speed);
}
function cue(before,fxn,k,who,lead){ // 輪到你：前一個人的動作、叮咚，再一起念
  const g=G,at0=G.seen,same=()=>G===g&&G.seen===at0&&G.sent!==G.seen&&mineNow(),c=toCall(),d=lead/1000;
  const text=`${before}。換你，${c?`要跟 ${yuan(c)}`:'可以過牌'}`;
  if(cfg.sound)emit((x,out,t)=>{FX[fxn](k)[1](kit(x,out,t,who===null?[0,.2,-1.6]:place(who)));const K=kit(x,out,t,place(0));K.ping(d,1046,.75,.7);K.ping(d+.24,784,.8,.95)},d+1.6,undefined,.95);
  buzz([120,90,120]);lastSay=text;$('say').textContent=text;clearTimeout(cueT);const all=lead+(cfg.sound?650:0);cueT=setTimeout(()=>{if(same()&&$('panel').hidden)say(text)},all);
  clearTimeout(nagT);const nag=()=>{if(!same())return;if(!$('panel').hidden||Date.now()-touched<14000){nagT=setTimeout(nag,2000);return}sfx('turn');buzz(150);setTimeout(()=>same()&&$('panel').hidden&&say('還是換你',false),650)};nagT=setTimeout(nag,all+900+text.length*cfg.speed+15000);
  const e=$('table');e.classList.remove('mine');void e.offsetWidth;e.classList.add('mine');
}
function press(k){
  if(!G?.tx)return;
  if(k==='call'&&G.T&&!net&&G.fold[0]&&!G.over)return rush();
  if(G.over)return say('這局打完了',false);if(G.fold[0])return say('你這局蓋牌了，等下一局',false);
  if(G.turn!==0||G.sent===G.seen)return say(G.turn>0?`還沒輪到你，現在是${NAMES[G.turn]}`:'請等一下',false);
  const c=toCall();
  if(k==='call')return go({a:'call'});
  if(k==='fold'){if(!c&&G.sure!==G.seen){G.sure=G.seen;return say('現在可以免費過牌，不用蓋。真的要蓋牌，就再按一次',false)}return go({a:'fold'})}
  const L=limits();if(!L.max)return say('現在不能加注，只能跟注或蓋牌',false);
  const P=inPot()+c,u=Math.max(1,G.bet/2),fit=x=>Math.min(L.max,Math.max(L.min,Math.round(x/u)*u)),o=[];
  for(const[n,x]of[['最少',L.min],['半池',fit(G.cur+P/2)],['滿池',fit(G.cur+P)],['全下',L.max]])if(!o.some(y=>y[1]===x)&&(x<L.max||n==='全下'||L.min===L.max&&!o.length))o.push([x===L.max?'全下':n,x]);
  const range=L.max>L.min,word=x=>x>=L.max?`全下，${yuan(L.max)}`:`${G.cur?'加注到':'下注'} ${yuan(x)}`,bar=(id,t)=>`<div class="bar"><label for="${id}">${t}</label><input type="range" id="${id}"></div>`,S=[['big',Math.max(1,G.bet*5)],['small',u]];let amt=L.min;
  open(`<h2 id="pt" tabindex="-1">${G.cur?'加注到多少？':'要下注多少？'}</h2><p>${c?`要跟 ${yuan(c)}。`:''}中間總共 ${yuan(inPot())}，你面前有 ${yuan(G.st[0])}。</p>
  ${range?`<p class="cash" id="amt" aria-hidden="true"></p>${bar('big',`大步，一次 ${yuan(S[0][1])}`)}${bar('small',`小步，一次 ${yuan(u)}`)}<div class="col">${btn('ok',1,'','main')}</div><h3>或是直接選</h3>`:''}
  <div class="col">${o.map(([n,x])=>btn('to',x,`${n}，${yuan(x)}`)).join('')}${btn('a','x','回到牌局')}</div>`,d=>{
    if(d.a)return back('raise');close();draw();setTimeout(()=>$('call').focus(),60);go({a:'raise',to:d.ok?amt:+d.to})});
  if(!range)return;
  // 兩條拉桿調同一個金額。頭尾各多留一格，這樣不管停在哪裡，再滑一次都會動
  const at2=w=>L.min+Math.floor((amt-L.min)/w)*w,show2=()=>{for(const[id,w]of S){const e=$(id);e.value=at2(w);e.old=+e.value;e.setAttribute('aria-valuetext',word(amt))}$('amt').textContent=word(amt);document.querySelector('#panel [data-ok]').textContent=`確定，${word(amt)}`};
  for(const[id,w]of S){const e=$(id);e.step=w;e.min=L.min-w;e.max=L.min+(Math.ceil((L.max-L.min)/w)+1)*w;e.oninput=()=>{const v=Math.max(L.min,Math.min(L.max,amt+(+e.value-e.old)));amt=v;e.old=+e.value;e.setAttribute('aria-valuetext',word(amt));const q=S.find(x=>x[0]!==id),f=$(q[0]);f.value=at2(q[1]);f.old=+f.value;f.setAttribute('aria-valuetext',word(amt));$('amt').textContent=word(amt);document.querySelector('#panel [data-ok]').textContent=`確定，${word(amt)}`;clearTimeout(e.t);e.t=setTimeout(()=>{if($(id)===e)show2()},400)}}
  show2();
}
function go(a){
  if(!mineNow()||G.sent===G.seen)return;halt();clearTimeout(cueT);
  if(G.T){if(!net&&toCall()){const h=cfg.habit=cfg.habit||{n:0,f:0};h.n++;if(a.a==='fold')h.f++;if(h.n>60){h.n/=2;h.f/=2}}step(G.T,a);if(net)publish2();save();return next()}
  G.sent=G.seen;const g=G,k=G.seen;net.room.presence({act:{id:G.id,i:k,a:a.a,to:a.to||0}}).catch(()=>{});
  acts();setTimeout(()=>{if(G===g&&G.seen===k)G.sent=0},4000); // 沒送到就讓他再按
}
function rush(){ // 蓋牌以後不想等：直接打完
  halt();clearTimeout(cueT);const T=G.T;for(let i=0;!T.over&&i<300;i++)step(T,think(T,T.turn,3));G.seen=T.k-1;G.ran=true;show(T.ev.at(-1));
}
// ---------- 結算 ----------
function settleUp(e){
  const r=a=>rel(nums(a),G.seat),won=r(e.won),back=r(e.back),sh=Array.isArray(e.show)?rel(e.show,G.seat).map(h=>h?cards(h):0):null,d=won.map((x,i)=>x+back[i]-G.put[i]);
  G.end={won,sh,d:d[0],from:G.base};
  if(net?.host){const q=e.won.map((x,i)=>x+e.back[i]-e.s.put[i]);net.last={id:G.id,hum:G.T.hum.slice(),d:q}}
  if(net?.spect||G.paid)return;G.paid=true;
  const from=G.base;coin=Math.max(0,from+d[0]);const S=stats.t=stats.t||{n:0,w:0,max:0,run:0};S.n++;if(won[0]&&d[0]>0){S.w++;S.run=(S.run||0)+1;S.max=Math.max(S.max,d[0])}else S.run=0;
  for(let i=1;i<G.n;i++){const F=foes[NAMES[i]]=foes[NAMES[i]]||{n:0,w:0,sum:0};F.n++;F.sum+=d[i];if(won[i])F.w++}
  G.up=LV.reduce((a,v,i)=>v.need&&from<v.need&&canGo(v)?i:a,0);
  if(net)net.room.presence({coin,st:stats,rdy:G.id}).catch(()=>{});
}
function result(){
  G.done=true;const E=G.end,V=net?net.rule:LV[level],d=E.d,low=coin<Math.max(V.need,V.bet),fold=G.fold[0],small=Math.abs(d)<=G.bet*2;
  const win=E.won.map((x,i)=>x?i:-1).filter(i=>i>=0),ml=any1(d>0?(stats.t.run>2?MS.hot:MS.win):MS.lose);
  const head=d>0?`你贏了 ${yuan(d)}MINE！${small?'':any1(CHEER)}`:d<0?fold?`你蓋牌了，輸了 ${yuan(-d)}`:`你輸了 ${yuan(-d)}${small?'':'。'+any1(OUCH)}`:fold?'你蓋牌了，沒有輸錢':'平手，錢沒有變';
  const mini=(c,on)=>`<span class="${cls(c)}${on?' top':' dim'}">${cardIn(c)}</span>`,who=i=>{const a=E.sh[i].concat(G.board),b=five(a),w=win.includes(i),near=!w&&win.some(j=>called(E.sh[j].concat(G.board))===called(a))?'，其他的牌比較小':'';
    return`<li class="sh${w?' win':''}"><span class="sr">${NAMES[i]}，${w?'贏':'輸'}，${called(a)}${near}，手上是${E.sh[i].map(nm).join('、')}</span><div aria-hidden="true"><b>${NAMES[i]}</b><em>${w?'贏':'輸'}</em><strong>${called(a)}${near}</strong></div><div class="cs" aria-hidden="true">${E.sh[i].map(c=>mini(c,b.includes(c))).join('')}<i></i>${G.board.map(c=>mini(c,b.includes(c))).join('')}</div></li>`};
  const inn=E.sh?E.sh.map((h,i)=>h?i:-1).filter(i=>i>=0).sort((a,b)=>win.includes(b)-win.includes(a)||score(E.sh[b].concat(G.board))-score(E.sh[a].concat(G.board))):[];
  const rows=E.sh?`<ul class="show"><li class="sh"><span class="sr">桌面：${G.board.map(nm).join('、')}</span><div aria-hidden="true"><b>桌面</b></div><div class="cs" aria-hidden="true">${G.board.map(c=>mini(c,true)).join('')}</div></li>${inn.map(who).join('')}</ul>`:'';
  const mineWin=E.sh?.[0]&&win.includes(0)?`，${called(E.sh[0].concat(G.board))}`:'',other=win.filter(i=>i).map(i=>`${NAMES[i]}贏了 ${yuan(E.won[i])}${E.sh?.[i]?`，${called(E.sh[i].concat(G.board))}`:'，其他人都蓋牌了'}`).join('。');
  const again=net&&!net.host?btn('a','new','下一局','main'):btn('a','new','再來一局','main')+btn('a','swap',net?'換電腦對手，再來一局':'換一桌對手，再來一局');
  const title=(other?other+'。':'')+head.replace('MINE',mineWin);
  open(`<h2 id="pt" tabindex="-1">${title}</h2>${rows}<p class="cash"><s aria-hidden="true">${yuan(E.from)}</s>你現在有 ${yuan(coin)}</p>${cfg.maid==='none'||small?'':`<p>荷官${MAID}說：「${ml}」</p>`}
  ${G.up&&!net?`<p><b>恭喜，你可以進${LV[G.up].n}了！</b></p>`:''}${low?`<p><b>${!coin?'你的錢輸光了，可以'+fillT()+'。':net?'你的錢不夠這個房間的門檻了。':`錢低於${LV[level].n}的門檻，要換到別的房間。`}</b></p>`:''}
  <div class="col">${low?(net?'':btn('a',coin>=LV[0].bet?'room':'fill',coin>=LV[0].bet?'選房間':fillT(),'main')):again}${G.up&&!net?btn('a','up',`去${LV[G.up].n}`):''}${!net&&!low?btn('a','room','換房間或人數'):''}${coin<LOW&&!net?btn('a','fill',fillT()):''}${btn('a','home',net?'離開房間':'回到首頁')}</div>`,
  x=>({new:()=>net&&!net.host?askNext():deal(),swap:()=>deal(true),room:rooms,fill:refill,up:()=>{level=G.up;deal(true)},home:net?leave:home})[x.a](),60000);
  const h=$('pt'),f=()=>{if($('pt')===h)h.focus()};if(!small)chips(d>0,tier(G.bet));save();
  setTimeout(()=>{if($('pt')===h&&!(cfg.maid!=='none'&&!small&&maidSay(ml,()=>setTimeout(f,150))))f()},small?60:1000);
  try{yyReact({d,run:(stats.t&&stats.t.run)||0,bet:G.bet||0})}catch(e){}
}
function resume(){
  // 中間去玩了大老二，錢可能變了：以現在的錢為準，不夠帶上桌的就少帶
  if(live2()&&G.T&&!net){const T=G.T,lack=T.st[0]-coin;if(lack>0){T.st[0]-=lack;T.from[0]-=lack;G.st[0]=Math.max(0,G.st[0]-lack);T.ev.forEach(e=>{e.s.st[0]=Math.max(0,e.s.st[0]-lack)})}G.base=coin+G.put[0]}
  if(cfg.rpt!=='vo'&&!vox)pickVoice();close();draw();if(mineNow()&&G.seen===G.T.k)return cue(deskText(),'deal',undefined,0,0);wait(next,300)}
function quit(go2,ret){ // 離開這局：押下去的錢拿不回來
  const x=G.put[0];if(!x||G.fold[0]){G.over=true;save();if(net)drop();return go2()}
  open(`<h2 id="pt" tabindex="-1">放棄這局，已經押的 ${yuan(x)} 拿不回來，確定嗎？</h2><div class="col">${btn('a','x','不放棄，繼續打','main')}${btn('a','ok','確定放棄')}</div>`,d=>{
    if(d.a==='x')return ret();const S=stats.t=stats.t||{n:0,w:0,max:0,run:0};S.n++;S.run=0;G.over=true;save();if(net){net.room.presence({act:null,coin}).catch(()=>{});drop()}go2()});
}
function menu(){
  const S=stats.t||{n:0,w:0,max:0};
  open(`<h2 id="pt" tabindex="-1">我，有 ${yuan(coin)}</h2><p>德州撲克，${net?net.rule.n:LV[level].n}，大盲 ${yuan(G.bet)}，${G.n} 個人。玩了 ${S.n} 局，贏 ${S.w} 局，一局最多贏 ${yuan(S.max)}。</p><div class="col">${btn('a','x','回到牌局','main')}${btn('a','ask','邀請朋友')}${btn('a','set','設定')}${net?btn('a','quit','放棄這局，離開房間'):btn('a','new','放棄這局，重新發牌')+btn('a','home','先回首頁，這局留著')}</div>`,
  d=>({x:()=>back('me'),ask:inviteNow,set:()=>settings(menu),quit:()=>quit(home,()=>back('me')),new:()=>quit(()=>deal(),()=>back('me')),home})[d.a]());
}
function spectate(){ // 等下一局的人先聽：只念桌上看得到的
  const d=net.d;if(!d||d.g!=='t'||!Array.isArray(d.names))return;
  if(G?.id!==d.id||!G.tx){NAMES=d.names.map(x=>clean(x,'朋友'));G=view(d,0,null);G.seen=Math.max(0,(d.ev.at(-1)?.k||1)-1)}
  const e=d.ev.find(x=>x.k>G.seen);if(!e)return;const ev=e.k>G.seen+1?d.ev.at(-1):e;take(ev);if(ev.t==='end')G.over=true;const t=line(ev)+(ev.t==='end'?'。等房主發牌':G.turn>=0?`，換${NAMES[G.turn]}`:'');say(t,false);wait(next);
}
function rules(ret){
  open(`<h2 id="pt" tabindex="-1">德州撲克玩法</h2><ul>
  <li>每個人拿兩張牌，只有自己看得到。桌面會翻開五張大家共用的牌。用自己兩張加桌面五張，選最好的五張來比，最大的人贏走中間全部的錢。</li>
  <li>一局有四次下注：拿到兩張牌以後、翻開三張以後、翻第四張以後、翻最後一張以後。</li>
  <li>小盲和大盲：每局有兩個人要先押一點錢，每局換人。大盲是房間寫的金額，小盲是一半。</li>
  <li>過牌：沒有人下注時，可以不花錢等別人。跟注：押到跟別人一樣多。加注：押更多，別人要跟才能留下來。按下注或加注以後，有兩條拉桿可以調金額，停在上面上下滑：大步一次五個大盲，小步一次半個大盲。調好再按確定。蓋牌：不玩這一局，已經押的錢拿不回來。全下：把面前的錢全部押下去。</li>
  <li>大小順序，從大到小：同花順、鐵支、葫蘆、同花、順子、三條、兩對、一對、高牌。</li>
  <li>這裡 A 最大，2 最小，跟大老二不一樣。A 也可以當 1，排成 A 到 5。花色沒有大小，一樣大就平分。</li>
  <li>其他人都蓋牌，剩下的人不用亮牌就贏，所以牌不好也可以加注嚇人。</li>
  <li>全下的人，只能贏每個對手跟他一樣多的那一份，多的由其他人比。</li>
  <li>每局最多帶 100 個大盲上桌，例如小賭房最多帶 10,000 元，不會一次輸光所有的錢。</li>
  <li>房間：${LV.map(v=>`${v.n}${ruleText(v)}`).join('；')}。小賭房的電腦會看你的動作猜牌，也會嚇人；中賭房翻牌以後會算出最賺的打法；大戶房更常反擊，有一半的時候用賭神的打法；賭神房從拿到牌就開始算，還會記得你常不常蓋牌。電腦都不會偷看你的牌。</li>
  <li>人數：可以選二到八個人，跟朋友連線最多八個人，不夠由電腦補。</li>
  <li>打完攤牌時，會把桌面和每個人的牌排出來，湊成最大一手的五張特別亮。打牌的時候不會告訴你湊到什麼，要自己看。</li>
  <li>蓋牌以後，跟電腦玩時可以按「跳到結果」，不用等他們打完。</li>
  <li>旁白操作：對手、桌面、你的牌，左右滑就會經過。停在桌面上下滑，會一張一張念。點兩下桌面，會念這一輪誰做了什麼。</li>
  <li>電腦的讀屏軟體：按 H 跳到對手、桌面、你的牌、跟注和加注。</li>
  <li>輪到誰，誰就轉到正前方。旁白滑動的順序不會變。</li>
  <li>連線時由房主的手機發牌，你的兩張牌只會傳給你。</li>
  <li>錢跟大老二共用，是遊戲裡的錢，不能儲值，也不能換成真的錢。</li></ul>${btn('a','x','知道了','main')}`,()=>ret());
}
return{seatBox,seatPick,seats,spin,place,draw,swipe,tell,press,deal,next,resume,quit,menu,rules,adopt,join,told,mine:()=>say(myText(),false)};
})();
