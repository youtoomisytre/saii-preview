import{B as e,C as t,D as n,L as r,M as i,N as a,O as o,R as s,_ as c,a as l,c as u,g as d,i as f,j as p,o as m,r as h,t as g,w as _,x as v,z as y}from"./three.module-Cmqr3Ik7.js";function b(e){return function(){e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function x(e,t){let n=0;for(let r=0;r<3;r++){let i=e>>r&1,a=t>>r&1;n|=((i^a)<<1|a)<<2*(2-r)}return(n+.5)/64}var S=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},ee=.5;function te(e){return 1.12-.88*Math.max(0,e)**1.9}var C={std:{feet:.8,roof:.119,low:.735,cx:.5,grid:[44.8,20.8,37]},wide:{feet:.86,roof:.19,low:.76,cx:0,grid:[45.4,22,24]}},w={wide:`s3w-day.jpg`,std:`s3-day.jpg`},T=[.14,.5];function E(e,t,n,r){let i=Math.min(1,Math.max(0,1-(.299*e+.587*t+.114*n)/r));return S(T[0],T[1],i)}function ne(e,t,n){let r=Math.max(e,t,n);return S(.17,.3,r-Math.min(e,t,n))*S(.55,.78,r)}async function D(e,t){let n=new Image;n.decoding=`async`,n.src=e,await n.decode();let r=n.naturalWidth,i=n.naturalHeight,a=document.createElement(`canvas`);a.width=r,a.height=i;let o=a.getContext(`2d`,{willReadFrequently:!0});o.drawImage(n,0,0);let s=o.getImageData(0,0,r,i).data,c=[],l=[],u=[],d=Math.round(i*.05);for(let e=0;e<d;e+=2)for(let t=0;t<r;t+=3){let n=(e*r+t)*4;s[n]+s[n+1]+s[n+2]>600&&(c.push(s[n]),l.push(s[n+1]),u.push(s[n+2]))}let f=e=>(e.sort((e,t)=>e-t),e.length?e[e.length>>1]:242),p=[f(c),f(l),f(u)].map(e=>e/255),m=.299*p[0]+.587*p[1]+.114*p[2],h=new Float32Array(r*i),g=new Uint8Array(r*i);for(let e=0,t=0;e<r*i;e++,t+=4){let n=s[t]/255,r=s[t+1]/255,i=s[t+2]/255,a=ne(n,r,i);a>.5?g[e]=i>n?1:2:h[e]=E(n,r,i,m)*(1-a)}return{key:t,w:r,h:i,img:n,paper:p,paperL:m,ink:h,acc:g}}function O(){let e=window.innerWidth,t=window.innerHeight,n=e<760,r=document.querySelector(`.ui`),i=parseFloat(r.dataset.shift)||0,a=document.querySelector(`.hero h1`).getBoundingClientRect().top+window.scrollY+i,o=document.querySelector(`.top .logo`),s=o?o.getBoundingClientRect().left:24,c=0,l=[],u=(e,t,n,r,i=0)=>{t.width>0&&t.height>0&&e.push({x0:t.left-n,y0:t.top+i-r,x1:t.right+n,y1:t.bottom+i+r})};for(let e of document.querySelectorAll(`.top .logo, .top .nav a`)){let t=e.getBoundingClientRect();t.height>0&&(c=Math.max(c,t.bottom),u(l,t,2,0))}let d=[],f=[],p=[],m=window.scrollY+i;for(let[e,t]of[[`.hero h1`,d],[`.hero p`,f]]){let n=document.createRange();n.selectNodeContents(document.querySelector(e));for(let e of n.getClientRects())u(t,e,4,-2,m)}for(let e of document.querySelectorAll(`.hero .cta .pill`))u(p,e.getBoundingClientRect(),2,2,m);let h=f.concat(p),g=d.concat(h),_=g.length?g.reduce((e,t)=>({x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}),{x0:1e9,y0:1e9,x1:-1e9,y1:-1e9}):{x0:0,y0:t,x1:0,y1:t},v=[e,t,...[...d,...h,...l].map(e=>`${Math.round(e.x0)},${Math.round(e.y0)},${Math.round(e.x1)},${Math.round(e.y1)}`)].join(`|`);return{W:e,H:t,narrow:n,pad:s,x0:s,x1:e-s,navBottom:c,termBottom:c,cornerTop:t,h1Top:a,head:d,text:h,textP:f,textCta:p,nav:l,textBox:_,labels:[],trLabel:null,sy:m,sig:v}}function k(e,t,n){let r=1e9;for(let i of e){let e=Math.max(i.x0-t,0,t-i.x1),a=Math.max(i.y0-n,0,n-i.y1),o;o=e===0&&a===0?-Math.min(t-i.x0,i.x1-t,n-i.y0,i.y1-n):Math.hypot(e,a),o<r&&(r=o)}return r}function A(e,t,n,r,i,a=t){return(o,s)=>{let c=a+(1-a)*S(-2,n,k(e.head,o,s)),l=t+(1-t)*S(-2,n*.6,k(e.text,o,s)),u=e.labels.length?r+(1-r)*S(-2,i,k(e.labels,o,s)):1;return Math.min(c,l,u)}}function re(e,t=!1,n=!0){let r=Math.ceil(e.W),i=Math.ceil(e.H),a=document.createElement(`canvas`);a.width=r,a.height=i;let o=a.getContext(`2d`,{willReadFrequently:!0});o.globalCompositeOperation=`lighten`,o.lineJoin=`round`;let s=e.sy,c=.74,l=(e,t)=>e===`r`?`rgb(${Math.round(255*t)},0,0)`:`rgb(0,${Math.round(255*t)},0)`,u=(e,r,i)=>{if(!e)return;let a=getComputedStyle(e),s=parseFloat(a.fontSize);o.font=`${a.fontWeight} ${a.fontSize} ${a.fontFamily}`;try{o.letterSpacing=a.letterSpacing===`normal`?`0px`:a.letterSpacing}catch{}let u=[],d=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let e=d.nextNode();e;e=d.nextNode()){let t=e.textContent,n=/\S+/g,r;for(;r=n.exec(t);){let t=document.createRange();t.setStart(e,r.index),t.setEnd(e,r.index+r[0].length);let n=t.getClientRects()[0];if(!n||n.width<=0)continue;let a=o.measureText(r[0]).fontBoundingBoxAscent??s*.9;u.push([r[0],n.left,n.top+i+a])}}let f=[[c,(t?.62:.26)*s,(t?.3:.075)*s],[1,2*(1.2+.075*s),Math.max(.8,.35*(1.2+.075*s))]];for(let[e,t,i]of r===`g`||!n?f.slice(1):f){o.filter=`blur(${i.toFixed(2)}px)`,o.fillStyle=o.strokeStyle=l(r,e),o.lineWidth=t;for(let[e,t,n]of u)o.strokeText(e,t,n),o.fillText(e,t,n)}},d=(e,t,r,i)=>{if(!e)return;let a=e.getBoundingClientRect();if(!(a.width<=0))for(let[e,s]of t===`g`||!n?[[1,i]]:[[c,i*3],[1,i]])o.filter=`blur(${(s*.4).toFixed(2)}px)`,o.fillStyle=l(t,e),o.beginPath(),o.roundRect(a.left-s,a.top+r-s,a.width+2*s,a.height+2*s,a.height/2+s),o.fill()};u(document.querySelector(`.hero h1`),`r`,s),u(document.querySelector(`.hero p`),`r`,s);for(let e of document.querySelectorAll(`.hero .cta .pill`))d(e,`r`,s,4);for(let e of document.querySelectorAll(`.top .nav a:not(.pill)`))u(e,`g`,0);for(let e of document.querySelectorAll(`.top .nav .pill`))d(e,`g`,0,4);let f=document.querySelector(`.top .logo`);if(f){u(f,`g`,0);let e=f.querySelector(`i`);e&&d(e,`g`,0,3)}o.filter=`none`;let p=o.getImageData(0,0,r,i).data;return{canvas:a,W:r,H:i,at:(e,t)=>{let n=Math.round(e),a=Math.round(t);if(n<0||a<0||n>=r||a>=i)return 0;let o=(a*r+n)*4;return Math.max(p[o],p[o+1])/255}}}function ie(e,t,n){let r=e.W,i=e.H,a=(e,n)=>{e.font=`700 ${n}px ${t}`;try{e.letterSpacing=`${(-.045*n).toFixed(2)}px`}catch{}},o=(e=>{let t=document.createElement(`canvas`);t.width=640,t.height=280;let n=t.getContext(`2d`,{willReadFrequently:!0});a(n,e),n.lineJoin=`round`,n.lineWidth=e*.022;let r=e*1.1;n.fillText(`SAI`,e*.2,r),n.strokeText(`SAI`,e*.2,r);let i=n.getImageData(0,0,t.width,t.height).data,o=t.width,s=0,c=t.height,l=0;for(let e=0;e<t.height;e++)for(let n=0;n<t.width;n++)i[(e*t.width+n)*4+3]>127&&(n<o&&(o=n),n>s&&(s=n),e<c&&(c=e),e>l&&(l=e));return{w:s-o+1,h:l-c+1,offX:o-e*.2,offTop:r-c}})(200),s=(o.w+.32999999999999996*o.h)/200,c=o.h/200,l,u,d=1;if(e.narrow){l=e.termBottom+14;let t=Math.max(60,e.h1Top-26-l);u=Math.min((e.x1-e.x0)*1/s,t*.8/c)}else{l=e.navBottom+24;let t=i-22-l,n=(r-e.pad*.6-e.pad*.6)/s,a=t/c;u=Math.min(n,a),a<n&&(d=Math.min(1.16,n/a))}let f=u/200,p=o.h*f,m=o.w*f*d,h=.21*p*d,g=.12*p*d,_=m+g+h,v=(r-_)/2;e.narrow&&(l+=Math.max(0,(e.h1Top-26-l-p)*.42));let y=l+p,b=l+o.offTop*f,C=document.createElement(`canvas`);C.width=Math.ceil(r),C.height=Math.ceil(Math.max(i,y+4));let w=C.getContext(`2d`,{willReadFrequently:!0});a(w,u),w.fillStyle=`#000`,w.strokeStyle=`#000`,w.lineJoin=`round`,w.lineWidth=u*.022,w.setTransform(d,0,0,1,v,0),w.fillText(`SAI`,-o.offX*f,b),w.strokeText(`SAI`,-o.offX*f,b),w.setTransform(1,0,0,1,0,0);let T=w.getImageData(0,0,C.width,C.height).data,E=C.width,ne=C.height,D=(e,t)=>{let n=Math.round(e),r=Math.round(t);return n>=0&&r>=0&&n<E&&r<ne&&T[(r*E+n)*4+3]>=128},O=e.narrow?Math.max(2.4,p/46):Math.max(3.2,p/80),re=O*.866,ie=A(e,1,1,.1,16),ae=(t,n)=>1-S(-4,34,Math.min(k(e.head,t,n),k(e.text,t,n))),j=v-O,M=l-O,N=Math.ceil((m+2*O)/O)+1,oe=Math.ceil((p+2*O)/re)+1,P=[],F=new Float32Array(N).fill(-1);for(let e=0;e<oe;e++){let t=M+(e+.5)*re,r=(t-l)/p,i=te(r);for(let a=0;a<N;a++){let o=j+(a+.5+(e&1)*.5)*O;if(!D(o,t))continue;r>F[a]&&(F[a]=r);let s=ae(o,t),c=Math.max(i,ee*s)*ie(o,t),l=.45*x(a,e)+.55*n();if(l>c+.08)continue;let u=O*(.42+.42*S(.12,1,c))*(.94+.12*n());P.push({x:o,y:t,s:u,d0:c,th:l,yn:r,kind:0,pale:s})}}let se=Math.min(i-30,e.cornerTop-22),ce=A(e,0,26,0,10);for(let e=0;e<N;e++){if(F[e]<.55)continue;let t=+(n()<.5)+ +(n()<.22)+ +(n()<.08);for(let r=0;r<t;r++){let t=y+(1+Math.floor(-Math.log(1-n()*.999)*(p*.1)/O))*O,r=j+(e+.5+(n()-.5)*7)*O;t>se||n()>ce(r,t)||P.push({x:r,y:t,s:O*.5,d0:2,th:0,yn:1+(t-y)/p,kind:1})}}let le=Math.round(N*.3);for(let e=0;e<le;e++){let e=v+n()*m,t=l+p*(.55+n()*.6)+n()*n()*p*.3;t>se||D(e,t)||n()>ce(e,t)||P.push({x:e,y:t,s:O*(.38+.2*n()),d0:2,th:0,yn:1+(t-y)/p,kind:1})}let I=[],L=O,R=v+m+g,z=Math.max(2,Math.round(h/L)),ue=e.narrow?p:p*.86,B=Math.max(4,Math.round(ue/L));for(let e=0;e<B;e++)for(let t=0;t<z;t++){let n=R+(t+.5)*L,r=l+(e+.5)*L;ie(n,r)<.5||I.push({x:n,y:r,s:L*1.3,d0:2,th:0,yn:(e+.5)/B,kind:2})}return{black:P,indigo:I,p:O,capH:p,capTop:l,base:y,bbox:{x:v,y:l,w:_,h:p,base:y},bar:{x:R,y:l,w:z*L,h:B*L}}}function ae(e,t){let n=C[t.key],r=e.W,i=e.H,a=Math.max(r/t.w,i/t.h)*(1+1e-6),o=t.w*a,s=t.h*a,c=Math.min(0,Math.max(r-o,r/2-n.cx*o)),l=Math.min(0,i-8-n.feet*s,e.textBox.y0-6-n.low*s),u=e.navBottom+4-n.roof*s;return{ox:c,oy:Math.max(i-s,Math.min(l<0?Math.max(l,u):0,0,i-8-n.feet*s)),dw:o,dh:s,sc:a,M:n,tight:l<u-.5}}function j(e,t,n,r){let i=e.narrow?2.2:2.6,a=0,o=0;for(let t=0;t<e.H;t+=12)for(let i=0;i<e.W;i+=12){let e=Math.floor((i-r.ox)/r.sc),s=Math.floor((t-r.oy)/r.sc);if(e<0||s<0||e>=n.w||s>=n.h)continue;let c=s*n.w+e;a+=n.acc[c]?1:+(n.ink[c]>.02),o++}let s=o?a/o:.5,c=Math.max(i,Math.sqrt(s*1.6*e.W*e.H/95e3));return Math.max(2,Math.round(c*t))/t}function M(e,t,n,r){let{W:i,H:a}=e,o=ae(e,n),{ox:s,oy:c,sc:l}=o,u=j(e,t,n,o),d=Math.ceil(i/u),f=Math.ceil(a/u),p=n.w,m=n.h,h=n.ink,g=n.acc,_=[];for(let e=0;e<f;e++){let t=(e+.5)*u,n=Math.max(0,Math.floor((t-u/2-c)/l)),i=Math.min(m,Math.max(Math.floor((t-u/2-c)/l)+1,Math.ceil((t+u/2-c)/l)));if(!(i<=n))for(let e=0;e<d;e++){let a=(e+.5)*u,o=Math.max(0,Math.floor((a-u/2-s)/l)),c=Math.min(p,Math.max(Math.floor((a-u/2-s)/l)+1,Math.ceil((a+u/2-s)/l)));if(c<=o)continue;let d=0,f=0,m=0,v=0;for(let e=n;e<i;e++)for(let t=o;t<c;t++){let n=e*p+t;d++,g[n]===1?m++:g[n]===2?v++:f+=h[n]}if(!d)continue;let y=r?r.at(a,t):0;if(y>=.999)continue;let b=1-y;if((m+v)/d>.45){let e=m>=v;_.push({x:a,y:t,s:u*1.42*b,cls:2,r:e?61/255:200/255,g:e?59/255:242/255,b:e?243/255:90/255,blue:e,wm:y});continue}let x=f/d;if(x<.05)continue;let S=u*Math.min(1.45,1.13*Math.sqrt(x)*(1+.28*x*x))*b;S<.45||_.push({x:a,y:t,s:S,cls:0,r:.043,g:.047,b:.063,blue:!1,wm:y})}}return{dots:_,p:u,box:{x:s,y:c,w:o.dw,h:o.dh},place:o}}function N(e,t,n,r,i){let a=Math.max(e.length,t.length);if(!a)return{a:[],b:[],N:0};let o=(e,t)=>{let n=e.slice();for(;n.length<a;){let r=e[Math.floor(i()*e.length)];n.push({...r,s:0,kind:t,hidden:!0})}return n},s=o(e,3).map(e=>({o:e,k:n(e)+i()*.04})),c=o(t,0).map(e=>({o:e,k:r(e)+i()*.04}));return s.sort((e,t)=>e.k-t.k),c.sort((e,t)=>e.k-t.k),{a:s.map(e=>e.o),b:c.map(e=>e.o),N:a}}function oe(e,t,n,r,i){let a=b(20260417),o=ie(e,n,a),s=r?M(e,t,r,i):null,c=s?s.dots:o.black.concat(o.indigo).map(e=>({x:e.x,y:e.y,s:e.s,cls:0,r:.04,g:.05,b:.06,blue:!1,wm:0})),l=o.bbox,u=e.W,d=e.H,f=c.filter(e=>e.blue),p=c.filter(e=>!e.blue),m=f.length>o.indigo.length*.5,h=e=>(e.x-l.x)/l.w+.08*Math.min(1.4,(e.y-l.y)/l.h),g=e=>e.x/u+.08*(e.y/d),_,v;if(m){let e=N(o.black,p,h,g,a),t=N(o.indigo,f,e=>(e.y-o.bar.y)/o.bar.h+.1*(e.x-o.bar.x)/o.bar.w,e=>e.y/d+.05*e.x/u,a);_=e.a.concat(t.a),v=e.b.concat(t.b)}else{let e=N(o.black.concat(o.indigo),c,h,g,a);_=e.a,v=e.b}let y=_.length,x={N:y,pA:o.p,pB:s?s.p:o.p,capH:o.capH,capTop:o.capTop,base:o.base,bar:o.bar,wbox:l,pbox:s?s.box:null,place:s?s.place:null,pos:new Float32Array(y*3),aB:new Float32Array(y*4),aC:new Float32Array(y*4),aS:new Float32Array(y*4),aD:new Float32Array(y*4),aH:new Float32Array(y*4),counts:{sai:o.black.length+o.indigo.length,pano:c.length}};for(let e=0;e<y;e++){let t=_[e],n=v[e],r=a(),i=a(),o=a();x.pos[e*3]=t.x,x.pos[e*3+1]=t.y,x.pos[e*3+2]=t.hidden?0:t.s,x.aB[e*4]=n.x,x.aB[e*4+1]=n.y,x.aB[e*4+2]=n.hidden?0:n.s,x.aB[e*4+3]=n.cls,x.aC[e*4]=n.r,x.aC[e*4+1]=n.g,x.aC[e*4+2]=n.b,x.aC[e*4+3]=0,x.aS[e*4]=r,x.aS[e*4+1]=i,x.aS[e*4+2]=o,x.aS[e*4+3]=t.th;let s=t.hidden?3:t.kind,c=Math.min(1.25,t.yn),u=.25+.34*Math.min(1,Math.max(0,(t.x-l.x)/l.w))+.24*r+.24*(1-Math.min(1,c))+(s===1?.18:0);x.aD[e*4]=t.d0,x.aD[e*4+1]=t.yn,x.aD[e*4+2]=u,x.aD[e*4+3]=s,x.aH[e*4]=0,x.aH[e*4+1]=0,x.aH[e*4+2]=t.pale||0,x.aH[e*4+3]=n.wm||0}return x}var P=document.documentElement,F=document.getElementById(`stage`),se=document.querySelector(`[data-hero-clip]`)||document.querySelector(`.next h2`),ce=document.querySelector(`[data-hero-cover]`),le=document.querySelector(`.hero`),I=new URLSearchParams(location.search),L=e=>I.has(e)&&I.get(e)!==``&&isFinite(+I.get(e))?+I.get(e):null,R={t:L(`t`),mx:L(`mx`),my:L(`my`),morph:L(`morph`),scroll:L(`scroll`),lit:L(`lit`)};R.lit!==null&&R.morph===null&&(R.morph=1);var z=Object.values(R).some(e=>e!==null),ue=I.has(`perf`),B=I.has(`rec`),de=e=>Math.min(1,Math.max(0,e)),fe=e=>(e=de(e),e*e*(3-2*e)),V=(I.get(`lv`)||``).split(`,`).map(Number),pe=V.length===2&&V.every(e=>isFinite(e))?V:T,H=[`std`,`wide`].includes(I.get(`art`))?I.get(`art`):null,U=L(`widefrom`)??2.3,me=()=>H||(window.innerWidth>760&&window.innerWidth/window.innerHeight>=U?`wide`:`std`),W=new Map;function he(e){return W.has(e)||W.set(e,D(`/saii-preview/assets/dots/${w[e]}`,e).catch(()=>null)),W.get(e)}var G=(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||I.has(`reduced`))&&!z&&!I.has(`rec`);z&&P.classList.add(`frozen`);var K;try{if(!document.createElement(`canvas`).getContext(`webgl2`))throw Error(`no webgl2`);K=new g({antialias:!1,alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:z||G||B||I.has(`bench`),powerPreference:`high-performance`})}catch{K=null}K||P.classList.add(`no-webgl`);var q=`
  uniform vec4 uMorph, uPrev;
  uniform float uMT, uScroll, uH;
  const float H_SPEED = 1100.0, H_LAND = 1.17, H_RD = 0.05, H_RF = 0.4;
  float rampS(float x, float w) { float t = clamp(x / w, 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
  float imgAt(vec2 P) {
    float dc = length(P - uMorph.xy) / H_SPEED;
    // into the campus: the dots here have all landed by uMorph.z + dc + H_LAND
    if (uMorph.w > 0.5) return rampS(uMT - (uMorph.z + dc + H_LAND + H_RD), H_RF);
    // back to SAI: the drawing steps aside just before the dots here start to leave
    if (uPrev.w < 0.5) return 0.0;
    float dep = uMorph.z + dc;
    float was = rampS(min(uMT, dep) - (uPrev.z + length(P - uPrev.xy) / H_SPEED + H_LAND + H_RD), H_RF);
    return was * (1.0 - rampS(uMT - dep + 0.12, 0.1));
  }
  // scrolling: the drawing hands back to the dots just before they loosen and rain off
  float scrollKeep(vec2 P) {
    if (uScroll < 0.0005) return 1.0;
    float ys = clamp(P.y / uH, 0.0, 1.0);
    return 1.0 - rampS(uScroll * 1.1 - 0.3 * (1.0 - ys) + 0.02, 0.05);
  }
`,ge=`
  attribute vec4 aB;   // campus x, y, size, class (0 ink, 2 colour accent)
  attribute vec4 aC;   // campus accent colour rgb, unused
  attribute vec4 aS;   // seeds s1 s2 s3, dither threshold
  attribute vec4 aD;   // SAI density, normalised height, entry delay, kind (0 letter, 1 loose, 2 bar, 3 hidden)
  attribute vec4 aH;   // unused, unused, SAI watermark (under the text), campus text clearance
  uniform vec2 uRes, uPitch;
  uniform float uDpr, uTime, uEntry, uAcc, uClipY, uW, uMotion, uBarT, uBarDrop, uOvs;
  uniform vec4 uPtr;
  uniform vec3 uWave, uInk, uIndigo, uPaper;
  uniform float uPaleMix, uFloor, uPtrV;
  varying vec3 vCol;
  varying float vSize, vPS, vSq, vA;
  const float SPEED = 1100.0, MDUR = 1.05, WAVE_W = 46.0, WAVE_LIFE = 2.4, PI = 3.14159265;
  ${q}
  float h1(float n) { return fract(sin(n) * 43758.5453); }
  float eio(float x) { return x < 0.5 ? 4.0 * x * x * x : 1.0 - pow(-2.0 * x + 2.0, 3.0) * 0.5; }
  float stageM(vec4 M, float from, float T, float t) { return from + (M.w - from) * eio(clamp((t - T) / MDUR, 0.0, 1.0)); }
  void hide() { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; vSize = 0.0; vA = 0.0; }
  void main() {
    vec2 A = position.xy, Bp = aB.xy;
    float sA = position.z, sB = aB.z, cls = aB.w;
    float s1 = aS.x, s2 = aS.y, s3 = aS.z, th = aS.w, d0 = aD.x, yn = aD.y, kind = aD.w;
    float t = uTime;
    bool isCol = cls > 1.5 && cls < 2.5;
    bool isBar = kind > 1.5 && kind < 2.5;

    // ---- morph: a ring sweep from the click, timed by where each dot sits in the campus drawing, so the
    // drawing fills in as one closed front (no patches) and dissolves the same way on the way back
    float Tc = uMorph.z + length(Bp - uMorph.xy) / SPEED + s1 * 0.12;
    float Tp = uPrev.z + length(Bp - uPrev.xy) / SPEED + s1 * 0.12;
    float m0 = stageM(uPrev, 1.0 - uPrev.w, Tp, min(Tc, uMT));
    float m = stageM(uMorph, m0, Tc, uMT);
    float arc = (m > 0.0 && m < 1.0) ? sin(PI * m) : 0.0;
    vec2 dir = Bp - A;
    vec2 pos = mix(A, Bp, m) + vec2(-dir.y, dir.x) * (s3 - 0.5) * 0.24 * arc + vec2((s1 - 0.5) * 36.0, -(16.0 + 46.0 * s2)) * arc;

    // ---- the drawing has taken over here: the dot steps back (it returns for the way back and the scroll)
    float img = imgAt(Bp) * scrollKeep(Bp);
    vA = 1.0 - img;
    if (vA < 0.004) { hide(); return; }

    // ---- size: dither threshold shimmer in the SAI state
    float vis = 1.0;
    if (kind < 0.5) {
      float sh = 0.065 * uMotion * sin(t * 0.55 + A.x * 0.0095 + A.y * 0.004) * sin(t * 0.31 - A.x * 0.0041 + 1.7);
      float q = clamp((d0 + sh - th + 0.035) / 0.07, 0.0, 1.0);
      vis = q * q * (3.0 - 2.0 * q);
    }
    if (kind > 2.5) vis = 0.0;

    float pale = aH.z * (1.0 - smoothstep(0.0, 0.5, m));   // SAI watermark under the text block
    // in flight the dots thin out to a fine dust, so crossing paths never clot into a dark mass
    float size = mix(sA * vis * (1.0 - 0.18 * pale), sB, smoothstep(0.15, 0.85, m)) * (1.0 - 0.5 * arc);
    vec3 cA = mix(isBar ? uIndigo : uInk, uPaper, uPaleMix * pale);
    // the colour accents are ink until the scene has assembled, then come on
    vec3 cB = isCol ? mix(uInk, aC.rgb, uAcc) : uInk;
    vCol = mix(cA, cB, smoothstep(0.2, 0.7, m));

    // ---- shock-wave ring from the click
    float wv = uMT - uWave.z;
    if (wv >= 0.0 && wv < WAVE_LIFE) {
      vec2 dd = pos - uWave.xy; float d = length(dd) + 0.001;
      float q = (d - wv * SPEED) / WAVE_W, g = exp(-q * q) * (1.0 - wv / WAVE_LIFE);
      pos += dd / d * 22.0 * g; size *= 1.0 + 0.6 * g;
    }

    // ---- entry: dots pour in from above, the bar drops in last
    if (uEntry > 0.5 && m < 0.5) {
      if (isBar) {
        float bp = (t - uBarT) / 0.45, bs = (t - uBarT - 0.45) / 0.6;
        if (bp < 1.0) { float p = clamp(bp, 0.0, 1.0); pos.y -= uBarDrop * (1.0 - p * p); }
        else if (bs < 1.0) pos.y += uOvs * sin(PI * bs) * (1.0 - bs) * 1.6;
      } else {
        float du = 0.55 + 0.3 * s2, p = (t - aD.z) / du;
        if (p < 1.0) { float pp = clamp(p, 0.0, 1.0); pos.y -= (A.y + 30.0 + s3 * uH * 0.3) * (1.0 - pp * pp); }
        else { float q = (t - aD.z - du) / 0.3; if (q < 1.0) pos.y -= (1.5 + 3.5 * s1) * sin(PI * q) * (1.0 - q); }
      }
      size *= smoothstep(48.0, 86.0, pos.y);
    }

    // ---- idle: a few dots drop off the dissolving lower edge of the letters; the field breathes a little
    if (kind < 0.5 && yn > 0.7 && d0 > th && h1(s1 * 913.0 + s2 * 77.0) < 0.006 && m < 0.01 && t > 3.0 && uMotion > 0.5) {
      float P = 6.0 + 11.0 * s2, tau = mod(t - 3.0 + s3 * P, P);
      if (tau < 1.15) { pos.y += 360.0 * tau * tau; size *= 1.0 - smoothstep(0.6, 1.15, tau); }
      else if (tau < 1.6) size *= smoothstep(1.15, 1.6, tau);
      size *= 1.0 - smoothstep(uFloor - 26.0, uFloor, pos.y);
    }
    if (!isBar) pos += uMotion * (1.0 - m) * 0.45 * vec2(sin(t * 0.8 + s1 * 40.0), cos(t * 0.7 + s2 * 40.0));

    // ---- cursor: on the wordmark a small soft push; on the campus dots a faint ripple
    if (uPtr.z > 0.001) {
      vec2 dd = pos - uPtr.xy; float d = length(dd) + 0.001, R = uPtr.w;
      if (d < R) {
        float f = 1.0 - d / R;
        float g = f * f * (3.0 - 2.0 * f) * uPtr.z;
        float wA = 1.0 - smoothstep(0.25, 0.65, m);
        float pitch = mix(uPitch.x, uPitch.y, m);
        pos += dd / d * min(0.55 * R * f * f, 2.2 * pitch) * uPtr.z * wA;
        pos += dd / d * sin(d * 0.2 - uTime * 7.5) * pitch * (0.18 + 0.32 * uPtrV) * g * (1.0 - wA);
      }
    }

    // ---- scroll: the field loosens and rains off the page into the next section
    if (uScroll > 0.0005) {
      float ys = clamp(pos.y / uH, 0.0, 1.0);
      float lc2 = clamp((uScroll * 1.1 - (0.3 * (1.0 - ys) + 0.25 * s1)) / 0.45, 0.0, 1.0);
      pos.y += lc2 * lc2 * (uH * 1.15 + s2 * uH * 0.5); pos.x += (s3 - 0.5) * 40.0 * lc2;
      if (pos.y > uClipY - 110.0) size *= clamp((uClipY - pos.y) / 110.0, 0.0, 1.0);
    }

    float S = size * uDpr;
    if (S < 0.15) { hide(); return; }
    vec2 dp = pos * uDpr;
    gl_Position = vec4(dp.x / uRes.x * 2.0 - 1.0, 1.0 - dp.y / uRes.y * 2.0, 0.0, 1.0);
    vPS = S + 1.0;
    gl_PointSize = vPS;
    vSize = S;
    vSq = isBar ? 1.0 - smoothstep(0.0, 0.3, m) : 0.0;
  }`,_e=`
  varying vec3 vCol;
  varying float vSize, vPS, vSq, vA;
  void main() {
    vec2 q = (gl_PointCoord - 0.5) * vPS;
    float d = mix(length(q), max(abs(q.x), abs(q.y)), vSq);
    float a = clamp(vSize * 0.5 - d + 0.5, 0.0, 1.0);
    if (vSize < 1.0) a *= vSize;
    a *= vA;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vCol, a);
  }`,ve=`void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,ye=`
  uniform sampler2D tArt, tMask;
  uniform vec2 uRes, uArtPx, uMaskPx;
  uniform vec4 uBox, uLv, uPtr;
  uniform float uDpr, uAcc, uClipY, uPaperL, uShift, uLensP, uPtrV, uTime;
  uniform vec3 uInk, uIndigo, uLime;
  ${q}
  const vec3 LUMA = vec3(0.299, 0.587, 0.114);
  vec3 sampleCR(vec2 uv) {
    vec2 sp = uv * uArtPx;
    vec2 t1 = floor(sp - 0.5) + 0.5;
    vec2 f = sp - t1;
    vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
    vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
    vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));
    vec2 w3 = f * f * (-0.5 + 0.5 * f);
    vec2 w12 = w1 + w2;
    vec2 p0 = (t1 - 1.0) / uArtPx, p3 = (t1 + 2.0) / uArtPx, p12 = (t1 + w2 / w12) / uArtPx;
    vec3 r = textureLod(tArt, vec2(p0.x, p0.y), 0.0).rgb * w0.x * w0.y
           + textureLod(tArt, vec2(p12.x, p0.y), 0.0).rgb * w12.x * w0.y
           + textureLod(tArt, vec2(p3.x, p0.y), 0.0).rgb * w3.x * w0.y
           + textureLod(tArt, vec2(p0.x, p12.y), 0.0).rgb * w0.x * w12.y
           + textureLod(tArt, vec2(p12.x, p12.y), 0.0).rgb * w12.x * w12.y
           + textureLod(tArt, vec2(p3.x, p12.y), 0.0).rgb * w3.x * w12.y
           + textureLod(tArt, vec2(p0.x, p3.y), 0.0).rgb * w0.x * w3.y
           + textureLod(tArt, vec2(p12.x, p3.y), 0.0).rgb * w12.x * w3.y
           + textureLod(tArt, vec2(p3.x, p3.y), 0.0).rgb * w3.x * w3.y;
    return clamp(r, 0.0, 1.0);
  }
  float accentOf(vec3 c) {
    float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b));
    return smoothstep(0.17, 0.3, mx - mn) * smoothstep(0.55, 0.78, mx);
  }
  #ifdef BAKE
  // once per layout: ink coverage, accent coverage and accent hue for every device pixel
  void main() {
    vec2 P = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
    vec3 c = sampleCR((P - uBox.xy) / uBox.zw);
    float acc = accentOf(c);
    float ink = smoothstep(uLv.x, uLv.y, 1.0 - dot(c, LUMA) / uPaperL) * (1.0 - acc);
    gl_FragColor = vec4(ink, acc, step(c.b, c.r), 1.0);
  }
  #else
  uniform sampler2D tInk;
  void main() {
    vec2 P = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
    float amt = imgAt(P) * scrollKeep(P);
    if (P.y > uClipY - 110.0) amt *= clamp((uClipY - P.y) / 110.0, 0.0, 1.0);
    if (amt < 0.002) discard;
    // keep the drawing off the letters: a paper halo around each glyph (the headline block moves with the
    // page, the header does not)
    float hero = texture(tMask, vec2(P.x, P.y + uShift) / uMaskPx).r * step(P.y + uShift, uMaskPx.y);
    float head = texture(tMask, P / uMaskPx).g;
    amt *= 1.0 - max(hero, head);
    if (amt < 0.002) discard;

    // cursor: inside the lens the drawing breaks back into its halftone dots, cell by cell (a dithered,
    // hard-edged boundary: every pixel is either the drawing or a crisp dot); the dots swell a little while
    // the pointer moves
    vec4 k = texelFetch(tInk, ivec2(gl_FragCoord.xy), 0);
    float ink = k.r, acc = k.g, lime = k.b;
    if (uPtr.z > 0.001 && length(P - uPtr.xy) < uPtr.w + uLensP) {
      float hp = uLensP;
      vec2 cid = floor(P / hp);
      vec2 cell = (cid + 0.5) * hp;
      float f = clamp(1.0 - length(cell - uPtr.xy) / uPtr.w, 0.0, 1.0);
      float g = f * f * (3.0 - 2.0 * f) * uPtr.z;
      float hsh = fract(sin(dot(cid, vec2(12.9898, 78.233))) * 43758.5453);
      if (g > 0.12 + 0.6 * hsh) {
        float lod = log2(max(1.0, hp * uArtPx.x / uBox.z));
        vec3 cc = textureLod(tArt, (cell - uBox.xy) / uBox.zw, lod).rgb;
        float ca = accentOf(cc);
        float cv = clamp((1.0 - dot(cc, LUMA) / uPaperL - 0.04) / 0.62, 0.0, 1.0);
        float rr = hp * 0.565 * sqrt(max(cv, ca)) * (1.0 + 0.28 * cv * cv) * (1.0 + 0.22 * uPtrV * g);
        float aa = 0.6 / uDpr;
        float ht = 1.0 - smoothstep(rr - aa, rr + aa, length(P - cell));
        acc = ht * step(0.5, ca);
        ink = ht * (1.0 - step(0.5, ca));
        lime = step(cc.b, cc.r);
      }
    }
    vec3 accCol = mix(uIndigo, uLime, lime);
    vec3 accShown = mix(uInk, accCol, uAcc);
    float a = clamp(ink + acc, 0.0, 1.0);
    if (a < 0.003) discard;
    vec3 col = (uInk * ink + accShown * acc) / max(ink + acc, 1e-4);
    gl_FragColor = vec4(col, a * amt);
  }
  #endif`;function J(){let g=Math.min(window.devicePixelRatio||1,2);K.setPixelRatio(g),K.setClearColor(0,0),K.setSize(window.innerWidth,window.innerHeight),F.appendChild(K.domElement);let b=new p,x=new _(0,1,1,0,-1,1),S=.05,ee=.4,te=[244/255,244/255,246/255],C=new u(new Uint8Array([255,255,255,255]),1,1);C.needsUpdate=!0;let w={uRes:{value:new r(1,1)},uDpr:{value:g},uPitch:{value:new r(4,3)},uTime:{value:0},uMT:{value:0},uEntry:{value:+!G},uAcc:{value:0},uScroll:{value:0},uClipY:{value:1e9},uH:{value:800},uW:{value:1200},uMotion:{value:+!G},uBarT:{value:1.55},uBarDrop:{value:600},uOvs:{value:10},uMorph:{value:new y(0,0,-99,0)},uPrev:{value:new y(0,0,-99,0)},uPtr:{value:new y(-1e4,-1e4,0,60)},uWave:{value:new s(0,0,-99)},uInk:{value:new s(11/255,12/255,16/255)},uIndigo:{value:new s(61/255,59/255,243/255)},uLime:{value:new s(200/255,242/255,90/255)},uPaper:{value:new s(...te)},uPaleMix:{value:L(`pale`)??.8},uFloor:{value:1e9},uPtrV:{value:0},tArt:{value:C},uArtPx:{value:new r(1,1)},uBox:{value:new y(0,0,1,1)},uLv:{value:new y(pe[0],pe[1],0,0)},uPaperL:{value:.97},uShift:{value:0},uLensP:{value:4.5},tMask:{value:C},uMaskPx:{value:new r(1,1)}},T=new i({uniforms:w,vertexShader:ge,fragmentShader:_e,depthTest:!1,depthWrite:!1,transparent:!0,blending:1}),E=new i({uniforms:w,vertexShader:ve,fragmentShader:ye,depthTest:!1,depthWrite:!1,transparent:!0,blending:1});T.toneMapped=E.toneMapped=!1;let ne=new i({uniforms:w,vertexShader:ve,fragmentShader:ye,defines:{BAKE:1},depthTest:!1,depthWrite:!1,blending:0});ne.toneMapped=!1;let D=new p,k=new v(new n(2,2),ne);k.frustumCulled=!1,D.add(k);let A=null;w.tInk={value:C};function ie(){let n=w.uRes.value;A&&A.width===n.x&&A.height===n.y||(A&&A.dispose(),A=new e(n.x,n.y,{minFilter:t,magFilter:t,generateMipmaps:!1,depthBuffer:!1}),A.texture.colorSpace=``),K.setRenderTarget(A),K.render(D,x),K.setRenderTarget(null),w.tInk.value=A.texture}let j=new f,M=new o(j,T),N=new v(new n(2,2),E);M.frustumCulled=N.frustumCulled=!1,N.renderOrder=0,M.renderOrder=1,N.visible=!1,b.add(N,M);let V=null,H=null,U={t0:performance.now(),t:0,last:0,entryDone:!!G,cur:[0,0,-99,0],prev:[0,0,-99,0],curEnd:-99,prevEnd:-99,wave:[0,0,-99],litStart:1e9,offAt:-99,offFrom:0,ptr:{x:-1e4,y:-1e4,tx:-1e4,ty:-1e4,amt:0,active:!1,v:0},scroll:0,scrollS:0,interacted:!1,autoDone:!1,drawKey:``,skipped:0,drawn:0},W=null,q=`system-ui, sans-serif`,J=null,be=new Map;function xe(e){if(!be.has(e.key)){let t=new a(e.img);t.flipY=!1,t.colorSpace=``,t.magFilter=d,t.minFilter=c,t.generateMipmaps=!0,t.wrapS=t.wrapT=m,t.needsUpdate=!0,be.set(e.key,t)}return be.get(e.key)}function Y(){let e=me();W&&W.key!==e&&he(e).then(e=>{e&&me()===e.key&&W!==e&&(W=e,Y(),(z||G)&&$())}),H=O();let t=W?ae(H,W):null,n=re(H,!!t&&t.oy+t.M.low*t.dh-H.textBox.y0>.05*H.H,!W||W.key!==`wide`&&!t.tight);V=oe(H,g,q,W,n),J&&J.dispose(),J=new l(n.canvas),J.flipY=!1,J.colorSpace=``,J.generateMipmaps=!1,J.minFilter=J.magFilter=d,w.tMask.value=J,w.uMaskPx.value.set(n.W,n.H);let i=V.place;F.dataset.layout=JSON.stringify({W:H.W,H:H.H,N:V.N,...V.counts,pA:+V.pA.toFixed(2),pB:+V.pB.toFixed(2),capH:Math.round(V.capH),art:W?W.key:null,family:q,box:i?[i.ox,i.oy,i.dw,i.dh].map(Math.round):null,text:[H.textBox.x0,H.textBox.y0,H.textBox.x1,H.textBox.y1].map(Math.round),nav:Math.round(H.navBottom)});let a=j;j=new f;let o={position:new h(V.pos,3),aB:new h(V.aB,4),aC:new h(V.aC,4),aS:new h(V.aS,4),aD:new h(V.aD,4),aH:new h(V.aH,4)};for(let[e,t]of Object.entries(o))j.setAttribute(e,t);j.setDrawRange(0,V.N),M.geometry=j,a.dispose(),K.setSize(H.W,H.H);let s=K.getDrawingBufferSize(new r),c=w;if(c.uRes.value.copy(s),c.uDpr.value=s.x/H.W,c.uPitch.value.set(V.pA,V.pB),c.uH.value=H.H,c.uW.value=H.W,c.uBarDrop.value=V.bar.y+V.bar.h+60,c.uOvs.value=V.capH*.03,c.uLensP.value=Math.max(5,V.pB*2),i&&W){c.tArt.value=xe(W),c.uArtPx.value.set(W.w,W.h),c.uBox.value.set(i.ox,i.oy,i.dw,i.dh),c.uPaperL.value=W.paperL;let[e,t,n]=i.M.grid,r=e*i.sc,a=e=>(e%r+r)%r;F.style.backgroundSize=`${r.toFixed(3)}px ${r.toFixed(3)}px`,F.style.backgroundPosition=`${(a(i.ox+t*i.sc)-.5).toFixed(2)}px ${(a(i.oy+n*i.sc)-.5).toFixed(2)}px`,ie()}U.drawKey=``}let Se=(e,t)=>Math.max(Math.hypot(e,t),Math.hypot(H.W-e,t),Math.hypot(e,H.H-t),Math.hypot(H.W-e,H.H-t))/1100+.12+1.05,Ce=()=>[V.wbox.x+V.wbox.w/2,V.wbox.y+V.wbox.h*.45],we=e=>U.cur[3]>.5?fe((e-U.litStart)/1):U.offFrom*(1-de((e-U.offAt)/.4));function Te(e,t,n){if(n<U.prevEnd&&n<U.curEnd)return!1;let r=U.cur[3]>.5?0:1;return r||(U.offFrom=we(n),U.offAt=n),U.prev=U.cur,U.prevEnd=U.curEnd,U.cur=[e,t,n,r],U.curEnd=n+Se(e,t),U.wave=[e,t,n],r===1&&(U.litStart=U.curEnd+.25),P.classList.toggle(`scene`,!!r),!0}let Ee=e=>e&&e.closest&&e.closest(`a, button, .top, [data-hero-ignore]`),De=e=>e&&e.closest&&e.closest(`[data-hero-ignore]`),Oe=()=>B||z&&R.mx!==null,ke=null;window.addEventListener(`pointermove`,e=>{Oe()||(De(e.target)?U.ptr.active=!1:(e.pointerType!==`touch`||ke)&&(U.ptr.tx=e.clientX,U.ptr.ty=e.clientY,U.ptr.active=!0))},{passive:!0}),window.addEventListener(`pointerdown`,e=>{ke={x:e.clientX,y:e.clientY},e.pointerType===`touch`&&!Oe()&&!De(e.target)&&(U.ptr.tx=e.clientX,U.ptr.ty=e.clientY,U.ptr.active=!0)},{passive:!0});let Ae=e=>{e.pointerType===`touch`&&!Oe()&&(U.ptr.active=!1),ke=null};window.addEventListener(`pointerup`,Ae,{passive:!0}),window.addEventListener(`pointercancel`,Ae,{passive:!0});let je=()=>{Oe()||(U.ptr.active=!1)};document.addEventListener(`pointerleave`,je),P.addEventListener(`mouseleave`,je),window.addEventListener(`blur`,je),window.addEventListener(`click`,e=>{if(!(!V||Ee(e.target)||z||B)){if(U.interacted=!0,G){let t=U.cur[3]>.5?0:1;U.cur=[e.clientX,e.clientY,-99,t],U.prev=[0,0,-99,1-t],U.curEnd=U.prevEnd=-99,U.litStart=-99,U.offAt=-99,U.offFrom=0,P.classList.toggle(`scene`,!!t),$()}else Te(e.clientX,e.clientY,U.t)}}),window.addEventListener(`scroll`,()=>{B||(R.scroll===null&&(U.scroll=window.scrollY/window.innerHeight),G&&!We&&$())},{passive:!0});let Me=0,Ne=window.innerWidth,Pe=window.innerHeight;window.addEventListener(`resize`,()=>{clearTimeout(Me);let e=()=>{let e=window.innerWidth,t=window.innerHeight;(e!==Ne||t!==Pe)&&(Ne=e,Pe=t,U.entryDone=!0,Y(),(G||z)&&$())};z?e():Me=setTimeout(e,140)});function X(e,t,n,r){let i=w;i.uTime.value=e,i.uMT.value=t,i.uMorph.value.fromArray(U.cur),i.uPrev.value.fromArray(U.prev),i.uWave.value.fromArray(U.wave),i.uEntry.value=+(!U.entryDone&&e<3.4);let a=U.ptr;if(n<=0)a.x=a.tx,a.y=a.ty,a.amt=+!!a.active;else{a.amt<.02&&a.active&&(a.x=a.tx,a.y=a.ty);let e=1-Math.exp(-n*16),t=a.x,r=a.y;a.x+=(a.tx-a.x)*e,a.y+=(a.ty-a.y)*e;let i=a.amt>.02?Math.min(1,Math.hypot(a.x-t,a.y-r)/n/700):0;a.v+=(i-a.v)*(1-Math.exp(-n*6)),a.amt+=(+!!a.active-a.amt)*(1-Math.exp(-n*7)),!a.active&&a.amt<.002&&(a.amt=0),a.v<.004&&(a.v=0)}let o=U.cur[3]>.5&&N.visible?Math.max(90,Math.min(160,H.W*.075)):Math.max(46,Math.min(92,H.W*.052));i.uPtr.value.set(a.x,a.y,G?0:a.amt,o),i.uPtrV.value=n<=0?L(`pv`)??0:a.v;let s=G?0:U.scrollS;i.uScroll.value=s,i.uClipY.value=s>5e-4&&se?se.getBoundingClientRect().top-36:1e9,i.uShift.value=R.scroll===null?window.scrollY:R.scroll*window.innerHeight,i.uAcc.value=r;let c=U.cur[3]>.5;N.visible=!!(W&&V&&V.place)&&(c?t>U.cur[2]+1.17+S:U.prev[3]>.5&&t<U.curEnd);let l=N.visible&&c&&t>=U.curEnd+S+ee+.02&&t>=U.prevEnd&&s<5e-4&&t-U.wave[2]>2.4;M.visible=!l}let Z=0,Fe=0,Ie=0,Q=null,Le=0,Re=0;(ue||I.has(`bench`))&&(Q=document.createElement(`div`),Q.className=`perf`,Q.style.cssText=`position:fixed;left:50%;top:70px;z-index:9;font:12px Geist Mono,monospace;background:#fff;color:#000;padding:2px 6px`,document.body.appendChild(Q));function ze(){let e=R.t===null?6:R.t,t=e,n=0;if(U.prev=[0,0,-99,0],U.cur=[0,0,-99,0],U.wave=[0,0,-99],R.morph!==null){let[e,r]=Ce(),i=Se(e,r);U.cur=[e,r,0,1],U.curEnd=i,U.prevEnd=-99,U.wave=R.morph>=1?[0,0,-99]:[e,r,0],t=R.morph>=1?i+10:R.morph*(i+S+ee),R.lit!==null&&(n=de(R.lit)),P.classList.toggle(`scene`,R.morph>=.5)}return{t:e,mt:t,acc:n}}function Be(){if((R.mx!==null||R.my!==null)&&(U.ptr.tx=(R.mx??.5)*H.W,U.ptr.ty=(R.my??.5)*H.H,U.ptr.active=!0),R.scroll!==null){U.scroll=U.scrollS=R.scroll;let e=document.querySelector(`.ui`);e.dataset.shift=R.scroll*window.innerHeight,e.style.transform=`translateY(${-R.scroll*window.innerHeight}px)`}}function Ve(){K.render(b,x),U.drawn++}function $(){if(z){Be();let{t:e,mt:t,acc:n}=ze();U.t=e,U.entryDone=e>=3.4,X(e,t,0,n)}else G&&(U.t=99,X(99,99,0,+(U.cur[3]>.5)));Ve()}function He(e){if(!Ge()){Z=0;return}Z=requestAnimationFrame(He);let t=(e-U.t0)/1e3,n=Math.min(1/30,Math.max(0,t-U.last)),r=t-U.last;if(U.last=t,U.t=t,U.scrollS+=(U.scroll-U.scrollS)*(1-Math.exp(-n*9)),Math.abs(U.scroll-U.scrollS)<2e-4&&(U.scrollS=U.scroll),!U.interacted&&!U.autoDone&&t>6&&U.cur[3]<.5&&U.scrollS<.02&&!I.has(`noauto`)){U.autoDone=!0;let[e,n]=Ce();Te(e,n,t)}let i=performance.now();if(X(t,t,n,we(t)),M.visible)U.drawKey=``;else{let e=w,t=U.ptr,n=t.amt>0?[Math.round(t.x*2),Math.round(t.y*2),Math.round(t.amt*500),Math.round(t.v*200)]:[0];n.push(Math.round(e.uAcc.value*500),e.uRes.value.x,e.uRes.value.y,e.uBox.value.x,e.uBox.value.y,e.tArt.value.id);let r=n.join(`,`);if(r===U.drawKey){U.skipped++;return}U.drawKey=r}Ve(),ue&&(Fe+=performance.now()-i,Le+=r,Ie++,Re=Math.max(Re,r),Ie>=60&&(Q.textContent=`${V.N} dots / cpu ${(Fe/Ie).toFixed(2)} ms / ${(Ie/Le).toFixed(0)} fps / worst ${(Re*1e3).toFixed(0)} ms / dots ${+!!M.visible} drawing ${+!!N.visible} skipped ${U.skipped}`,Fe=Le=Re=0,Ie=0))}let Ue=!1,We=!1,Ge=()=>Ue&&!document.hidden&&!We,Ke=()=>{!Z&&Ge()&&(U.last=(performance.now()-U.t0)/1e3,U.drawKey=``,Z=requestAnimationFrame(He))},qe=()=>{Z&&cancelAnimationFrame(Z),Z=0};document.addEventListener(`visibilitychange`,()=>{z||G||(document.hidden?qe():Ke())}),ce&&le&&new IntersectionObserver(([e])=>{We=!e.isIntersecting,F.style.visibility=We?`hidden`:``,We?(qe(),U.scrollS=Math.max(U.scrollS,U.scroll)):Ke()},{rootMargin:`-1px 0px`}).observe(le);function Je(){let e=K.getContext(),t=new Uint8Array(4),n=(n,r,i)=>{U.cur=[H.W/2,H.H/2,-60,r],U.prev=[0,0,-99,1-r],U.curEnd=-50,U.prevEnd=-99,U.wave=[0,0,-99],U.ptr.tx=H.W*.45,U.ptr.ty=H.H*.4,U.ptr.active=i,U.ptr.v=.5;for(let e=0;e<10;e++)X(5,50,0,r),Ve();e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,t);let a=performance.now();for(let n=0;n<60;n++)U.ptr.tx+=4,X(5+n/60,50+n/60,1/60,r),U.ptr.v=.5,Ve(),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,t);return`${n} ${((performance.now()-a)/60).toFixed(2)} ms (dots ${M.visible?`on`:`off`})`},r=`${V.N} dots: ${n(`SAI`,0,!0)}, ${n(`campus + cursor`,1,!0)}, ${n(`campus still`,1,!1)} [still frames are skipped in the loop]`;U.cur=[0,0,-99,0],U.prev=[0,0,-99,0],U.ptr.active=!1,F.dataset.bench=r,Q&&(Q.textContent=r),console.info(`[dots bench]`,r)}function Ye(){let e=K.getContext(),t=document.querySelector(`.hero p`),n=document.createRange();n.selectNodeContents(t);let r=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,i=(e,t,n)=>.2126*r(e)+.7152*r(t)+.0722*r(n),a=getComputedStyle(t).color.match(/[\d.]+/g).map(Number),o=w.uDpr.value,s=[];for(let t of n.getClientRects()){let n=Math.round(t.left*o),r=Math.round(t.width*o),c=Math.round(t.height*o),l=Math.round(w.uRes.value.y-t.bottom*o),u=new Uint8Array(r*c*4);e.readPixels(n,l,r,c,e.RGBA,e.UNSIGNED_BYTE,u);for(let e=0;e<u.length;e+=4){let t=u[e+3]/255,n=i(...[0,1,2].map(n=>u[e+n]/255+(1-t)*te[n])),r=i(a[0]/255,a[1]/255,a[2]/255);s.push((Math.max(n,r)+.05)/(Math.min(n,r)+.05))}}s.sort((e,t)=>e-t);let c=e=>s[Math.min(s.length-1,Math.floor(e*s.length))];return{min:+c(0).toFixed(2),p02:+c(.02).toFixed(2),median:+c(.5).toFixed(2)}}function Xe(){let e=document.querySelector(`.ui`),t=document.createElement(`style`);t.textContent=`.rec-cursor,.rec-ring{position:fixed;left:0;top:0;z-index:50;pointer-events:none;opacity:0}.rec-cursor{width:30px;height:30px;transform-origin:4px 3px;filter:drop-shadow(0 2px 2.5px rgba(11,12,16,.38)) drop-shadow(0 0 1px rgba(11,12,16,.25))}.rec-ring{width:48px;height:48px;border-radius:50%;border:2px solid #3D3BF3;box-shadow:0 0 0 1.5px rgba(255,255,255,.8),inset 0 0 0 1.5px rgba(255,255,255,.8)}`,document.head.appendChild(t);let n=document.createElement(`div`);n.className=`rec-ring`;let r=document.createElement(`div`);r.className=`rec-cursor`,r.innerHTML=`<svg width="30" height="30" viewBox="0 0 30 30"><path d="M4 3 L4 23.5 L9.2 18.6 L13 26.6 L16.9 24.9 L13.2 17 L20.6 17 Z" fill="#fff" stroke="#0B0C10" stroke-width="1.7" stroke-linejoin="round"/></svg>`,document.body.append(n,r);let i=null,a=-99,o=0,s=0,c=()=>new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e)));return{async prepare(){await Promise.all([`700 200px "Geist"`,`700 60px "Geist"`,`500 17px "Geist"`].map(e=>document.fonts.load(e))),await document.fonts.ready;let e=await he(me());return e&&(W=e),document.fonts.check(`700 100px "Geist"`)&&(q=Qe),Y(),U.entryDone=!1,U.cur=[0,0,-99,0],U.prev=[0,0,-99,0],U.litStart=1e9,await c(),{layout:F.dataset.layout,geist:document.fonts.check(`700 60px "Geist"`)}},frame(t){let l=t.t,u=i===null?0:1/30;i=l,U.t=l,U.last=l,U.ptr.tx=t.x,U.ptr.ty=t.y,U.ptr.active=!!t.active,t.click&&(U.interacted=!0,Te(t.x,t.y,l),a=l,o=t.x,s=t.y);let d=t.scroll||0;U.scroll=d,U.scrollS+=(d-U.scrollS)*(u?1-Math.exp(-u*9):1),e.style.transform=d?`translateY(${(-d*H.H).toFixed(2)}px)`:``,X(l,l,u,we(l)),w.uShift.value=d*H.H,Ve();let f=l-a,p=f>=0&&f<.28?1-.14*Math.sin(Math.PI*f/.28):1;r.style.opacity=t.cursor??0,r.style.transform=`translate(${(t.x-4).toFixed(2)}px, ${(t.y-3).toFixed(2)}px) scale(${p.toFixed(3)})`;let m=f/.7;if(m>=0&&m<1){let e=1-(1-m)**3;n.style.opacity=((1-m)*.95).toFixed(3),n.style.transform=`translate(${(o-24).toFixed(2)}px, ${(s-24).toFixed(2)}px) scale(${(.35+1.5*e).toFixed(3)})`}else n.style.opacity=0;return c()}}}let Ze=e=>new Promise(t=>setTimeout(t,e)),Qe=`"Geist", system-ui, sans-serif`,$e=Promise.race([document.fonts.load(`700 200px "Geist"`).then(e=>e&&e.length?Qe:null).catch(()=>null),Ze(2600).then(()=>null)]),et=he(me()),tt=Promise.race([et,Ze(z||B?15e3:3e3).then(()=>null)]),nt=Promise.race([Promise.all([document.fonts.load(`700 60px "Geist"`),document.fonts.load(`500 20px "Geist"`)]).then(()=>document.fonts.ready).catch(()=>null),Ze(1500)]),rt=()=>{if(!V)return;let e=!1;q!==Qe&&document.fonts.check(`700 100px "Geist"`)&&(q=Qe,e=!0),O().sig!==H.sig&&(e=!0),e&&(Y(),(z||G)&&$())};document.fonts.addEventListener?.(`loadingdone`,rt),Promise.all([$e,tt,nt]).then(([e,t])=>{if(q=e||`"Arial Black", "Helvetica Neue", Arial, system-ui, sans-serif`,W=t,t||et.then(e=>{e&&!W&&(W=e,Y(),(z||G)&&$())}),Y(),window.__dots={uniforms:w,S:U,points:M,artMesh:N,contrast:Ye,renderOnce:$,get F(){return V},get L(){return H},get art(){return W}},B)window.__dotsRec=Xe();else if(z||G){$();let e=()=>{rt(),$()};setTimeout(e,120),setTimeout(e,600),setTimeout(e,1500)}else I.has(`bench`)&&et.then(()=>setTimeout(()=>{W&&Je()},400)),U.t0=performance.now(),U.last=0,Ue=!0,Ge()&&(Z=requestAnimationFrame(He)),L(`autoclick`)!==null&&setTimeout(()=>{U.interacted=!0;let[e,t]=Ce();Te(e,t,U.t)},L(`autoclick`)*1e3)})}K&&J();