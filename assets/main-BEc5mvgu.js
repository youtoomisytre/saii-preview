import{B as e,C as t,D as n,L as r,M as i,N as a,O as o,R as s,_ as c,a as l,c as u,g as d,i as f,j as p,o as m,r as h,t as g,w as _,x as v,z as y}from"./three.module-Cmqr3Ik7.js";function b(e){return function(){e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function x(e,t){let n=0;for(let r=0;r<3;r++){let i=e>>r&1,a=t>>r&1;n|=((i^a)<<1|a)<<2*(2-r)}return(n+.5)/64}var S=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},ee=.5;function te(e){return 1.12-.88*Math.max(0,e)**1.9}var C={std:{feet:.8,roof:.119,low:.735,cx:.5,grid:[44.8,20.8,37]},wide:{feet:.86,roof:.19,low:.76,cx:0,grid:[45.4,22,24]}},w={wide:`s3w-day.jpg`,std:`s3-day.jpg`},ne=[.14,.5];function re(e,t,n,r){let i=Math.min(1,Math.max(0,1-(.299*e+.587*t+.114*n)/r));return S(ne[0],ne[1],i)}function ie(e,t,n){let r=Math.max(e,t,n);return S(.17,.3,r-Math.min(e,t,n))*S(.55,.78,r)}async function ae(e,t){let n=new Image;n.decoding=`async`,n.src=e,await n.decode();let r=n.naturalWidth,i=n.naturalHeight,a=document.createElement(`canvas`);a.width=r,a.height=i;let o=a.getContext(`2d`,{willReadFrequently:!0});o.drawImage(n,0,0);let s=o.getImageData(0,0,r,i).data,c=[],l=[],u=[],d=Math.round(i*.05);for(let e=0;e<d;e+=2)for(let t=0;t<r;t+=3){let n=(e*r+t)*4;s[n]+s[n+1]+s[n+2]>600&&(c.push(s[n]),l.push(s[n+1]),u.push(s[n+2]))}let f=e=>(e.sort((e,t)=>e-t),e.length?e[e.length>>1]:242),p=[f(c),f(l),f(u)].map(e=>e/255),m=.299*p[0]+.587*p[1]+.114*p[2],h=new Float32Array(r*i),g=new Uint8Array(r*i);for(let e=0,t=0;e<r*i;e++,t+=4){let n=s[t]/255,r=s[t+1]/255,i=s[t+2]/255,a=ie(n,r,i);a>.5?g[e]=i>n?1:2:h[e]=re(n,r,i,m)*(1-a)}return{key:t,w:r,h:i,img:n,paper:p,paperL:m,ink:h,acc:g}}function T(){let e=window.innerWidth,t=window.innerHeight,n=e<760,r=document.querySelector(`.ui`),i=parseFloat(r.dataset.shift)||0,a=document.querySelector(`.hero h1`).getBoundingClientRect().top+window.scrollY+i,o=document.querySelector(`.top .logo`),s=o?o.getBoundingClientRect().left:24,c=0,l=[],u=(e,t,n,r,i=0)=>{t.width>0&&t.height>0&&e.push({x0:t.left-n,y0:t.top+i-r,x1:t.right+n,y1:t.bottom+i+r})};for(let e of document.querySelectorAll(`.top .logo, .top .nav a`)){let t=e.getBoundingClientRect();t.height>0&&(c=Math.max(c,t.bottom),u(l,t,2,0))}let d=[],f=[],p=[],m=window.scrollY+i;for(let[e,t]of[[`.hero h1`,d],[`.hero p`,f]]){let n=document.createRange();n.selectNodeContents(document.querySelector(e));for(let e of n.getClientRects())u(t,e,4,-2,m)}for(let e of document.querySelectorAll(`.hero .cta .pill`))u(p,e.getBoundingClientRect(),2,2,m);let h=f.concat(p),g=d.concat(h),_=g.length?g.reduce((e,t)=>({x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}),{x0:1e9,y0:1e9,x1:-1e9,y1:-1e9}):{x0:0,y0:t,x1:0,y1:t},v=[e,t,...[...d,...h,...l].map(e=>`${Math.round(e.x0)},${Math.round(e.y0)},${Math.round(e.x1)},${Math.round(e.y1)}`)].join(`|`);return{W:e,H:t,narrow:n,pad:s,x0:s,x1:e-s,navBottom:c,termBottom:c,cornerTop:t,h1Top:a,head:d,text:h,textP:f,textCta:p,nav:l,textBox:_,labels:[],trLabel:null,sy:m,sig:v}}function E(e,t,n){let r=1e9;for(let i of e){let e=Math.max(i.x0-t,0,t-i.x1),a=Math.max(i.y0-n,0,n-i.y1),o;o=e===0&&a===0?-Math.min(t-i.x0,i.x1-t,n-i.y0,i.y1-n):Math.hypot(e,a),o<r&&(r=o)}return r}function D(e,t,n,r,i,a=t){return(o,s)=>{let c=a+(1-a)*S(-2,n,E(e.head,o,s)),l=t+(1-t)*S(-2,n*.6,E(e.text,o,s)),u=e.labels.length?r+(1-r)*S(-2,i,E(e.labels,o,s)):1;return Math.min(c,l,u)}}function oe(e,t=!1,n=!0){let r=Math.ceil(e.W),i=Math.ceil(e.H),a=document.createElement(`canvas`);a.width=r,a.height=i;let o=a.getContext(`2d`,{willReadFrequently:!0});o.globalCompositeOperation=`lighten`,o.lineJoin=`round`;let s=e.sy,c=.74,l=(e,t)=>e===`r`?`rgb(${Math.round(255*t)},0,0)`:`rgb(0,${Math.round(255*t)},0)`,u=(e,r,i)=>{if(!e)return;let a=getComputedStyle(e),s=parseFloat(a.fontSize);o.font=`${a.fontWeight} ${a.fontSize} ${a.fontFamily}`;try{o.letterSpacing=a.letterSpacing===`normal`?`0px`:a.letterSpacing}catch{}let u=[],d=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let e=d.nextNode();e;e=d.nextNode()){let t=e.textContent,n=/\S+/g,r;for(;r=n.exec(t);){let t=document.createRange();t.setStart(e,r.index),t.setEnd(e,r.index+r[0].length);let n=t.getClientRects()[0];if(!n||n.width<=0)continue;let a=o.measureText(r[0]).fontBoundingBoxAscent??s*.9;u.push([r[0],n.left,n.top+i+a])}}let f=[[c,(t?.62:.26)*s,(t?.3:.075)*s],[1,2*(1.2+.075*s),Math.max(.8,.35*(1.2+.075*s))]];for(let[e,t,i]of r===`g`||!n?f.slice(1):f){o.filter=`blur(${i.toFixed(2)}px)`,o.fillStyle=o.strokeStyle=l(r,e),o.lineWidth=t;for(let[e,t,n]of u)o.strokeText(e,t,n),o.fillText(e,t,n)}},d=(e,t,r,i)=>{if(!e)return;let a=e.getBoundingClientRect();if(!(a.width<=0))for(let[e,s]of t===`g`||!n?[[1,i]]:[[c,i*3],[1,i]])o.filter=`blur(${(s*.4).toFixed(2)}px)`,o.fillStyle=l(t,e),o.beginPath(),o.roundRect(a.left-s,a.top+r-s,a.width+2*s,a.height+2*s,a.height/2+s),o.fill()};u(document.querySelector(`.hero h1`),`r`,s),u(document.querySelector(`.hero p`),`r`,s);for(let e of document.querySelectorAll(`.hero .cta .pill`))d(e,`r`,s,4);for(let e of document.querySelectorAll(`.top .nav a:not(.pill)`))u(e,`g`,0);for(let e of document.querySelectorAll(`.top .nav .pill`))d(e,`g`,0,4);let f=document.querySelector(`.top .logo`);if(f){u(f,`g`,0);let e=f.querySelector(`i`);e&&d(e,`g`,0,3)}o.filter=`none`;let p=o.getImageData(0,0,r,i).data;return{canvas:a,W:r,H:i,at:(e,t)=>{let n=Math.round(e),a=Math.round(t);if(n<0||a<0||n>=r||a>=i)return 0;let o=(a*r+n)*4;return Math.max(p[o],p[o+1])/255}}}function se(e,t,n){let r=e.W,i=e.H,a=(e,n)=>{e.font=`700 ${n}px ${t}`;try{e.letterSpacing=`${(-.045*n).toFixed(2)}px`}catch{}},o=(e=>{let t=document.createElement(`canvas`);t.width=640,t.height=280;let n=t.getContext(`2d`,{willReadFrequently:!0});a(n,e),n.lineJoin=`round`,n.lineWidth=e*.022;let r=e*1.1;n.fillText(`SAI`,e*.2,r),n.strokeText(`SAI`,e*.2,r);let i=n.getImageData(0,0,t.width,t.height).data,o=t.width,s=0,c=t.height,l=0;for(let e=0;e<t.height;e++)for(let n=0;n<t.width;n++)i[(e*t.width+n)*4+3]>127&&(n<o&&(o=n),n>s&&(s=n),e<c&&(c=e),e>l&&(l=e));return{w:s-o+1,h:l-c+1,offX:o-e*.2,offTop:r-c}})(200),s=(o.w+.32999999999999996*o.h)/200,c=o.h/200,l,u,d=1;if(e.narrow){l=e.termBottom+14;let t=Math.max(60,e.h1Top-26-l);u=Math.min((e.x1-e.x0)*1/s,t*.8/c)}else{l=e.navBottom+24;let t=i-22-l,n=(r-e.pad*.6-e.pad*.6)/s,a=t/c;u=Math.min(n,a),a<n&&(d=Math.min(1.16,n/a))}let f=u/200,p=o.h*f,m=o.w*f*d,h=.21*p*d,g=.12*p*d,_=m+g+h,v=(r-_)/2;e.narrow&&(l+=Math.max(0,(e.h1Top-26-l-p)*.42));let y=l+p,b=l+o.offTop*f,C=document.createElement(`canvas`);C.width=Math.ceil(r),C.height=Math.ceil(Math.max(i,y+4));let w=C.getContext(`2d`,{willReadFrequently:!0});a(w,u),w.fillStyle=`#000`,w.strokeStyle=`#000`,w.lineJoin=`round`,w.lineWidth=u*.022,w.setTransform(d,0,0,1,v,0),w.fillText(`SAI`,-o.offX*f,b),w.strokeText(`SAI`,-o.offX*f,b),w.setTransform(1,0,0,1,0,0);let ne=w.getImageData(0,0,C.width,C.height).data,re=C.width,ie=C.height,ae=(e,t)=>{let n=Math.round(e),r=Math.round(t);return n>=0&&r>=0&&n<re&&r<ie&&ne[(r*re+n)*4+3]>=128},T=e.narrow?Math.max(2.4,p/46):Math.max(3.2,p/80),oe=T*.866,se=D(e,1,1,.1,16),ce=(t,n)=>1-S(-4,34,Math.min(E(e.head,t,n),E(e.text,t,n))),O=v-T,k=l-T,A=Math.ceil((m+2*T)/T)+1,le=Math.ceil((p+2*T)/oe)+1,j=[],M=new Float32Array(A).fill(-1);for(let e=0;e<le;e++){let t=k+(e+.5)*oe,r=(t-l)/p,i=te(r);for(let a=0;a<A;a++){let o=O+(a+.5+(e&1)*.5)*T;if(!ae(o,t))continue;r>M[a]&&(M[a]=r);let s=ce(o,t),c=Math.max(i,ee*s)*se(o,t),l=.45*x(a,e)+.55*n();if(l>c+.08)continue;let u=T*(.42+.42*S(.12,1,c))*(.94+.12*n());j.push({x:o,y:t,s:u,d0:c,th:l,yn:r,kind:0,pale:s})}}let ue=Math.min(i-30,e.cornerTop-22),de=D(e,0,26,0,10);for(let e=0;e<A;e++){if(M[e]<.55)continue;let t=+(n()<.5)+ +(n()<.22)+ +(n()<.08);for(let r=0;r<t;r++){let t=y+(1+Math.floor(-Math.log(1-n()*.999)*(p*.1)/T))*T,r=O+(e+.5+(n()-.5)*7)*T;t>ue||n()>de(r,t)||j.push({x:r,y:t,s:T*.5,d0:2,th:0,yn:1+(t-y)/p,kind:1})}}let fe=Math.round(A*.3);for(let e=0;e<fe;e++){let e=v+n()*m,t=l+p*(.55+n()*.6)+n()*n()*p*.3;t>ue||ae(e,t)||n()>de(e,t)||j.push({x:e,y:t,s:T*(.38+.2*n()),d0:2,th:0,yn:1+(t-y)/p,kind:1})}let N=[],P=T,F=v+m+g,I=Math.max(2,Math.round(h/P)),pe=e.narrow?p:p*.86,L=Math.max(4,Math.round(pe/P));for(let e=0;e<L;e++)for(let t=0;t<I;t++){let n=F+(t+.5)*P,r=l+(e+.5)*P;se(n,r)<.5||N.push({x:n,y:r,s:P*1.3,d0:2,th:0,yn:(e+.5)/L,kind:2})}return{black:j,indigo:N,p:T,capH:p,capTop:l,base:y,bbox:{x:v,y:l,w:_,h:p,base:y},bar:{x:F,y:l,w:I*P,h:L*P}}}function ce(e,t){let n=C[t.key],r=e.W,i=e.H,a=Math.max(r/t.w,i/t.h)*(1+1e-6),o=t.w*a,s=t.h*a,c=Math.min(0,Math.max(r-o,r/2-n.cx*o)),l=Math.min(0,i-8-n.feet*s,e.textBox.y0-6-n.low*s),u=e.navBottom+4-n.roof*s;return{ox:c,oy:Math.max(i-s,Math.min(l<0?Math.max(l,u):0,0,i-8-n.feet*s)),dw:o,dh:s,sc:a,M:n,tight:l<u-.5}}function O(e,t,n,r){let i=e.narrow?2.2:2.6,a=0,o=0;for(let t=0;t<e.H;t+=12)for(let i=0;i<e.W;i+=12){let e=Math.floor((i-r.ox)/r.sc),s=Math.floor((t-r.oy)/r.sc);if(e<0||s<0||e>=n.w||s>=n.h)continue;let c=s*n.w+e;a+=n.acc[c]?1:+(n.ink[c]>.02),o++}let s=o?a/o:.5,c=Math.max(i,Math.sqrt(s*1.6*e.W*e.H/95e3));return Math.max(2,Math.round(c*t))/t}function k(e,t,n,r){let{W:i,H:a}=e,o=ce(e,n),{ox:s,oy:c,sc:l}=o,u=O(e,t,n,o),d=Math.ceil(i/u),f=Math.ceil(a/u),p=n.w,m=n.h,h=n.ink,g=n.acc,_=[];for(let e=0;e<f;e++){let t=(e+.5)*u,n=Math.max(0,Math.floor((t-u/2-c)/l)),i=Math.min(m,Math.max(Math.floor((t-u/2-c)/l)+1,Math.ceil((t+u/2-c)/l)));if(!(i<=n))for(let e=0;e<d;e++){let a=(e+.5)*u,o=Math.max(0,Math.floor((a-u/2-s)/l)),c=Math.min(p,Math.max(Math.floor((a-u/2-s)/l)+1,Math.ceil((a+u/2-s)/l)));if(c<=o)continue;let d=0,f=0,m=0,v=0;for(let e=n;e<i;e++)for(let t=o;t<c;t++){let n=e*p+t;d++,g[n]===1?m++:g[n]===2?v++:f+=h[n]}if(!d)continue;let y=r?r.at(a,t):0;if(y>=.999)continue;let b=1-y;if((m+v)/d>.45){let e=m>=v;_.push({x:a,y:t,s:u*1.42*b,cls:2,r:e?61/255:200/255,g:e?59/255:242/255,b:e?243/255:90/255,blue:e,wm:y});continue}let x=f/d;if(x<.05)continue;let S=u*Math.min(1.45,1.13*Math.sqrt(x)*(1+.28*x*x))*b;S<.45||_.push({x:a,y:t,s:S,cls:0,r:.043,g:.047,b:.063,blue:!1,wm:y})}}return{dots:_,p:u,box:{x:s,y:c,w:o.dw,h:o.dh},place:o}}function A(e,t,n,r,i){let a=Math.max(e.length,t.length);if(!a)return{a:[],b:[],N:0};let o=(e,t)=>{let n=e.slice();for(;n.length<a;){let r=e[Math.floor(i()*e.length)];n.push({...r,s:0,kind:t,hidden:!0})}return n},s=o(e,3).map(e=>({o:e,k:n(e)+i()*.04})),c=o(t,0).map(e=>({o:e,k:r(e)+i()*.04}));return s.sort((e,t)=>e.k-t.k),c.sort((e,t)=>e.k-t.k),{a:s.map(e=>e.o),b:c.map(e=>e.o),N:a}}function le(e,t,n,r,i){let a=b(20260417),o=se(e,n,a),s=r?k(e,t,r,i):null,c=s?s.dots:o.black.concat(o.indigo).map(e=>({x:e.x,y:e.y,s:e.s,cls:0,r:.04,g:.05,b:.06,blue:!1,wm:0})),l=o.bbox,u=e.W,d=e.H,f=c.filter(e=>e.blue),p=c.filter(e=>!e.blue),m=f.length>o.indigo.length*.5,h=e=>(e.x-l.x)/l.w+.08*Math.min(1.4,(e.y-l.y)/l.h),g=e=>e.x/u+.08*(e.y/d),_,v;if(m){let e=A(o.black,p,h,g,a),t=A(o.indigo,f,e=>(e.y-o.bar.y)/o.bar.h+.1*(e.x-o.bar.x)/o.bar.w,e=>e.y/d+.05*e.x/u,a);_=e.a.concat(t.a),v=e.b.concat(t.b)}else{let e=A(o.black.concat(o.indigo),c,h,g,a);_=e.a,v=e.b}let y=_.length,x={N:y,pA:o.p,pB:s?s.p:o.p,capH:o.capH,capTop:o.capTop,base:o.base,bar:o.bar,wbox:l,pbox:s?s.box:null,place:s?s.place:null,pos:new Float32Array(y*3),aB:new Float32Array(y*4),aC:new Float32Array(y*4),aS:new Float32Array(y*4),aD:new Float32Array(y*4),aH:new Float32Array(y*4),counts:{sai:o.black.length+o.indigo.length,pano:c.length}};for(let e=0;e<y;e++){let t=_[e],n=v[e],r=a(),i=a(),o=a();x.pos[e*3]=t.x,x.pos[e*3+1]=t.y,x.pos[e*3+2]=t.hidden?0:t.s,x.aB[e*4]=n.x,x.aB[e*4+1]=n.y,x.aB[e*4+2]=n.hidden?0:n.s,x.aB[e*4+3]=n.cls,x.aC[e*4]=n.r,x.aC[e*4+1]=n.g,x.aC[e*4+2]=n.b,x.aC[e*4+3]=0,x.aS[e*4]=r,x.aS[e*4+1]=i,x.aS[e*4+2]=o,x.aS[e*4+3]=t.th;let s=t.hidden?3:t.kind,c=Math.min(1.25,t.yn),u=.25+.34*Math.min(1,Math.max(0,(t.x-l.x)/l.w))+.24*r+.24*(1-Math.min(1,c))+(s===1?.18:0);x.aD[e*4]=t.d0,x.aD[e*4+1]=t.yn,x.aD[e*4+2]=u,x.aD[e*4+3]=s,x.aH[e*4]=0,x.aH[e*4+1]=0,x.aH[e*4+2]=t.pale||0,x.aH[e*4+3]=n.wm||0}return x}var j=document.documentElement,M=document.getElementById(`stage`),ue=document.querySelector(`[data-hero-clip]`)||document.querySelector(`.next h2`),de=document.querySelector(`[data-hero-cover]`),fe=document.querySelector(`.hero`),N=new URLSearchParams(location.search),P=e=>N.has(e)&&N.get(e)!==``&&isFinite(+N.get(e))?+N.get(e):null,F={t:P(`t`),mx:P(`mx`),my:P(`my`),morph:P(`morph`),scroll:P(`scroll`),lit:P(`lit`)};F.lit!==null&&F.morph===null&&(F.morph=1);var I=Object.values(F).some(e=>e!==null),pe=N.has(`perf`),L=N.has(`rec`),me=e=>Math.min(1,Math.max(0,e)),he=e=>(e=me(e),e*e*(3-2*e)),R=(N.get(`lv`)||``).split(`,`).map(Number),ge=R.length===2&&R.every(e=>isFinite(e))?R:ne,z=[`std`,`wide`].includes(N.get(`art`))?N.get(`art`):null,B=P(`widefrom`)??2.3,_e=3,ve=.9,ye=16,be=()=>z||(window.innerWidth>760&&window.innerWidth/window.innerHeight>=B?`wide`:`std`),V=new Map;function xe(e){return V.has(e)||V.set(e,ae(`/saii-preview/assets/dots/${w[e]}`,e).catch(()=>null)),V.get(e)}var H=(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||N.has(`reduced`))&&!I&&!N.has(`rec`);I&&j.classList.add(`frozen`);var U;try{if(!document.createElement(`canvas`).getContext(`webgl2`))throw Error(`no webgl2`);U=new g({antialias:!1,alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!0,powerPreference:`high-performance`})}catch{U=null}U||j.classList.add(`no-webgl`);var W=`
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
`,Se=`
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
  ${W}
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
  }`,Ce=`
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
  }`,we=`void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,Te=`
  uniform sampler2D tArt, tMask;
  uniform vec2 uRes, uArtPx, uMaskPx;
  uniform vec4 uBox, uLv;
  uniform float uDpr, uAcc, uClipY, uPaperL, uShift;
  uniform vec3 uInk, uIndigo, uLime;
  ${W}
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
  // the cursor on the settled drawing (fx 1 ripple, 2 colour touch, 3 both): trail points (x, y, age in s,
  // strength) and the head (x, y, amount, radius), all in CSS px. The drawing itself is never resampled
  // coarser or darkened: the ripple only moves where each device pixel reads the baked drawing from, the
  // touch only changes the colour of the ink that is there.
  uniform vec4 uTouch[8];
  uniform vec4 uHead, uFxBox; // uFxBox: the only rectangle the effect can reach (x0, y0, x1, y1)
  uniform float uFx;
  const float B4[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
  float bayer4(ivec2 p) { return (B4[(p.x & 3) + 4 * (p.y & 3)] + 0.5) / 16.0; }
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

    vec2 disp = vec2(0.0);
    float tint = 0.0;
    if (uFx > 0.5 && P.x >= uFxBox.x && P.y >= uFxBox.y && P.x <= uFxBox.z && P.y <= uFxBox.w) {
      bool rip = uFx != 2.0, col2 = uFx >= 2.0;
      float ampl = uFx == 3.0 ? 2.0 : 3.0;
      for (int i = 0; i < 8; i++) {
        vec4 T = uTouch[i];
        if (T.w <= 0.0) continue;
        vec2 dd = P - T.xy;
        float d = length(dd) + 0.001, age = T.z;
        // ripple: a ring that runs out from where the pointer passed and dies away (like fine sand)
        if (rip) {
          float r = 6.0 + 150.0 * age, w = 10.0 + 16.0 * age, q = (d - r) / w;
          if (abs(q) < 3.0) disp += dd / d * (ampl * T.w * exp(-3.5 * age) * 2.33 * q * exp(-q * q));
        }
        // colour touch: the ink keeps the tint for a moment behind the pointer
        if (col2) {
          float life = clamp(1.0 - age / 0.4, 0.0, 1.0);
          tint = max(tint, smoothstep(uHead.w * 0.8, uHead.w * 0.25, d) * T.w * life * life);
        }
      }
      if (col2 && uHead.z > 0.001) tint = max(tint, smoothstep(uHead.w, uHead.w * 0.3, length(P - uHead.xy)) * uHead.z);
    }
    // the baked drawing at this device pixel (moved a few px by the ripple: crisp, same ink)
    ivec2 src = clamp(ivec2(gl_FragCoord.xy - vec2(disp.x, -disp.y) * uDpr), ivec2(0), ivec2(uRes) - 1);
    vec4 k = texelFetch(tInk, src, 0);
    float ink = k.r, acc = k.g, lime = k.b;
    // the tint switches whole device pixels (ordered dither at the soft edge): never a wash, never darker
    float tn = step(bayer4(ivec2(gl_FragCoord.xy)), tint);
    vec3 inkCol = mix(uInk, uIndigo, tn);
    // under the touch the indigo glazing goes light (its bars, now indigo ink, stay readable on it) and the
    // lime brightens a little
    vec3 accCol = mix(mix(uIndigo, vec3(0.66, 0.66, 1.0), tn), mix(uLime, vec3(0.86, 1.0, 0.5), 0.6 * tn), lime);
    vec3 accShown = mix(uInk, accCol, uAcc);
    float a = clamp(ink + acc, 0.0, 1.0);
    if (a < 0.003) discard;
    vec3 col = (inkCol * ink + accShown * acc) / max(ink + acc, 1e-4);
    gl_FragColor = vec4(col, a * amt);
  }
  #endif`;function G(){let g=Math.min(window.devicePixelRatio||1,2);U.setPixelRatio(g),U.setClearColor(0,0),U.setSize(window.innerWidth,window.innerHeight),M.appendChild(U.domElement);let b=new p,x=new _(0,1,1,0,-1,1),S=.05,ee=.4,te=[244/255,244/255,246/255],C=new u(new Uint8Array([255,255,255,255]),1,1);C.needsUpdate=!0;let w={uRes:{value:new r(1,1)},uDpr:{value:g},uPitch:{value:new r(4,3)},uTime:{value:0},uMT:{value:0},uEntry:{value:+!H},uAcc:{value:0},uScroll:{value:0},uClipY:{value:1e9},uH:{value:800},uW:{value:1200},uMotion:{value:+!H},uBarT:{value:1.55},uBarDrop:{value:600},uOvs:{value:10},uMorph:{value:new y(0,0,-99,0)},uPrev:{value:new y(0,0,-99,0)},uPtr:{value:new y(-1e4,-1e4,0,60)},uWave:{value:new s(0,0,-99)},uInk:{value:new s(11/255,12/255,16/255)},uIndigo:{value:new s(61/255,59/255,243/255)},uLime:{value:new s(200/255,242/255,90/255)},uPaper:{value:new s(...te)},uPaleMix:{value:P(`pale`)??.8},uFloor:{value:1e9},uPtrV:{value:0},tArt:{value:C},uArtPx:{value:new r(1,1)},uBox:{value:new y(0,0,1,1)},uLv:{value:new y(ge[0],ge[1],0,0)},uPaperL:{value:.97},uShift:{value:0},tMask:{value:C},uMaskPx:{value:new r(1,1)},uTouch:{value:Array.from({length:8},()=>new y(0,0,0,0))},uHead:{value:new y(-1e4,-1e4,0,110)},uFx:{value:0},uFxBox:{value:new y(1,1,0,0)}},ne=new i({uniforms:w,vertexShader:Se,fragmentShader:Ce,depthTest:!1,depthWrite:!1,transparent:!0,blending:1}),re=new i({uniforms:w,vertexShader:we,fragmentShader:Te,depthTest:!1,depthWrite:!1,transparent:!0,blending:1});ne.toneMapped=re.toneMapped=!1;let ie=new i({uniforms:w,vertexShader:we,fragmentShader:Te,defines:{BAKE:1},depthTest:!1,depthWrite:!1,blending:0});ie.toneMapped=!1;let ae=new p,E=new v(new n(2,2),ie);E.frustumCulled=!1,ae.add(E);let D=null;w.tInk={value:C};function se(){let n=w.uRes.value;D&&D.width===n.x&&D.height===n.y||(D&&D.dispose(),D=new e(n.x,n.y,{minFilter:t,magFilter:t,generateMipmaps:!1,depthBuffer:!1}),D.texture.colorSpace=``),U.setRenderTarget(D),U.render(ae,x),U.setRenderTarget(null),w.tInk.value=D.texture}let O=new f,k=new o(O,ne),A=new v(new n(2,2),re);k.frustumCulled=A.frustumCulled=!1,A.renderOrder=0,k.renderOrder=1,A.visible=!1,b.add(A,k);let R=null,z=null,B={t0:performance.now(),t:0,last:0,entryDone:!!H,cur:[0,0,-99,0],prev:[0,0,-99,0],curEnd:-99,prevEnd:-99,wave:[0,0,-99],litStart:1e9,offAt:-99,offFrom:0,ptr:{x:-1e4,y:-1e4,tx:-1e4,ty:-1e4,amt:0,active:!1,v:0},scroll:0,scrollS:0,interacted:!1,autoDone:!1,drawKey:``,skipped:0,drawn:0,partial:0},V=[1,2,3].includes(P(`fx`))?P(`fx`):_e,W=[],G={emit:null,head:0,rect:null,key:``,live:!1,prevRect:null,prevKey:``},K=null,q=`system-ui, sans-serif`,J=null,Ee=new Map;function De(e){if(!Ee.has(e.key)){let t=new a(e.img);t.flipY=!1,t.colorSpace=``,t.magFilter=d,t.minFilter=c,t.generateMipmaps=!0,t.wrapS=t.wrapT=m,t.needsUpdate=!0,Ee.set(e.key,t)}return Ee.get(e.key)}function Y(){let e=be();K&&K.key!==e&&xe(e).then(e=>{e&&be()===e.key&&K!==e&&(K=e,Y(),(I||H)&&$())}),z=T();let t=K?ce(z,K):null,n=oe(z,!!t&&t.oy+t.M.low*t.dh-z.textBox.y0>.05*z.H,!K||K.key!==`wide`&&!t.tight);R=le(z,g,q,K,n),J&&J.dispose(),J=new l(n.canvas),J.flipY=!1,J.colorSpace=``,J.generateMipmaps=!1,J.minFilter=J.magFilter=d,w.tMask.value=J,w.uMaskPx.value.set(n.W,n.H);let i=R.place;M.dataset.layout=JSON.stringify({W:z.W,H:z.H,N:R.N,...R.counts,pA:+R.pA.toFixed(2),pB:+R.pB.toFixed(2),capH:Math.round(R.capH),art:K?K.key:null,family:q,box:i?[i.ox,i.oy,i.dw,i.dh].map(Math.round):null,text:[z.textBox.x0,z.textBox.y0,z.textBox.x1,z.textBox.y1].map(Math.round),nav:Math.round(z.navBottom)});let a=O;O=new f;let o={position:new h(R.pos,3),aB:new h(R.aB,4),aC:new h(R.aC,4),aS:new h(R.aS,4),aD:new h(R.aD,4),aH:new h(R.aH,4)};for(let[e,t]of Object.entries(o))O.setAttribute(e,t);O.setDrawRange(0,R.N),k.geometry=O,a.dispose(),U.setSize(z.W,z.H);let s=U.getDrawingBufferSize(new r),c=w;if(c.uRes.value.copy(s),c.uDpr.value=s.x/z.W,c.uPitch.value.set(R.pA,R.pB),c.uH.value=z.H,c.uW.value=z.W,c.uBarDrop.value=R.bar.y+R.bar.h+60,c.uOvs.value=R.capH*.03,i&&K){c.tArt.value=De(K),c.uArtPx.value.set(K.w,K.h),c.uBox.value.set(i.ox,i.oy,i.dw,i.dh),c.uPaperL.value=K.paperL;let[e,t,n]=i.M.grid,r=e*i.sc,a=e=>(e%r+r)%r;M.style.backgroundSize=`${r.toFixed(3)}px ${r.toFixed(3)}px`,M.style.backgroundPosition=`${(a(i.ox+t*i.sc)-.5).toFixed(2)}px ${(a(i.oy+n*i.sc)-.5).toFixed(2)}px`,se()}B.drawKey=``,W.length=0}let Oe=(e,t)=>Math.max(Math.hypot(e,t),Math.hypot(z.W-e,t),Math.hypot(e,z.H-t),Math.hypot(z.W-e,z.H-t))/1100+.12+1.05,ke=()=>[R.wbox.x+R.wbox.w/2,R.wbox.y+R.wbox.h*.45],Ae=e=>B.cur[3]>.5?he((e-B.litStart)/1):B.offFrom*(1-me((e-B.offAt)/.4));function je(e,t,n){if(n<B.prevEnd&&n<B.curEnd)return!1;let r=B.cur[3]>.5?0:1;return r||(B.offFrom=Ae(n),B.offAt=n),B.prev=B.cur,B.prevEnd=B.curEnd,B.cur=[e,t,n,r],B.curEnd=n+Oe(e,t),B.wave=[e,t,n],r===1&&(B.litStart=B.curEnd+.25),j.classList.toggle(`scene`,!!r),!0}let Me=e=>e&&e.closest&&e.closest(`a, button, .top, [data-hero-ignore]`),Ne=e=>e&&e.closest&&e.closest(`[data-hero-ignore]`),Pe=()=>L||I&&F.mx!==null,Fe=null;window.addEventListener(`pointermove`,e=>{Pe()||(Ne(e.target)?B.ptr.active=!1:(e.pointerType!==`touch`||Fe)&&(B.ptr.tx=e.clientX,B.ptr.ty=e.clientY,B.ptr.active=!0))},{passive:!0}),window.addEventListener(`pointerdown`,e=>{Fe={x:e.clientX,y:e.clientY},e.pointerType===`touch`&&!Pe()&&!Ne(e.target)&&(B.ptr.tx=e.clientX,B.ptr.ty=e.clientY,B.ptr.active=!0)},{passive:!0});let Ie=e=>{e.pointerType===`touch`&&!Pe()&&(B.ptr.active=!1),Fe=null};window.addEventListener(`pointerup`,Ie,{passive:!0}),window.addEventListener(`pointercancel`,Ie,{passive:!0});let Le=()=>{Pe()||(B.ptr.active=!1)};document.addEventListener(`pointerleave`,Le),j.addEventListener(`mouseleave`,Le),window.addEventListener(`blur`,Le),window.addEventListener(`click`,e=>{if(!(!R||Me(e.target)||I||L)){if(B.interacted=!0,H){let t=B.cur[3]>.5?0:1;B.cur=[e.clientX,e.clientY,-99,t],B.prev=[0,0,-99,1-t],B.curEnd=B.prevEnd=-99,B.litStart=-99,B.offAt=-99,B.offFrom=0,j.classList.toggle(`scene`,!!t),$()}else je(e.clientX,e.clientY,B.t)}});let Re=()=>{F.scroll===null&&(B.scroll=window.scrollY/window.innerHeight)};window.addEventListener(`scroll`,()=>{L||tt||(Re(),H&&$())},{passive:!0});let ze=0,Be=window.innerWidth,Ve=window.innerHeight;window.addEventListener(`resize`,()=>{clearTimeout(ze);let e=()=>{let e=window.innerWidth,t=window.innerHeight;(e!==Be||t!==Ve)&&(Be=e,Ve=t,B.entryDone=!0,Y(),(H||I)&&$())};I?e():ze=setTimeout(e,140)});function X(e,t,n,r){let i=w;i.uTime.value=e,i.uMT.value=t,i.uMorph.value.fromArray(B.cur),i.uPrev.value.fromArray(B.prev),i.uWave.value.fromArray(B.wave),i.uEntry.value=+(!B.entryDone&&e<3.4);let a=B.ptr;if(n<=0)a.x=a.tx,a.y=a.ty,a.amt=+!!a.active;else{a.amt<.02&&a.active&&(a.x=a.tx,a.y=a.ty);let e=1-Math.exp(-n*16),t=a.x,r=a.y;a.x+=(a.tx-a.x)*e,a.y+=(a.ty-a.y)*e;let i=a.amt>.02?Math.min(1,Math.hypot(a.x-t,a.y-r)/n/700):0;a.v+=(i-a.v)*(1-Math.exp(-n*6)),a.amt+=(+!!a.active-a.amt)*(1-Math.exp(-n*7)),!a.active&&a.amt<.002&&(a.amt=0),a.v<.004&&(a.v=0)}let o=B.cur[3]>.5&&A.visible?Math.max(90,Math.min(160,z.W*.075)):Math.max(46,Math.min(92,z.W*.052));i.uPtr.value.set(a.x,a.y,H?0:a.amt,o),i.uPtrV.value=n<=0?P(`pv`)??0:a.v;let s=H?0:B.scrollS;i.uScroll.value=s,i.uClipY.value=s>5e-4&&ue?ue.getBoundingClientRect().top-36:1e9,i.uShift.value=F.scroll===null?window.scrollY:F.scroll*window.innerHeight,i.uAcc.value=r;let c=B.cur[3]>.5;A.visible=!!(K&&R&&R.place)&&(c?t>B.cur[2]+1.17+S:B.prev[3]>.5&&t<B.curEnd);let l=A.visible&&c&&t>=B.curEnd+S+ee+.02&&t>=B.prevEnd&&s<5e-4&&t-B.wave[2]>2.4;k.visible=!l,He(e,n)}function He(e,t){let n=w,r=B.ptr,i=!H&&!!R&&B.cur[3]>.5&&A.visible;n.uFx.value=i?V:0;let a=z?Math.max(80,Math.min(130,z.W*.06)):100,o=i&&r.active;if(t<=0){if(G.head=+!!o,W.length=0,o&&N.has(`trail`))for(let t=0;t<8;t++){let n=t/7;W.push({x:r.tx-300*(1-n),y:r.ty+60*(1-n)*(1-n),t:e-.62*(1-n)-.03,s:1})}}else{if(G.head+=(+!!o-G.head)*(1-Math.exp(-t*10)),Math.abs(G.head-+!!o)<.004&&(G.head=+!!o),o){let n=G.emit,i=n?Math.hypot(r.tx-n.x,r.ty-n.y):0;if(!n)G.emit={x:r.tx,y:r.ty};else if(i>=ye){let a=Math.min(4,Math.floor(i/ye));for(let o=1;o<=a;o++){let s=o/a;W.push({x:n.x+(r.tx-n.x)*s,y:n.y+(r.ty-n.y)*s,t:e-t*(1-s),s:Math.min(1,.45+i/a/50)})}G.emit={x:r.tx,y:r.ty}}}else G.emit=null;for(;W.length&&(e-W[0].t>ve||W.length>8);)W.shift()}i||(W.length=0),n.uHead.value.set(r.tx,r.ty,V>=2?G.head:0,a);let s=1e9,c=1e9,l=-1e9,u=-1e9,d=(e,t,n)=>{s=Math.min(s,e-n),c=Math.min(c,t-n),l=Math.max(l,e+n),u=Math.max(u,t+n)};for(let t=0;t<8;t++){let r=W[t],i=n.uTouch.value[t];if(!r){i.set(0,0,0,0);continue}let o=Math.max(0,e-r.t);i.set(r.x,r.y,o,r.s),d(r.x,r.y,Math.max(V===2?0:6+150*o+3*(10+16*o),V>=2?a*.8:0)+6)}V>=2&&G.head>0&&d(r.tx,r.ty,a+4),G.rect=l>s?[s,c,l,u]:null,G.rect?n.uFxBox.value.set(s,c,l,u):n.uFxBox.value.set(1,1,0,0),G.live=W.length>0||G.head>0&&G.head<1,G.key=G.rect?`${Math.round(r.tx)},${Math.round(r.ty)},${Math.round(G.head*255)},${W.length}`:``}let Z=0,Ue=0,We=0,Q=null,Ge=0,Ke=0;(pe||N.has(`bench`))&&(Q=document.createElement(`div`),Q.className=`perf`,Q.style.cssText=`position:fixed;left:50%;top:70px;z-index:9;font:12px Geist Mono,monospace;background:#fff;color:#000;padding:2px 6px`,document.body.appendChild(Q));function qe(){let e=F.t===null?6:F.t,t=e,n=0;if(B.prev=[0,0,-99,0],B.cur=[0,0,-99,0],B.wave=[0,0,-99],F.morph!==null){let[e,r]=ke(),i=Oe(e,r);B.cur=[e,r,0,1],B.curEnd=i,B.prevEnd=-99,B.wave=F.morph>=1?[0,0,-99]:[e,r,0],t=F.morph>=1?i+10:F.morph*(i+S+ee),F.lit!==null&&(n=me(F.lit)),j.classList.toggle(`scene`,F.morph>=.5)}return{t:e,mt:t,acc:n}}function Je(){if((F.mx!==null||F.my!==null)&&(B.ptr.tx=(F.mx??.5)*z.W,B.ptr.ty=(F.my??.5)*z.H,B.ptr.active=!0),F.scroll!==null){B.scroll=B.scrollS=F.scroll;let e=document.querySelector(`.ui`);e.dataset.shift=F.scroll*window.innerHeight,e.style.transform=`translateY(${-F.scroll*window.innerHeight}px)`}}function Ye(){U.render(b,x),B.drawn++}function Xe(e){let t=Math.max(0,Math.floor(e[0])),n=Math.max(0,Math.floor(e[1])),r=Math.min(z.W,Math.ceil(e[2])),i=Math.min(z.H,Math.ceil(e[3]));r<=t||i<=n||(U.setScissorTest(!0),U.setScissor(t,z.H-i,r-t,i-n),U.render(b,x),U.setScissorTest(!1),B.partial++)}let Ze=(e,t)=>e?t?[Math.min(e[0],t[0]),Math.min(e[1],t[1]),Math.max(e[2],t[2]),Math.max(e[3],t[3])]:e:t;function Qe(){let e=!0;if(k.visible)B.drawKey=``,Ye();else{let t=w,n=[Math.round(t.uAcc.value*500),t.uRes.value.x,t.uRes.value.y,t.uBox.value.x,t.uBox.value.y,t.tArt.value.id].join(`,`);n===B.drawKey?G.live||G.key!==G.prevKey?Xe(Ze(G.prevRect,G.rect)||[0,0,0,0]):(B.skipped++,e=!1):(B.drawKey=n,Ye())}return G.prevRect=G.rect,G.prevKey=G.key,e}function $(){if(I){Je();let{t:e,mt:t,acc:n}=qe();B.t=e,B.entryDone=e>=3.4,X(e,t,0,n)}else H&&(B.t=99,X(99,99,0,+(B.cur[3]>.5)));Ye()}function $e(e){if(!nt()){Z=0;return}Z=requestAnimationFrame($e);let t=(e-B.t0)/1e3,n=Math.min(1/30,Math.max(0,t-B.last)),r=t-B.last;if(B.last=t,B.t=t,B.scrollS+=(B.scroll-B.scrollS)*(1-Math.exp(-n*9)),Math.abs(B.scroll-B.scrollS)<2e-4&&(B.scrollS=B.scroll),!B.interacted&&!B.autoDone&&t>6&&B.cur[3]<.5&&B.scrollS<.02&&!N.has(`noauto`)){B.autoDone=!0;let[e,n]=ke();je(e,n,t)}let i=performance.now();X(t,t,n,Ae(t)),Qe()&&pe&&(Ue+=performance.now()-i,Ge+=r,We++,Ke=Math.max(Ke,r),We>=60&&(Q.textContent=`${R.N} dots / cpu ${(Ue/We).toFixed(2)} ms / ${(We/Ge).toFixed(0)} fps / worst ${(Ke*1e3).toFixed(0)} ms / dots ${+!!k.visible} drawing ${+!!A.visible} skipped ${B.skipped}`,Ue=Ge=Ke=0,We=0))}let et=!1,tt=!1,nt=()=>et&&!document.hidden&&!tt,rt=()=>{!Z&&nt()&&(B.last=(performance.now()-B.t0)/1e3,B.drawKey=``,Z=requestAnimationFrame($e))},it=()=>{Z&&cancelAnimationFrame(Z),Z=0};document.addEventListener(`visibilitychange`,()=>{I||H||(document.hidden?it():rt())}),de&&fe&&new IntersectionObserver(([e])=>{tt=!e.isIntersecting,M.style.visibility=tt?`hidden`:``,tt?(it(),B.scrollS=Math.max(B.scrollS,B.scroll)):(L||Re(),rt())},{rootMargin:`-1px 0px`}).observe(fe);function at(){let e=U.getContext(),t=new Uint8Array(4),n=(n,r,i,a)=>{B.cur=[z.W/2,z.H/2,-60,r],B.prev=[0,0,-99,1-r],B.curEnd=-50,B.prevEnd=-99,B.wave=[0,0,-99],B.ptr.tx=z.W*.3,B.ptr.ty=z.H*.4,B.ptr.active=i,B.ptr.v=.5,W.length=0,G.emit=null,B.drawKey=``;let o=5;for(let e=0;e<10;e++)o+=1/60,B.ptr.tx+=6,X(o,50+o,1/60,r),Ye();Qe(),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,t);let s=performance.now(),c=0;for(let n=0;n<60;n++){if(o+=1/60,B.ptr.tx+=6,X(o,50+o,1/60,r),a===`full`)Ye();else{let e=Ze(G.prevRect,G.rect);e&&!k.visible&&(c+=(e[2]-e[0])*(e[3]-e[1])),Qe()}e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,t)}let l=(performance.now()-s)/60,u=a===`full`?``:`, ${(100*c/60/(z.W*z.H)).toFixed(0)}% of the screen`;return`${n} ${l.toFixed(2)} ms (dots ${k.visible?`on`:`off`}${u})`},r=`${R.N} dots, fx ${V}: ${n(`SAI`,0,!0,`full`)}, ${n(`campus pointer frame, whole screen (before)`,1,!0,`full`)}, ${n(`campus pointer frame, cursor rectangle (now)`,1,!0,`loop`)} [still frames are skipped]`;B.cur=[0,0,-99,0],B.prev=[0,0,-99,0],B.ptr.active=!1,W.length=0,B.drawKey=``,M.dataset.bench=r,Q&&(Q.textContent=r),console.info(`[dots bench]`,r)}function ot(){let e=U.getContext(),t=document.querySelector(`.hero p`),n=document.createRange();n.selectNodeContents(t);let r=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,i=(e,t,n)=>.2126*r(e)+.7152*r(t)+.0722*r(n),a=getComputedStyle(t).color.match(/[\d.]+/g).map(Number),o=w.uDpr.value,s=[];for(let t of n.getClientRects()){let n=Math.round(t.left*o),r=Math.round(t.width*o),c=Math.round(t.height*o),l=Math.round(w.uRes.value.y-t.bottom*o),u=new Uint8Array(r*c*4);e.readPixels(n,l,r,c,e.RGBA,e.UNSIGNED_BYTE,u);for(let e=0;e<u.length;e+=4){let t=u[e+3]/255,n=i(...[0,1,2].map(n=>u[e+n]/255+(1-t)*te[n])),r=i(a[0]/255,a[1]/255,a[2]/255);s.push((Math.max(n,r)+.05)/(Math.min(n,r)+.05))}}s.sort((e,t)=>e-t);let c=e=>s[Math.min(s.length-1,Math.floor(e*s.length))];return{min:+c(0).toFixed(2),p02:+c(.02).toFixed(2),median:+c(.5).toFixed(2)}}function st(){let e=document.querySelector(`.ui`),t=document.createElement(`style`);t.textContent=`.rec-cursor,.rec-ring{position:fixed;left:0;top:0;z-index:50;pointer-events:none;opacity:0}.rec-cursor{width:30px;height:30px;transform-origin:4px 3px;filter:drop-shadow(0 2px 2.5px rgba(11,12,16,.38)) drop-shadow(0 0 1px rgba(11,12,16,.25))}.rec-ring{width:48px;height:48px;border-radius:50%;border:2px solid #3D3BF3;box-shadow:0 0 0 1.5px rgba(255,255,255,.8),inset 0 0 0 1.5px rgba(255,255,255,.8)}`,document.head.appendChild(t);let n=document.createElement(`div`);n.className=`rec-ring`;let r=document.createElement(`div`);r.className=`rec-cursor`,r.innerHTML=`<svg width="30" height="30" viewBox="0 0 30 30"><path d="M4 3 L4 23.5 L9.2 18.6 L13 26.6 L16.9 24.9 L13.2 17 L20.6 17 Z" fill="#fff" stroke="#0B0C10" stroke-width="1.7" stroke-linejoin="round"/></svg>`,document.body.append(n,r);let i=null,a=-99,o=0,s=0,c=()=>new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e)));return{async prepare(){await Promise.all([`700 200px "Geist"`,`700 60px "Geist"`,`500 17px "Geist"`].map(e=>document.fonts.load(e))),await document.fonts.ready;let e=await xe(be());return e&&(K=e),document.fonts.check(`700 100px "Geist"`)&&(q=lt),Y(),B.entryDone=!1,B.cur=[0,0,-99,0],B.prev=[0,0,-99,0],B.litStart=1e9,await c(),{layout:M.dataset.layout,geist:document.fonts.check(`700 60px "Geist"`)}},frame(t){let l=t.t,u=i===null?0:1/30;i=l,B.t=l,B.last=l,B.ptr.tx=t.x,B.ptr.ty=t.y,B.ptr.active=!!t.active,t.click&&(B.interacted=!0,je(t.x,t.y,l),a=l,o=t.x,s=t.y);let d=t.scroll||0;B.scroll=d,B.scrollS+=(d-B.scrollS)*(u?1-Math.exp(-u*9):1),e.style.transform=d?`translateY(${(-d*z.H).toFixed(2)}px)`:``,X(l,l,u,Ae(l)),w.uShift.value=d*z.H,Ye();let f=l-a,p=f>=0&&f<.28?1-.14*Math.sin(Math.PI*f/.28):1;r.style.opacity=t.cursor??0,r.style.transform=`translate(${(t.x-4).toFixed(2)}px, ${(t.y-3).toFixed(2)}px) scale(${p.toFixed(3)})`;let m=f/.7;if(m>=0&&m<1){let e=1-(1-m)**3;n.style.opacity=((1-m)*.95).toFixed(3),n.style.transform=`translate(${(o-24).toFixed(2)}px, ${(s-24).toFixed(2)}px) scale(${(.35+1.5*e).toFixed(3)})`}else n.style.opacity=0;return c()}}}let ct=e=>new Promise(t=>setTimeout(t,e)),lt=`"Geist", system-ui, sans-serif`,ut=Promise.race([document.fonts.load(`700 200px "Geist"`).then(e=>e&&e.length?lt:null).catch(()=>null),ct(2600).then(()=>null)]),dt=xe(be()),ft=Promise.race([dt,ct(I||L?15e3:3e3).then(()=>null)]),pt=Promise.race([Promise.all([document.fonts.load(`700 60px "Geist"`),document.fonts.load(`500 20px "Geist"`)]).then(()=>document.fonts.ready).catch(()=>null),ct(1500)]),mt=()=>{if(!R)return;let e=!1;q!==lt&&document.fonts.check(`700 100px "Geist"`)&&(q=lt,e=!0),T().sig!==z.sig&&(e=!0),e&&(Y(),(I||H)&&$())};document.fonts.addEventListener?.(`loadingdone`,mt),Promise.all([ut,ft,pt]).then(([e,t])=>{if(q=e||`"Arial Black", "Helvetica Neue", Arial, system-ui, sans-serif`,K=t,t||dt.then(e=>{e&&!K&&(K=e,Y(),(I||H)&&$())}),Y(),window.__dots={uniforms:w,S:B,points:k,artMesh:A,contrast:ot,renderOnce:$,fxs:G,touches:W,FX:V,get F(){return R},get L(){return z},get art(){return K}},L)window.__dotsRec=st();else if(I||H){$();let e=()=>{mt(),$()};setTimeout(e,120),setTimeout(e,600),setTimeout(e,1500)}else N.has(`bench`)&&dt.then(()=>setTimeout(()=>{K&&at()},400)),B.t0=performance.now(),B.last=0,et=!0,nt()&&(Z=requestAnimationFrame($e)),P(`autoclick`)!==null&&setTimeout(()=>{B.interacted=!0;let[e,t]=ke();je(e,t,B.t)},P(`autoclick`)*1e3)})}U&&G();