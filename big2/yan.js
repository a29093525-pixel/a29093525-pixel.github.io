// 荷官燕燕：全身插畫、動作和打賞。共用 index.html 的面板、聲音和錢
// 燕燕全身。座標 400×900，腳底在 872
const GIRL=(()=>{
const defs=`<defs>
<linearGradient id="gh" x1="0" x2="1"><stop offset="0" stop-color="#1d0f0b"/><stop offset=".3" stop-color="#4b281b"/><stop offset=".55" stop-color="#6b3c28"/><stop offset=".8" stop-color="#3a1d13"/><stop offset="1" stop-color="#180c08"/></linearGradient>
<radialGradient id="gf" cx=".44" cy=".42" r=".72"><stop offset="0" stop-color="#fff0e4"/><stop offset=".6" stop-color="#fbd7c0"/><stop offset="1" stop-color="#e2a688"/></radialGradient>
<linearGradient id="gs" x1="0" x2="1"><stop offset="0" stop-color="#e3a98c"/><stop offset=".35" stop-color="#fde0cd"/><stop offset=".7" stop-color="#f7cdb4"/><stop offset="1" stop-color="#d69a7c"/></linearGradient>
<linearGradient id="gd" x1="0" x2="1"><stop offset="0" stop-color="#6d0414"/><stop offset=".28" stop-color="#c8142c"/><stop offset=".5" stop-color="#ee3147"/><stop offset=".74" stop-color="#b80f26"/><stop offset="1" stop-color="#5c0310"/></linearGradient>
<linearGradient id="gv" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a0006" stop-opacity=".45"/></linearGradient>
<linearGradient id="gg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".5" stop-color="#e5b94e"/><stop offset="1" stop-color="#a97618"/></linearGradient>
<radialGradient id="gi" cx=".5" cy=".7" r=".65"><stop offset="0" stop-color="#d08a4c"/><stop offset=".55" stop-color="#6d3b1a"/><stop offset="1" stop-color="#1f0f08"/></radialGradient>
<radialGradient id="gc"><stop offset="0" stop-color="#ff7d86" stop-opacity=".6"/><stop offset="1" stop-color="#ff7d86" stop-opacity="0"/></radialGradient>
<radialGradient id="gw"><stop offset="0" stop-color="#000" stop-opacity=".6"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>`;
// 後面的長髮
const back=`<g class="g-hair"><path d="M200 62C138 58 112 104 114 166c2 50-22 92-20 146 2 40 22 66 46 72 10-60 20-120 22-170h76c2 50 12 110 22 170 24-6 44-32 46-72 2-54-22-96-20-146 2-62-24-108-86-104z" fill="url(#gh)"/><path d="M122 180c-2 54-22 92-14 150M134 214c-4 44-10 90-4 140M278 180c2 54 22 92 14 150M266 214c4 44 10 90 4 140" stroke="#9a6044" stroke-width="2.4" fill="none" opacity=".5" stroke-linecap="round"/></g>`;
const leg=(s)=>`<g transform="${s?'translate(400 0) scale(-1 1)':''}"><path d="M152 560C148 620 158 668 164 712c4 34 4 76 8 116h22c2-40 6-82 4-116-2-46 2-100 0-152z" fill="url(#gs)"/><path d="M166 700q12 8 26 0" stroke="#cf9274" stroke-width="2" fill="none" opacity=".6"/><path d="M174 716c2 40 2 70 6 106" stroke="#fff3ea" stroke-width="5" opacity=".35" fill="none" stroke-linecap="round"/><path d="M168 822c-2 14-10 26-12 40q-1 10 12 10h22q10 0 8-12l-4-38q-12 12-26 0z" fill="url(#gd)"/><path d="M170 822q12 12 24 0l1 9q-13 11-26 0z" fill="#f6cbb2"/><path d="M168 838q14 10 28 0" stroke="url(#gg)" stroke-width="3" fill="none"/></g>`;
// 合身短旗袍：小 V 領、兩側小開衩
const body=`<g class="g-legs">${leg(0)}${leg(1)}</g>
<path d="M184 232h32v40q-16 18-32 0z" fill="#efb998"/><path d="M184 240q16 20 32 0v14q-16 16-32 0z" fill="#c98665" opacity=".55"/>
<path d="M150 284q50-26 100 0l-14 40-36 12-36-12z" fill="url(#gs)"/><path d="M172 280q14 4 20 10M228 280q-14 4-20 10" stroke="#d39a7c" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/>
<path id="gbody" d="M176 268c-20 5-38 8-48 22 2 24 12 40 15 62 3 26 8 46 11 70-4 28-22 50-25 84-3 40 0 68 4 102l14 3 6-28 4 30q43 8 86 0l4-30 6 28 14-3c4-34 7-62 4-102-3-34-21-56-25-84 3-24 8-44 11-70 3-22 13-38 15-62-10-14-28-17-48-22l-24 42z" fill="url(#gd)"/><use href="#gbody" style="fill:url(#gv)"/>
<path d="M154 424q46 11 92 0" stroke="#5c0310" stroke-width="2" fill="none" opacity=".35"/><path d="M152 352c4 22 7 46 9 66M248 352c-4 22-7 46-9 66" stroke="#4d020c" stroke-width="5" fill="none" opacity=".25" stroke-linecap="round"/>
<path d="M176 268l24 42 24-42" fill="none" stroke="url(#gg)" stroke-width="4.5" stroke-linejoin="round"/><path d="M178 246q6 8 18 13l-4 17-17-8zM222 246q-6 8-18 13l4 17 17-8z" fill="url(#gd)" stroke="url(#gg)" stroke-width="3" stroke-linejoin="round"/>
<path d="M200 310q26 6 42 34 8 14 5 36" fill="none" stroke="url(#gg)" stroke-width="3.6" stroke-linecap="round"/><g fill="url(#gg)" stroke="#8a5d10" stroke-width=".8"><circle cx="201" cy="312" r="6"/><circle cx="224" cy="324" r="4.6"/><circle cx="241" cy="344" r="4.6"/></g>
<path d="M128 608q-1 2 4 3l14 3 6-28 4 30q44 8 88 0l4-30 6 28 14-3q5-1 4-3" fill="none" stroke="url(#gg)" stroke-width="4" stroke-linejoin="round"/>
<g class="flower" stroke-linecap="round"><path d="M164 590c4-50 2-90 34-130M176 540q-16-6-20-22M184 506q18 0 26-14M172 566q18-2 28-18" stroke="#ffd98a" stroke-width="2.6" fill="none"/>${[[200,456,1],[154,514,.72],[212,488,.74],[204,546,.66],[168,330,.6]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})"><g fill="#ffc2cb" stroke="#ffe3e6" stroke-width="1.5">${[0,72,144,216,288].map(a=>`<path transform="rotate(${a})" d="M0-3C-13-10-10-27 0-23 10-27 13-10 0-3z"/>`).join('')}</g><circle r="5" fill="#ffe08a"/></g>`).join('')}</g>
<g class="g-tassel"><path d="M246 424q9 8 8 18" stroke="url(#gg)" stroke-width="3" fill="none"/><circle cx="254" cy="446" r="6" fill="#2fae8a" stroke="#d9fff0" stroke-width="1.5"/><path d="M249 452h10l3 44h-16z" fill="url(#gg)"/><path d="M252 456v38M256 456v38" stroke="#9a6a14" stroke-width="1"/></g>`;
const hand=(k='')=>`<g class="hnd${k}"><path d="M-11-6q11-7 22 0l3 20q0 14-14 15T-14 14z" fill="url(#gs)"/><path class="fing" d="M-9 22l-2 20q0 6 5 5l2-20M-2 27l0 21q3 5 6 0l1-21M6 25l3 18q4 4 6-1l-3-20" fill="#fbd7c0" stroke="#d9a184" stroke-width="1.2" stroke-linejoin="round"/><path d="M-12 4q-9 8-8 18 3 5 7 1l5-12" fill="#fbd7c0" stroke="#d9a184" stroke-width="1.2"/></g>`;
const pinky=`<g class="pk"><path d="M-12-6q11-7 23 0l5 18q1 18-14 19T-14 16z" fill="url(#gs)"/><path d="M-8 14h16q5 1 4 6t-5 5H-5q-5-1-5-6t2-5z" fill="#fbd7c0" stroke="#d9a184" stroke-width="1.3"/><path d="M8 22q8-2 9 6l3 16q0 7-6 7-4-1-3-6l-1-9z" fill="#fbd7c0" stroke="#d9a184" stroke-width="1.3"/></g>`;
// 手臂：上臂從肩膀、前臂從手肘、手從手腕轉
const arm=s=>`<g class="arm ${s}"><g class="up"><path d="M-14-6C-17 30-15 70-12 104q12 8 23 0C14 66 16 28 15-4 8-16-8-16-14-6z" fill="url(#gs)"/><path d="M-17-6C-22 6-22 22-21 33q20 9 39 0c1-12 3-26 1-38C12-22-10-22-17-6z" fill="url(#gd)"/><path d="M-21 31q20 9 39 0" stroke="url(#gg)" stroke-width="4" fill="none"/><g class="fo"><path d="M-12-3q12-9 23 0C12 30 9 64 8 92q-8 5-16 0C-11 60-13 30-12-3z" fill="url(#gs)"/><path d="M-10 79q10 6 19 0" stroke="#3fc79b" stroke-width="5.5" fill="none"/><path d="M-7 79q6 3 9 2" stroke="#d4fff0" stroke-width="1.6" fill="none"/><g class="ha">${hand()}${pinky}</g></g></g></g>`;
const eye=x=>`<g class="eye"><path d="M${x-17} 168q16-21 34-1-4 16-17 16t-17-15z" fill="#fff"/><path d="M${x-17} 167q16-20 34-1l0 5q-17-14-34 0z" fill="#8b6a66" opacity=".35"/><g class="iris"><ellipse cx="${x}" cy="168" rx="10.5" ry="12" fill="url(#gi)"/><ellipse cx="${x}" cy="168" rx="4.6" ry="5.6" fill="#0b0503"/><circle cx="${x-3.6}" cy="162.5" r="4" fill="#fff"/><circle cx="${x+4}" cy="174" r="1.9" fill="#fff" opacity=".9"/></g><path d="M${x-19} 169q17-25 37-2" stroke="#170a07" stroke-width="4.4" fill="none" stroke-linecap="round"/><path d="M${x+(x<200?-18:17)} 167l${x<200?-5:5}-4M${x+(x<200?-14:13)} 161l${x<200?-4:4}-5" stroke="#170a07" stroke-width="2" stroke-linecap="round"/><path d="M${x-9} 183q9 3 17-1" stroke="#c98d74" stroke-width="1" fill="none"/></g><path class="shut" d="M${x-17} 170q17 12 34 0" stroke="#170a07" stroke-width="4" fill="none" stroke-linecap="round"/><path class="grin" d="M${x-17} 174q17-18 34 0" stroke="#170a07" stroke-width="4.2" fill="none" stroke-linecap="round"/><path class="brow" d="M${x-15} ${x<200?146:144}q15-9 30 ${x<200?-2:2}" stroke="#4a281b" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
const head=`<g class="g-head"><path d="M147 158c0-50 20-72 53-72s53 22 53 72c0 42-26 68-46 77q-7 3-14 0c-20-9-46-35-46-77z" fill="url(#gf)"/>
<ellipse cx="168" cy="194" rx="16" ry="10" fill="url(#gc)"/><ellipse cx="232" cy="194" rx="16" ry="10" fill="url(#gc)"/>${eye(174)}${eye(226)}
<path d="M201 176q-5 14-3 18 3 4 7 1" stroke="#c68a6e" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M198 172q3-8 2-14" stroke="#fff" stroke-width="3" opacity=".5" fill="none" stroke-linecap="round"/>
<g class="m0"><path d="M186 209q7-5 14-2 7-3 14 2-14 13-28 0z" fill="#d5233f"/><path d="M185 208q15 6 30 0" stroke="#8a1228" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M194 214q6 2 11 0" stroke="#ffb3bd" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/></g>
<g class="m1"><path d="M181 205q19 6 38 0-3 20-19 20t-19-20z" fill="#8a1228"/><path d="M184 206q16 5 32 0l-2 6q-14 4-28 0z" fill="#fff"/><path d="M190 219q10-6 20 0-10 7-20 0z" fill="#f26d82"/></g>
<g class="m2"><path d="M192 209q4-6 8-3 4-3 8 3 1 10-8 11-9-1-8-11z" fill="#d5233f"/><path d="M196 212q4 3 8 0" stroke="#8a1228" stroke-width="2" fill="none"/></g>
${[147,253].map(x=>`<g class="ear" style="transform-origin:${x}px 200px"><circle cx="${x}" cy="200" r="3.6" fill="url(#gg)"/><path d="M${x} 203v6M${x} 224v5" stroke="#e5b94e" stroke-width="2"/><circle cx="${x}" cy="216" r="6.5" fill="none" stroke="#3fc79b" stroke-width="4"/><path d="M${x-4} 212q3-3 6-2" stroke="#d8fff1" stroke-width="1.4" fill="none"/><path d="M${x-3.5} 229h7l1.6 24h-10.2z" fill="#e0233f"/><path d="M${x-1.4} 232v20M${x+1.4} 232v20" stroke="#8a0a1e" stroke-width=".9"/><path d="M${x-4} 230h8" stroke="url(#gg)" stroke-width="3"/></g>`).join('')}
<path d="M200 66c-46-4-72 32-66 92 2 26 2 44-4 64 14-14 20-34 20-60 2-22 8-36 18-46 6 8 12 14 22 18-4-8-6-14-6-20 12 12 34 22 52 24-4-6-6-10-7-15 10 8 18 20 20 38 2 28 8 48 21 62-6-20-6-38-4-64 6-60-20-97-66-93z" fill="url(#gh)"/><path d="M168 84q-22 18-24 62M186 78q-14 12-18 30M222 80q30 14 34 58M206 80q10 20 28 34" stroke="#b07a58" stroke-width="2.6" fill="none" opacity=".55" stroke-linecap="round"/><path d="M152 104q48-36 96 0" stroke="#e9c3a0" stroke-width="7" fill="none" opacity=".16" stroke-linecap="round"/>
<g transform="translate(250 100) rotate(14)"><g fill="#ff5a72" stroke="#ffc4cd" stroke-width="1.4">${[0,60,120,180,240,300].map(a=>`<path transform="rotate(${a})" d="M0-3C-10-8-9-20 0-18 9-20 10-8 0-3z"/>`).join('')}</g><circle r="5" fill="#ffe08a"/><path d="M6 12q4 12 2 24" stroke="url(#gg)" stroke-width="2.4" fill="none"/><circle cx="8" cy="40" r="3.4" fill="#fff6d8"/></g></g>`;
// 轉身時的背面
const rear=`<g class="g-rear"><g>${leg(0)}${leg(1)}</g><path d="M176 268c-20 5-38 8-48 22 2 24 12 40 15 62 3 26 8 46 11 70-4 28-22 50-25 84-3 40 0 68 4 102l14 3 6-28 4 30q43 8 86 0l4-30 6 28 14-3c4-34 7-62 4-102-3-34-21-56-25-84 3-24 8-44 11-70 3-22 13-38 15-62-10-14-28-17-48-22z" fill="url(#gd)"/><path d="M128 608q-1 2 4 3l14 3 6-28 4 30q44 8 88 0l4-30 6 28 14-3q5-1 4-3" fill="none" stroke="url(#gg)" stroke-width="4"/><path d="M200 62C140 58 120 104 120 166c0 60-22 92-18 150 20 40 60 60 98 62 38-2 78-22 98-62 4-58-18-90-18-150 0-62-20-108-80-104z" fill="url(#gh)"/><path d="M160 100c-18 60-10 160-26 236M184 90c-10 90-4 190-10 274M216 90c10 90 4 190 10 274M240 100c18 60 10 160 26 236" stroke="#a06a4b" stroke-width="2.6" fill="none" opacity=".5"/></g>`;
const front=`<g class="g-front">${back}<g class="g-body">${body}</g><g class="g-top">${head}<g transform="translate(140 300)">${arm('L')}</g><g transform="translate(260 300) scale(-1 1)">${arm('R')}</g></g></g>`;
return{full:`<svg viewBox="0 -56 400 956" class="girl" aria-hidden="true">${defs}<ellipse class="g-shade" cx="200" cy="876" rx="96" ry="13" fill="url(#gw)"/><g class="g-all">${front}${rear}</g><g class="g-fx"></g></svg>`,
bust:`<svg viewBox="82 50 236 268" class="girl" aria-hidden="true">${defs}${front}<g class="hand"><path d="M262 318q0-30 20-40 9-2 12 7l6 16q-8 14-22 17z" fill="#f6cbb0"/><path d="M276 286q8-14 18-16 6 1 4 8 6 0 4 7-2 8-14 12z" fill="#fbd7c0"/><path d="M284 250l25 6-9 34-25-7z" fill="#1f5fae" stroke="#fff" stroke-width="2.6"/><path d="M288 256l16 4-6 23-16-5z" fill="none" stroke="#cfe3ff" stroke-width="1.4"/></g></svg>`}})();

const YAN=(()=>{
const REST={la:9,lb:-14,lh:0,ra:9,rb:-14,rh:0,head:0,y:0,sq:1,turn:0,hair:0,lean:0,hs:1,z:0,lu:1,lf:1,ru:1,rf:1};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,rnd=(a,b)=>a+Math.random()*(b-a),one=a=>a[Math.random()*a.length|0];
let svg=null,E={},P={...REST},run=null,plan=[],raf=0,last=0,parts=[],blink=0,idle=0,face='',held=null;
// 手要放在哪裡，算出肩膀和手肘的角度（左手；右手左右對稱）
const ik=(x,y)=>{const dx=x-140,dy=y-300,d=Math.max(40,Math.min(203,Math.hypot(dx,dy))),a=Math.atan2(-dx,dy),u=104,f=100,b=Math.acos((u*u+d*d-f*f)/(2*u*d)),c=Math.acos((f*f+d*d-u*u)/(2*f*d)),g=180/Math.PI;return[(a+b)*g,-(b+c)*g]};
const L=(x,y,h=0)=>{const[a,b]=ik(x,y);return{la:a,lb:b,lh:h,lu:1,lf:1}},Rr=(x,y,h=0)=>{const[a,b]=ik(400-x,y);return{ra:a,rb:b,rh:h,ru:1,rf:1}};
// 手舉到臉旁邊：手肘往外往下，手臂朝著鏡頭，所以看起來短一點
const via=(x,y,ex=106,ey=374)=>{const g=180/Math.PI,a=Math.atan2(140-ex,ey-300)*g,c=Math.atan2(ex-x,y-ey)*g;let b=c-a;if(b>180)b-=360;if(b<-180)b+=360;return[a,b,Math.hypot(ex-140,ey-300)/101,Math.hypot(x-ex,y-ey)/90]};
const Lv=(x,y,h=0)=>{const[a,b,u,f]=via(x,y);return{la:a,lb:b,lh:h,lu:u,lf:f}},Rv=(x,y,h=0)=>{const[a,b,u,f]=via(400-x,y);return{ra:a,rb:b,rh:h,ru:u,rf:f}};
const k=(d,to,o={})=>({d,to,...o});
// 每個動作：一段一段的姿勢。數字帶一點隨機，每次都不太一樣
const ACT={
  wave(){const n=2+(Math.random()*2|0),s=Math.random()<.5,a=[k(260,{[s?'ra':'la']:rnd(118,135),[s?'rb':'lb']:30,head:s?5:-5},{f:'joy'})];for(let i=0;i<n;i++)a.push(k(170,{[s?'rb':'lb']:62}),k(170,{[s?'rb':'lb']:18}));return a},
  wink(){return[k(260,{head:rnd(6,10),...Rv(252,250,-6)},{f:'wink'}),k(700,{head:rnd(7,11)},{fx:()=>hearts(2,232,170)})]},
  nod(){return[k(300,{...L(190,352),...Rr(210,352),head:0},{f:'glad'}),k(260,{lean:5,sq:.985,head:4}),k(260,{lean:0,sq:1,head:0}),k(300,{})]},
  shy(){return[k(320,{...Lv(152,252,8),...Rv(248,252,8),head:-7},{f:'glad'}),k(330,{head:7}),k(330,{head:-5}),k(300,{head:2})]},
  clap(){const a=[k(220,{...L(184,338),...Rr(216,338)},{f:'joy'})];for(let i=0;i<4;i++)a.push(k(95,{...L(164,336),...Rr(236,336),y:-4}),k(95,{...L(190,338),...Rr(210,338),y:0}));return a},
  heart(){return[k(320,{...L(184,330,10),...Rr(216,330,10),head:5},{f:'joy'}),k(160,{},{fx:()=>big(200,300)}),k(800,{head:-5},{fx:()=>hearts(4,200,290)})]},
  pinky(){return[k(340,{...Rr(232,330,0),hs:1.35,head:5},{f:'joy',pk:1}),k(220,{rh:-22}),k(220,{rh:20}),k(220,{rh:-22}),k(260,{rh:8},{fx:()=>hearts(3,222,300)}),k(260,{})]},
  cheer(){const a=[];for(let i=0;i<2;i++)a.push(k(190,{la:150,lb:-12,ra:150,rb:-12,y:-34,hair:4,sq:1.02},{f:'joy'}),k(190,{la:138,lb:14,ra:138,rb:14,y:0,hair:-4,sq:.98}));a[0].fx=()=>stars(8);return a},
  hop(){const a=[];for(let i=0;i<3;i++)a.push(k(90,{sq:.96,y:0}),k(150,{y:-rnd(30,46),sq:1.03,la:40,ra:40,lb:-50,rb:-50,head:i%2?6:-6},{f:'joy'}),k(150,{y:0,sq:1}));return a},
  sway(){return[k(300,{...L(176,352),...Rr(224,352),lean:5,head:7,hair:-5},{f:'glad'}),k(420,{lean:-5,head:-7,hair:5}),k(420,{lean:5,head:7,hair:-5}),k(300,{lean:0})]},
  spin(){const n=Math.random()<.35?2:1;return[k(200,{la:36,ra:36,lb:-60,rb:-60,sq:.98},{f:'joy'}),k(calm?300:760*n,{turn:calm?0:360*n,la:58,ra:58,lb:-24,rb:-24,hair:0,sq:1},{e:'s',fx:()=>stars(7)}),k(240,{la:30,ra:30,lb:-50,rb:-50,hair:6}),k(260,{hair:-3})]},
  blow(){return[k(340,{...Rv(226,262,-14),head:-3},{f:'kiss'}),k(260,{},{}),k(300,{ru:1,rf:1,ra:82,rb:-40,rh:-20,head:6},{f:'wink',fx:()=>hearts(6,250,230),snd:1}),k(520,{ra:86})]},
  jump(){return[k(260,{...Rv(226,262,-14),sq:.95},{f:'kiss'}),k(300,{y:-92,sq:1.05,ru:1,rf:1,ra:120,rb:-10,la:128,lb:8,hair:7},{f:'joy',e:'o',fx:()=>{hearts(16,210,230);stars(6)},snd:1}),k(260,{y:0,sq:.95,hair:-6},{e:'i'}),k(170,{sq:1.02}),k(420,{sq:1,la:112,ra:112,lb:28,rb:28})]},
  peck(){return[k(420,{z:.35,head:-4,...L(160,352),...Rr(240,352)},{f:'glad'}),k(520,{z:1,head:5},{f:'kiss'}),k(140,{z:1.12},{snd:1,fx:()=>hearts(12,200,330,170)}),k(420,{z:1}),k(520,{z:0,head:-5},{f:'glad'}),k(300,{head:4})]},
  embrace(){return[k(360,{la:78,ra:78,lb:-16,rb:-16,lh:0,rh:0,head:4},{f:'joy'}),k(560,{z:.55,la:70,ra:70,lb:-40,rb:-40}),k(420,{z:.72,...L(214,372),...Rr(186,372),head:12},{f:'glad',fx:()=>hearts(8,200,300)}),k(520,{lean:3}),k(520,{lean:-3}),k(520,{z:0,lean:0,head:0})]},
  hug(){return[k(300,{...L(206,352),...Rr(194,352),head:7},{f:'glad'}),k(420,{lean:4,head:10}),k(420,{lean:-4,head:5}),k(200,{lean:0})]}
};
const SAY={wave:['燕燕開心地對你揮揮手','燕燕踮起腳對你揮手'],wink:['燕燕對你眨了一下眼睛','燕燕歪著頭，對你眨眨眼'],nod:['燕燕雙手放在胸前，對你點點頭','燕燕輕輕地跟你行個禮'],shy:['燕燕捧著臉，害羞地笑了','燕燕害羞得搖搖頭'],clap:['燕燕開心地拍拍手'],heart:['燕燕用雙手比了一個大愛心','燕燕把愛心送給你'],pinky:['燕燕伸出小指，跟你打勾勾','燕燕跟你勾勾小手，不可以反悔'],cheer:['燕燕舉起雙手歡呼','燕燕高興得大喊太棒了'],hop:['燕燕開心得蹦蹦跳跳','燕燕在原地跳了好幾下'],sway:['燕燕開心地左右搖擺','燕燕跟著音樂輕輕搖'],spin:['燕燕開心地轉了一圈，長頭髮飛起來','燕燕轉圈圈給你看，耳墜跟著晃'],blow:['燕燕給你一個飛吻','燕燕親了一下手心，把飛吻吹給你'],jump:['燕燕跳起來，給你一個大大的飛吻','燕燕高高跳起來，愛心灑滿整個畫面'],peck:['燕燕把臉靠過來，啾，親了你一下','燕燕湊近你，輕輕啾了一下'],embrace:['燕燕張開雙手，給你一個大大的擁抱','燕燕靠過來，抱了你一下'],hug:['燕燕把禮物抱在懷裡，捨不得放']};
const POOL4=[['wave','wink','nod','clap'],['shy','heart','pinky','clap','sway'],['spin','hop','cheer','heart','blow','pinky'],['jump','spin','blow','peck','embrace','hop']];
// 愛心、星星、鈔票
const NS='http://www.w3.org/2000/svg',HEART='M0 8C-14-4-9-16 0-8 9-16 14-4 0 8z';
function part(html,p){if(!E.fx)return;if(parts.length>34)parts.shift().g.remove();const g=document.createElementNS(NS,'g');g.innerHTML=html;E.fx.append(g);parts.push({g,t:0,life:1500,vx:0,vy:-60,ay:0,r:0,vr:0,s:1,...p})}
const hearts=(n,x,y,w=70)=>{for(let i=0;i<n;i++)part(`<path d="${HEART}" fill="${one(['#ff4d6d','#ff8fa3','#ff2f55'])}"/>`,{x:x+rnd(30,w)*(i%2?1:-1),y:y+rnd(-30,30),vx:rnd(20,80)*(i%2?1:-1),vy:rnd(-150,-60),s:rnd(1.2,2.8),vr:rnd(-40,40),life:rnd(1300,2300)})};
const stars=n=>{for(let i=0;i<n;i++)part('<path d="M0-10L3-3 10 0 3 3 0 10-3 3-10 0-3-3z" fill="#ffe08a"/>',{x:200+rnd(-150,150),y:rnd(100,620),vy:rnd(-30,10),s:rnd(.8,1.9),vr:rnd(-90,90),life:rnd(700,1400)})};
const bills=n=>{for(let i=0;i<n;i++)part('<path d="M-24-12h48v24h-48z" fill="#d8453f" stroke="#ffd98a" stroke-width="2"/><circle r="7" fill="#ffd98a"/>',{x:rnd(40,360),y:rnd(-160,-20),vx:rnd(-25,25),vy:rnd(190,320),vr:rnd(-160,160),r:rnd(0,360),life:3200})};
const big=(x,y)=>part(`<path d="${HEART}" fill="#ff3b5f" stroke="#ffc2cd" stroke-width=".8"/>`,{x,y,vy:-26,s:.5,grow:5.5,life:1700});
const ease={io:t=>t<.5?2*t*t:1-2*(1-t)*(1-t),o:t=>1-(1-t)*(1-t),i:t=>t*t,s:t=>t<.5?4*t*t*t:1-4*(1-t)**3};
function look(f){if(f===face)return;face=f;if(!E.m)return;const on=(a,v)=>a.forEach(e=>e.style.display=v?'inline':'none');on(E.m[0],!f||f==='wink'||f==='glad');on(E.m[1],f==='joy');on(E.m[2],f==='kiss');if(f==='glad'){on(E.m[0],0);on(E.m[1],1)}lids()}
function lids(shut){const f=face;E.eye.forEach((e,i)=>{const g=f==='glad',w=f==='wink'&&i===1||f==='kiss',s=!g&&(w||shut);e.style.display=g||s?'none':'inline';E.shut[i].style.display=s?'inline':'none';E.grin[i].style.display=g?'inline':'none'})}
function frame(t){
  if(!svg?.isConnected){raf=0;return}raf=requestAnimationFrame(frame);const dt=Math.min(50,t-last);last=t;
  if(!run&&plan.length){const s=plan.shift();run={s,t:0,from:{...P}};if(s.f!==undefined)look(s.f);if(s.pk!==undefined)hand(s.pk);s.fx?.();if(s.snd)smack()}
  if(run){run.t+=dt;const s=run.s,q=Math.min(1,run.t/s.d),w=ease[s.e||'io'](q);for(const i in s.to)P[i]=run.from[i]+(s.to[i]-run.from[i])*w;if(q===1){if(s.end){P.turn=0;hand(0);look('');item(null)}run=null;if(!plan.length)idle=t+rnd(3500,7000)}}
  else if(t>idle){idle=t+rnd(4000,8000);const i=Math.random();plan=i<.35?[k(500,{head:rnd(-7,7)}),k(900,{}),k(600,{head:0})]:i<.6?[k(500,{lean:rnd(-2.5,2.5),hair:3}),k(800,{hair:-2}),k(600,{lean:0,hair:0})]:i<.8?[k(450,{...Rv(256,246),head:-5}),k(500,{rh:12}),k(600,{...rest()})]:[k(300,{},{f:'joy'}),k(1200,{head:4}),k(400,{head:0},{f:''})]}
  if(t>blink){if(!face)lids(1);if(t>blink+120){if(!face)lids(0);blink=t+rnd(1800,4600)}}
  const b=calm?0:Math.sin(t/900),A=(e,v)=>e.setAttribute('transform',v),c=Math.cos(P.turn*Math.PI/180),sp=run?.s.e==='s'?Math.sin(Math.min(1,run.t/run.s.d)*Math.PI):0,sx=Math.max(.14,Math.abs(c));
  E.front.style.display=c>=0?'inline':'none';E.rear.style.display=c<0?'inline':'none';
  A(E.all,`translate(0 ${P.y+P.z*300}) translate(200 200) scale(${1+P.z*2.1}) translate(-200 -200) translate(200 872) rotate(${P.lean*.5}) scale(${(2-P.sq)*sx} ${P.sq}) translate(-200 -872)`);A(E.shade,`translate(200 876) scale(${1+P.y/260}) translate(-200 -876)`);
  A(E.top,`translate(0 ${b*1.6}) rotate(${P.lean*.5} 200 420)`);A(E.head,`rotate(${P.head+b*.6} 200 246)`);
  const hs=P.hair+b*.8+P.lean*.4;A(E.hair,`translate(200 90) rotate(${hs}) scale(${1+sp*.45/Math.max(.35,sx)*.5} 1) translate(-200 -90)`);E.ear.forEach(e=>e.style.transform=`rotate(${-P.head*1.3-hs*2+sp*38}deg)`);A(E.tas,`rotate(${hs*2+sp*40} 250 426)`);
  for(const q of'lr'){A(E[q+'a'],`rotate(${P[q+'a']+b}) scale(1 ${P[q+'u']})`);A(E[q+'b'],`translate(0 101) scale(1 ${1/P[q+'u']}) rotate(${P[q+'b']}) scale(1 ${P[q+'f']})`);A(E[q+'h'],`translate(0 90) scale(1 ${1/P[q+'f']}) rotate(${P[q+'h']}) scale(${q==='r'?P.hs:1})`)}
  parts=parts.filter(p=>{p.t+=dt;const q=p.t/p.life;if(q>=1){p.g.remove();return false}const s=dt/1000;p.x+=p.vx*s;p.y+=p.vy*s;p.r+=p.vr*s;A(p.g,`translate(${p.x} ${p.y}) rotate(${p.r}) scale(${p.s*(p.grow?1+(p.grow-1)*Math.min(1,q*3):1)})`);p.g.style.opacity=q>.7?(1-q)/.3:1;return true});
}
const rest=()=>({la:9,lb:-14,lh:0,ra:9,rb:-14,rh:0,head:0,y:0,sq:1,hair:0,lean:0,hs:1,z:0,lu:1,lf:1,ru:1,rf:1});
function hand(on){const e=E.rh;if(!e)return;e.querySelector('.hnd').style.display=on?'none':'inline';e.querySelector('.pk').style.display=on?'inline':'none'}
function item(k2){held?.remove();held=null;if(k2===null||!E.top)return;const g=document.createElementNS(NS,'g');const car=k2===3,z=car?300:120;g.innerHTML=`<svg x="${200-z/2}" y="${(car?790:305)-z/2}" width="${z}" height="${z}" viewBox="0 0 100 100">${GIVE[k2].art}</svg>`;held=g;car?E.fx.before(g):E.top.insertBefore(g,E.arms)}
function mount(box){
  box.innerHTML=GIRL.full;svg=box.querySelector('svg');const q=s=>svg.querySelector(s),all=s=>[...svg.querySelectorAll(s)];
  E={all:q('.g-all'),front:q('.g-front'),rear:q('.g-rear'),top:q('.g-top'),head:q('.g-head'),hair:q('.g-hair'),shade:q('.g-shade'),tas:q('.g-tassel'),fx:q('.g-fx'),ear:all('.g-front .ear'),eye:all('.g-front .eye'),shut:all('.shut'),grin:all('.grin'),m:[all('.m0'),all('.m1'),all('.m2')],la:q('.L .up'),lb:q('.L .fo'),lh:q('.L .ha'),ra:q('.R .up'),rb:q('.R .fo'),rh:q('.R .ha'),arms:q('.L').parentNode};
  P={...REST,...rest()};plan=[];run=null;parts=[];face='x';look('');hand(0);held=null;last=performance.now();blink=last+1500;idle=last+3000;if(!raf)raf=requestAnimationFrame(frame);
}
function act(names,pre=[]){plan=[...pre];if(P.turn%360||run){P.turn%=360;run=null}hand(0);for(const n of names){plan.push(...ACT[n]().map((s,i)=>i?s:{...s,pk:s.pk||0,to:{...rest(),...s.to}}));plan.push(k(260,{...rest(),turn:0},{f:'joy',pk:0}));plan.at(-1).fix=1}plan.push(k(420,rest(),{f:'joy',end:1}))}
function smack(){if(cfg.sound)tone([[1900,0,.05],[1250,.05,.07],[2100,.16,.3],[2640,.24,.4]])}
// ---------- 打賞 ----------
const GIVE=[{n:'花',p:500,get art(){return GIFT[1].art}},{n:'鑽石',p:5000,art:'<path d="M26 22h48l20 24-44 46L6 46z" fill="#9be4ff"/><path d="M26 22l10 24-30 0zM74 22L64 46h30z" fill="#d9f6ff"/><path d="M36 46h28L50 92z" fill="#c2efff"/><path d="M26 22l10 24 14-24 14 24 10-24M6 46h88M36 46l14 46 14-46" stroke="#fff" stroke-width="2.4" fill="none"/>'},
  {n:'鑽戒',p:50000,art:'<circle cx="50" cy="64" r="27" fill="none" stroke="#e5b94e" stroke-width="9"/><path d="M31 50a27 27 0 0 1 20-13" stroke="#fff3c4" stroke-width="3" fill="none"/><path d="M36 8h28l12 13-26 26-26-26z" fill="#a8e8ff"/><path d="M36 8l6 13-18 0zM64 8l-6 13h18z" fill="#e6faff"/><path d="M42 21h16l-8 26z" fill="#d0f3ff"/><path d="M24 21h52M36 8l6 13 8 26 8-26 6-13" stroke="#fff" stroke-width="2" fill="none"/>'},{n:'跑車',p:500000,get art(){return GIFT[2].art}}];
const HELLO=[['怎麼了，找我呀','你好呀，今天手氣好嗎','要加油喔，我在這裡陪你'],['你來啦，我等你好久了','今天也要贏錢喔','怎麼了，找我呀'],['你終於來看我了，好開心','有你在，上班都不累了','你來啦，我等你好久了'],['我剛剛還在想你呢','你一來，我心情就變好了','你終於來看我了，好開心'],['我最喜歡你來找我了','你對我的好，我都記得','我剛剛還在想你呢','你一來，我心情就變好了']];
const POKE=['怎麼了嘛','幹嘛呀，嚇我一跳','一直看我，我會害羞','專心打牌啦，不可以偷懶','陪我聊一下嘛'];
const THANK=[['謝謝你，你人真好','收到了，我會好好存起來','有你真好'],['哇，這麼多呀，謝謝你','你真的好大方喔','有你真好'],['天啊，好開心，我轉一圈給你看','今天晚上可以吃大餐了','你真的好大方喔','我開心到要跳起來了'],['你對我最好了，給你一個飛吻','哇，我是不是在作夢','我開心到要跳起來了']];
const LINK={'我們打勾勾，你要常常來喔':'pinky','給你一個大大的愛心':'heart','天啊，好開心，我轉一圈給你看':'spin','你對我最好了，給你一個飛吻':'jump','我開心到要跳起來了':'hop','一直看我，我會害羞':'shy'}; // 說到做到
const GOT=['好漂亮的花，好香喔','亮晶晶的，我好喜歡','這個戒指，我會一直戴著','是跑車耶，下班載你去兜風'];
const RANK=['剛認識','熟朋友','好朋友','老交情','最特別的人'],NEED=[0,30,100,250,600];
const rank=()=>NEED.reduce((a,x,i)=>(cfg.love||0)>=x?i:a,0);
const used=[],fresh2=a=>{const b=a.filter(x=>!used.includes(x)),x=one(b.length?b:a);used.push(x);if(used.length>7)used.shift();return x};
const unit=()=>G?.tx?G.bet:LV[tier(G?.bet||0)].t;
const name2=()=>({m:'哥哥',f:'姐姐'})[cfg.sex]||'',line=t=>{const n=name2();return n&&!/^哇|^天啊/.test(t)&&Math.random()<.8?`${n}，${t}`:t};
const purse2=()=>G?.tx?TX.tipMax():coin;
let heat=0,turnId=0;
function speak(t,more,then){ // 先讓燕燕說，再由旁白念她做了什麼
  const id=++turnId,ok=()=>turnId===id&&$('yan');$('pt').textContent=`燕燕說：「${t}」`;$('yd').textContent=more;
  if(!maidSay(t,()=>{if(ok()){if(more)say(more,false);then?.()}})){say(`燕燕說：${t}。${more}`,false);then?.()}
}
function rate(){const r=rank(),n=NEED[r+1];return`好感：${RANK[r]}${n?`，再 ${n-(cfg.love||0)} 分就是${RANK[r+1]}`:''}`}
function show(){
  const w=unit(),max=Math.floor(purse2()/w)*w,can=max>=w;let amt=w;heat=0;
  open(`<div id="yan"><h2 id="pt" tabindex="-1">燕燕</h2><button id="yfig" aria-label="燕燕，點兩下逗逗她"></button><div class="ctl"><p id="yd" aria-hidden="true"></p><p id="yl">${rate()}</p>
  ${can?`<p class="cash" id="amt" aria-hidden="true"></p><div class="bar"><input type="range" id="tip" aria-label="打賞多少，一次 ${yuan(w)}"></div>${btn('ok',1,'打賞','main')}`:`<p>${purse2()<w&&coin>=w?'錢都帶上桌了，這局打完再打賞。':'錢先留著打牌，贏了再來打賞。'}</p>`}
  <div class="row">${GIVE.map((g,i)=>btn('gv',i,`${g.n}<br>${yuan(g.p)}`)).join('')}</div>${btn('a','x','回到牌局')}</div></div>`,(d,b)=>{
    if(d.a){turnId++;hush();$('panel').classList.remove('stage');return back('maid')}
    if(b.id==='yfig'){const r=rank(),t=fresh2(POKE),n=LINK[t]||fresh2(POOL4[Math.min(3,Math.random()*(r+1.4)|0)]);act([n]);return speak(line(t),one(SAY[n]))}
    const gift=d.gv!==undefined?+d.gv:null,x=gift===null?amt:GIVE[gift].p;
    if(x>purse2())return say(coin>=x?'錢都帶上桌了，這局打完再送':`錢不夠，還差 ${yuan(x-coin)}`,false);
    give2(x,gift)},60000);
  const P2=$('panel');P2.classList.add('stage');mount($('yfig'));
  if(can)slide($('tip'),{min:w,max,step:w,value:w,text:yuan,on:v=>{amt=v;$('amt').textContent=`打賞 ${yuan(v)}`;P2.querySelector('[data-ok]').textContent=`打賞 ${yuan(v)}`}});
  const t=line(fresh2(HELLO[rank()])),h=$('pt'),f=()=>{if($('pt')===h)h.focus()};h.textContent=`燕燕說：「${t}」`;act([one(['wave','wink','sway'])]);if(!maidSay(t,()=>setTimeout(f,120)))setTimeout(f,60);
}
function give2(x,gift){
  const w=unit(),q=x/w,was=rank();TX.tipPay(x);if(net){net.bal[0]=coin;net.room.presence({coin:purse(),tip:{t:Date.now(),a:x,g:gift===null?-1:gift}}).catch(()=>{})}
  let lv=q<3?0:q<10?1:q<30?2:3;if(gift!==null)lv=Math.max(lv,gift);heat+=1+lv;if(heat>5)lv=Math.min(3,lv+1);if(heat>14)lv=3; // 一直打賞，她會越來越興奮
  cfg.love=Math.round((cfg.love||0)+Math.max(3,10*Math.log10(x/50)+(gift===null?0:5)));save();
  const up=rank()>was,t=up?'我們越來越熟了耶':gift!==null?GOT[gift]:fresh2(Math.random()<.35&&lv<3&&lv>0?['我們打勾勾，你要常常來喔','給你一個大大的愛心']:THANK[lv]);
  const first=gift!==null?'hug':LINK[t]||fresh2(POOL4[lv]),list=[first];for(let i=Math.random()<.5?1:0;i<lv;i++)list.push(fresh2(POOL4[Math.min(3,lv-(Math.random()<.4?1:0))].filter(n=>n!==list.at(-1))));
  item(null);act(list);if(gift!==null){parts.forEach(p=>p.g.remove());parts=[];item(gift);stars(10)}else bills([3,7,14,26][lv]);if(lv>1)hearts(4*lv,200,300);
  if(cfg.sound)gift!==null?sfx('gift',gift===3?2:gift?1:0):chips(true,lv);
  $('yl').textContent=rate();const M=Math.floor(purse2()/w)*w,e=$('tip');if(e)M<w?setTimeout(()=>{if($('tip')===e){e.closest('.bar').remove();$('amt').remove();document.querySelector('#panel [data-ok]')?.remove()}},50):e.limit(M);
  speak(line(t),`${list.slice(0,2).map(n=>one(SAY[n])).join('，又')}。${up?`好感升到${RANK[rank()]}了。`:''}你還有 ${yuan(coin)}`.replace('又燕燕','又'));
}
return{show,mount,act,item,bills,ACT,SAY,GIVE,_:()=>({P,plan,run})};
})();
