import{B as e,C as t,D as n,L as r,M as i,N as a,O as o,R as s,_ as c,a as l,c as u,g as d,i as f,j as p,o as m,r as h,t as g,w as _,x as v,z as y}from"./three.module-Cmqr3Ik7.js";function b(e){return function(){e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function x(e,t){let n=0;for(let r=0;r<3;r++){let i=e>>r&1,a=t>>r&1;n|=((i^a)<<1|a)<<2*(2-r)}return(n+.5)/64}var S=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},ee=.5;function te(e){return 1.12-.88*Math.max(0,e)**1.9}var C={std:{feet:.8,roof:.119,low:.735,cx:.5,grid:[44.8,20.8,37]},wide:{feet:.86,roof:.19,low:.76,cx:0,grid:[45.4,22,24]}},w={wide:`s3w-day.jpg`,std:`s3-day.jpg`},T=[.14,.5];function E(e,t,n,r){let i=Math.min(1,Math.max(0,1-(.299*e+.587*t+.114*n)/r));return S(T[0],T[1],i)}function D(e,t,n){let r=Math.max(e,t,n);return S(.17,.3,r-Math.min(e,t,n))*S(.55,.78,r)}async function O(e,t){let n=new Image;n.decoding=`async`,n.src=e,await n.decode();let r=n.naturalWidth,i=n.naturalHeight,a=document.createElement(`canvas`);a.width=r,a.height=i;let o=a.getContext(`2d`,{willReadFrequently:!0});o.drawImage(n,0,0);let s=o.getImageData(0,0,r,i).data,c=[],l=[],u=[],d=Math.round(i*.05);for(let e=0;e<d;e+=2)for(let t=0;t<r;t+=3){let n=(e*r+t)*4;s[n]+s[n+1]+s[n+2]>600&&(c.push(s[n]),l.push(s[n+1]),u.push(s[n+2]))}let f=e=>(e.sort((e,t)=>e-t),e.length?e[e.length>>1]:242),p=[f(c),f(l),f(u)].map(e=>e/255),m=.299*p[0]+.587*p[1]+.114*p[2],h=new Float32Array(r*i),g=new Uint8Array(r*i);for(let e=0,t=0;e<r*i;e++,t+=4){let n=s[t]/255,r=s[t+1]/255,i=s[t+2]/255,a=D(n,r,i);a>.5?g[e]=i>n?1:2:h[e]=E(n,r,i,m)*(1-a)}return{key:t,w:r,h:i,img:n,paper:p,paperL:m,ink:h,acc:g}}function k(){let e=window.innerWidth,t=window.innerHeight,n=e<760,r=document.querySelector(`.ui`),i=parseFloat(r.dataset.shift)||0,a=document.querySelector(`.hero h1`).getBoundingClientRect().top+window.scrollY+i,o=document.querySelector(`.top .logo`),s=o?o.getBoundingClientRect().left:24,c=0,l=[],u=(e,t,n,r,i=0)=>{t.width>0&&t.height>0&&e.push({x0:t.left-n,y0:t.top+i-r,x1:t.right+n,y1:t.bottom+i+r})};for(let e of document.querySelectorAll(`.top .logo, .top .nav a`)){let t=e.getBoundingClientRect();t.height>0&&(c=Math.max(c,t.bottom),u(l,t,2,0))}let d=[],f=[],p=[],m=window.scrollY+i;for(let[e,t]of[[`.hero h1`,d],[`.hero p`,f]]){let n=document.createRange();n.selectNodeContents(document.querySelector(e));for(let e of n.getClientRects())u(t,e,4,-2,m)}for(let e of document.querySelectorAll(`.hero .cta .pill`))u(p,e.getBoundingClientRect(),2,2,m);let h=f.concat(p),g=d.concat(h),_=g.length?g.reduce((e,t)=>({x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}),{x0:1e9,y0:1e9,x1:-1e9,y1:-1e9}):{x0:0,y0:t,x1:0,y1:t},v=[e,t,...[...d,...h,...l].map(e=>`${Math.round(e.x0)},${Math.round(e.y0)},${Math.round(e.x1)},${Math.round(e.y1)}`)].join(`|`);return{W:e,H:t,narrow:n,pad:s,x0:s,x1:e-s,navBottom:c,termBottom:c,cornerTop:t,h1Top:a,head:d,text:h,textP:f,textCta:p,nav:l,textBox:_,labels:[],trLabel:null,sy:m,sig:v}}function A(e,t,n){let r=1e9;for(let i of e){let e=Math.max(i.x0-t,0,t-i.x1),a=Math.max(i.y0-n,0,n-i.y1),o;o=e===0&&a===0?-Math.min(t-i.x0,i.x1-t,n-i.y0,i.y1-n):Math.hypot(e,a),o<r&&(r=o)}return r}function j(e,t,n,r,i,a=t){return(o,s)=>{let c=a+(1-a)*S(-2,n,A(e.head,o,s)),l=t+(1-t)*S(-2,n*.6,A(e.text,o,s)),u=e.labels.length?r+(1-r)*S(-2,i,A(e.labels,o,s)):1;return Math.min(c,l,u)}}function ne(e,t=!1,n=!0,r=0){let i=Math.ceil(e.W),a=Math.ceil(e.H),o=()=>{let e=document.createElement(`canvas`);return e.width=i,e.height=a,e},s=o(),c=s.getContext(`2d`,{willReadFrequently:!0});c.fillStyle=`#000`,c.fillRect(0,0,i,a);let l=o(),u=l.getContext(`2d`,{willReadFrequently:!0});u.lineJoin=`round`;let d=e.sy,f={r:[1,0,0],g:[0,1,0],b:[0,0,1]},p=(e,t)=>`rgb(${f[e].map(e=>Math.round(255*t*e)).join(`,`)})`,m=(e,t,n,r,o)=>{let s=Math.max(0,Math.floor(o[0])),d=Math.max(0,Math.floor(o[1])),f=Math.min(i,Math.ceil(o[2]))-s,m=Math.min(a,Math.ceil(o[3]))-d;f<=0||m<=0||(u.globalCompositeOperation=`source-over`,u.fillStyle=`#000`,u.fillRect(s,d,f,m),u.fillStyle=u.strokeStyle=p(e,t),r(p(e,t)),c.globalCompositeOperation=`lighten`,c.filter=n||`none`,c.drawImage(l,s,d,f,m,s,d,f,m),c.filter=`none`)},h=(e,t)=>{if(!e)return null;let n=getComputedStyle(e),r={fs:parseFloat(n.fontSize),font:`${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,ls:n.letterSpacing===`normal`?`0px`:n.letterSpacing,words:[]};u.font=r.font;try{u.letterSpacing=r.ls}catch{}let i=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let e=i.nextNode();e;e=i.nextNode()){let n=/\S+/g,i;for(;i=n.exec(e.textContent);){let n=document.createRange();n.setStart(e,i.index),n.setEnd(e,i.index+i[0].length);let a=n.getClientRects()[0];if(!a||a.width<=0)continue;let o=u.measureText(i[0]).fontBoundingBoxAscent??r.fs*.9;r.words.push([i[0],a.left,a.top+t+o,a.right])}}return r},g=(e,t)=>{if(e){u.font=e.font;try{u.letterSpacing=e.ls}catch{}u.lineWidth=2*t;for(let[n,r,i]of e.words)t>0&&u.strokeText(n,r,i),u.fillText(n,r,i)}},_=(e,t)=>{let n=e.getBoundingClientRect();return n.width>0?{x0:n.left,y0:n.top+t,x1:n.right,y1:n.bottom+t}:null},v=(e,t,n=(e.y1-e.y0)/2+t)=>{e&&(u.beginPath(),u.roundRect(e.x0-t,e.y0-t,e.x1-e.x0+2*t,e.y1-e.y0+2*t,Math.max(0,n)),u.fill())},y=(e,t,n)=>{let r=[];if(!e)return r;for(let[,i,a,o]of e.words){let s=r.find(t=>Math.abs(t.base-a)<e.fs*.3);s||r.push(s={base:a,x0:i,x1:o,y0:a-t*e.fs,y1:a+n*e.fs}),s.x0=Math.min(s.x0,i),s.x1=Math.max(s.x1,o)}return r},b=`blur(0.7px)`,x=e=>1.9*(1.2+.075*e.fs),S=[...document.querySelectorAll(`.top .nav a:not(.pill)`)].map(e=>h(e,0)),ee=document.querySelector(`.top .logo`),te=h(ee,0);m(`g`,1,b,()=>{for(let e of S)g(e,x(e));te&&g(te,x(te));for(let e of document.querySelectorAll(`.top .nav .pill`))v(_(e,0),8);let e=ee&&ee.querySelector(`i`);e&&v(_(e,0),7)},[0,0,i,e.navBottom+40]);let C=h(document.querySelector(`.hero h1`),d),w=h(document.querySelector(`.hero p`),d),T=[...document.querySelectorAll(`.hero .cta .pill`)].map(e=>_(e,d)).filter(Boolean),E=C?C.fs:60,D=()=>{let e=[...y(C,.8,.21),...y(w,1,.42)];T.length&&e.push({x0:Math.min(...T.map(e=>e.x0)),x1:Math.max(...T.map(e=>e.x1)),y0:Math.min(...T.map(e=>e.y0)),y1:Math.max(...T.map(e=>e.y1))}),e.sort((e,t)=>e.y0-t.y0);let t=Math.min(...e.map(e=>e.x0));for(let n=0;n<e.length;n++)e[n].x0=t,e[n+1]&&(e[n].y1=Math.max(e[n].y1,e[n+1].y0));let n=e.map(e=>e.x1);return e.forEach((e,t)=>{let r=Math.max(-1e9,...n.slice(0,t)),i=Math.max(-1e9,...n.slice(t+1));e.x1=Math.max(e.x1,Math.min(r,i))}),e},O=e.textBox,k=e=>[O.x0-e,O.y0-e,O.x1+e,O.y1+e],A=null;if(r===1){let e=D();m(`b`,1,`blur(${(.3*E).toFixed(1)}px)`,()=>{for(let t of e)v(t,.5*E,.5*E)},k(1.7*E)),m(`r`,1,b,()=>{g(C,.045*E),g(w,.045*E);for(let e of T)v(e,4)},k(.3*E))}else if(r===2){let e=D(),t=.3*E;m(`r`,1,`blur(${((t-.16*E)/.95).toFixed(1)}px) brightness(0.62) contrast(12)`,()=>{for(let n of e)v(n,t,0)},k(1.2*E))}else if(r===3){let t=D(),n=Math.min(e.W/1536,e.H/864);A={x0:t[0].x0-18*n,y0:t[0].y0-9*n,x1:Math.max(...t.map(e=>e.x1))+22*n,y1:t[t.length-1].y1+12*n},m(`r`,1,b,()=>v(A,0,12*n),k(40*n))}else r===4?(m(`b`,1,null,()=>{let e=O.x1*1.3,t=(a-O.y0)*1.55;u.save(),u.translate(0,a),u.scale(e,t);let n=u.createRadialGradient(0,0,0,0,0,1);n.addColorStop(0,p(`b`,1)),n.addColorStop(.6,p(`b`,1)),n.addColorStop(.8,p(`b`,.45)),n.addColorStop(1,`#000`),u.fillStyle=n,u.fillRect(0,-1,1,1),u.restore()},[0,0,i,a]),m(`r`,1,b,()=>{g(C,.045*E),g(w,.045*E);for(let e of T)v(e,4)},k(.3*E))):(n&&m(`r`,.74,b,()=>{let e=t?1.09:.325;g(C,e*E),w&&g(w,e*w.fs);for(let e of T)v(e,24)},k(1.3*E)),m(`r`,1,b,()=>{C&&g(C,x(C)),w&&g(w,x(w));for(let e of T)v(e,8)},k(.5*E)));let j=c.getImageData(0,0,i,a).data;return{canvas:s,W:i,H:a,at:(e,t)=>{let n=Math.round(e),r=Math.round(t);if(n<0||r<0||n>=i||r>=a)return 0;let o=(r*i+n)*4;return Math.max(j[o],j[o+1],j[o+2])/255},card:A}}function re(e,t,n){let r=e.W,i=e.H,a=(e,n)=>{e.font=`700 ${n}px ${t}`;try{e.letterSpacing=`${(-.045*n).toFixed(2)}px`}catch{}},o=(e=>{let t=document.createElement(`canvas`);t.width=640,t.height=280;let n=t.getContext(`2d`,{willReadFrequently:!0});a(n,e),n.lineJoin=`round`,n.lineWidth=e*.022;let r=e*1.1;n.fillText(`SAI`,e*.2,r),n.strokeText(`SAI`,e*.2,r);let i=n.getImageData(0,0,t.width,t.height).data,o=t.width,s=0,c=t.height,l=0;for(let e=0;e<t.height;e++)for(let n=0;n<t.width;n++)i[(e*t.width+n)*4+3]>127&&(n<o&&(o=n),n>s&&(s=n),e<c&&(c=e),e>l&&(l=e));return{w:s-o+1,h:l-c+1,offX:o-e*.2,offTop:r-c}})(200),s=(o.w+.32999999999999996*o.h)/200,c=o.h/200,l,u,d=1;if(e.narrow){l=e.termBottom+14;let t=Math.max(60,e.h1Top-26-l);u=Math.min((e.x1-e.x0)*1/s,t*.8/c)}else{l=e.navBottom+24;let t=i-22-l,n=(r-e.pad*.6-e.pad*.6)/s,a=t/c;u=Math.min(n,a),a<n&&(d=Math.min(1.16,n/a))}let f=u/200,p=o.h*f,m=o.w*f*d,h=.21*p*d,g=.12*p*d,_=m+g+h,v=(r-_)/2;e.narrow&&(l+=Math.max(0,(e.h1Top-26-l-p)*.42));let y=l+p,b=l+o.offTop*f,C=document.createElement(`canvas`);C.width=Math.ceil(r),C.height=Math.ceil(Math.max(i,y+4));let w=C.getContext(`2d`,{willReadFrequently:!0});a(w,u),w.fillStyle=`#000`,w.strokeStyle=`#000`,w.lineJoin=`round`,w.lineWidth=u*.022,w.setTransform(d,0,0,1,v,0),w.fillText(`SAI`,-o.offX*f,b),w.strokeText(`SAI`,-o.offX*f,b),w.setTransform(1,0,0,1,0,0);let T=w.getImageData(0,0,C.width,C.height).data,E=C.width,D=C.height,O=(e,t)=>{let n=Math.round(e),r=Math.round(t);return n>=0&&r>=0&&n<E&&r<D&&T[(r*E+n)*4+3]>=128},k=e.narrow?Math.max(2.4,p/46):Math.max(3.2,p/80),ne=k*.866,re=j(e,1,1,.1,16),ie=(t,n)=>1-S(-4,34,Math.min(A(e.head,t,n),A(e.text,t,n))),M=v-k,N=l-k,P=Math.ceil((m+2*k)/k)+1,ae=Math.ceil((p+2*k)/ne)+1,F=[],I=new Float32Array(P).fill(-1);for(let e=0;e<ae;e++){let t=N+(e+.5)*ne,r=(t-l)/p,i=te(r);for(let a=0;a<P;a++){let o=M+(a+.5+(e&1)*.5)*k;if(!O(o,t))continue;r>I[a]&&(I[a]=r);let s=ie(o,t),c=Math.max(i,ee*s)*re(o,t),l=.45*x(a,e)+.55*n();if(l>c+.08)continue;let u=k*(.42+.42*S(.12,1,c))*(.94+.12*n());F.push({x:o,y:t,s:u,d0:c,th:l,yn:r,kind:0,pale:s})}}let oe=Math.min(i-30,e.cornerTop-22),se=j(e,0,26,0,10);for(let e=0;e<P;e++){if(I[e]<.55)continue;let t=+(n()<.5)+ +(n()<.22)+ +(n()<.08);for(let r=0;r<t;r++){let t=y+(1+Math.floor(-Math.log(1-n()*.999)*(p*.1)/k))*k,r=M+(e+.5+(n()-.5)*7)*k;t>oe||n()>se(r,t)||F.push({x:r,y:t,s:k*.5,d0:2,th:0,yn:1+(t-y)/p,kind:1})}}let ce=Math.round(P*.3);for(let e=0;e<ce;e++){let e=v+n()*m,t=l+p*(.55+n()*.6)+n()*n()*p*.3;t>oe||O(e,t)||n()>se(e,t)||F.push({x:e,y:t,s:k*(.38+.2*n()),d0:2,th:0,yn:1+(t-y)/p,kind:1})}let L=[],R=k,z=v+m+g,B=Math.max(2,Math.round(h/R)),le=e.narrow?p:p*.86,V=Math.max(4,Math.round(le/R));for(let e=0;e<V;e++)for(let t=0;t<B;t++){let n=z+(t+.5)*R,r=l+(e+.5)*R;re(n,r)<.5||L.push({x:n,y:r,s:R*1.3,d0:2,th:0,yn:(e+.5)/V,kind:2})}return{black:F,indigo:L,p:k,capH:p,capTop:l,base:y,bbox:{x:v,y:l,w:_,h:p,base:y},bar:{x:z,y:l,w:B*R,h:V*R}}}function ie(e,t){let n=C[t.key],r=e.W,i=e.H,a=Math.max(r/t.w,i/t.h)*(1+1e-6),o=t.w*a,s=t.h*a,c=Math.min(0,Math.max(r-o,r/2-n.cx*o)),l=Math.min(0,i-8-n.feet*s,e.textBox.y0-6-n.low*s),u=e.navBottom+4-n.roof*s;return{ox:c,oy:Math.max(i-s,Math.min(l<0?Math.max(l,u):0,0,i-8-n.feet*s)),dw:o,dh:s,sc:a,M:n,tight:l<u-.5}}function M(e,t,n,r){let i=e.narrow?2.2:2.6,a=0,o=0;for(let t=0;t<e.H;t+=12)for(let i=0;i<e.W;i+=12){let e=Math.floor((i-r.ox)/r.sc),s=Math.floor((t-r.oy)/r.sc);if(e<0||s<0||e>=n.w||s>=n.h)continue;let c=s*n.w+e;a+=n.acc[c]?1:+(n.ink[c]>.02),o++}let s=o?a/o:.5,c=Math.max(i,Math.sqrt(s*1.6*e.W*e.H/95e3));return Math.max(2,Math.round(c*t))/t}function N(e,t,n,r){let{W:i,H:a}=e,o=ie(e,n),{ox:s,oy:c,sc:l}=o,u=M(e,t,n,o),d=Math.ceil(i/u),f=Math.ceil(a/u),p=n.w,m=n.h,h=n.ink,g=n.acc,_=[];for(let e=0;e<f;e++){let t=(e+.5)*u,n=Math.max(0,Math.floor((t-u/2-c)/l)),i=Math.min(m,Math.max(Math.floor((t-u/2-c)/l)+1,Math.ceil((t+u/2-c)/l)));if(!(i<=n))for(let e=0;e<d;e++){let a=(e+.5)*u,o=Math.max(0,Math.floor((a-u/2-s)/l)),c=Math.min(p,Math.max(Math.floor((a-u/2-s)/l)+1,Math.ceil((a+u/2-s)/l)));if(c<=o)continue;let d=0,f=0,m=0,v=0;for(let e=n;e<i;e++)for(let t=o;t<c;t++){let n=e*p+t;d++,g[n]===1?m++:g[n]===2?v++:f+=h[n]}if(!d)continue;let y=r?r.at(a,t):0;if(y>=.999)continue;let b=1-y;if((m+v)/d>.45){let e=m>=v;_.push({x:a,y:t,s:u*1.42*b,cls:2,r:e?61/255:200/255,g:e?59/255:242/255,b:e?243/255:90/255,blue:e,wm:y});continue}let x=f/d;if(x<.05)continue;let S=u*Math.min(1.45,1.13*Math.sqrt(x)*(1+.28*x*x))*b;S<.45||_.push({x:a,y:t,s:S,cls:0,r:.043,g:.047,b:.063,blue:!1,wm:y})}}return{dots:_,p:u,box:{x:s,y:c,w:o.dw,h:o.dh},place:o}}function P(e,t,n,r,i){let a=Math.max(e.length,t.length);if(!a)return{a:[],b:[],N:0};let o=(e,t)=>{let n=e.slice();for(;n.length<a;){let r=e[Math.floor(i()*e.length)];n.push({...r,s:0,kind:t,hidden:!0})}return n},s=o(e,3).map(e=>({o:e,k:n(e)+i()*.04})),c=o(t,0).map(e=>({o:e,k:r(e)+i()*.04}));return s.sort((e,t)=>e.k-t.k),c.sort((e,t)=>e.k-t.k),{a:s.map(e=>e.o),b:c.map(e=>e.o),N:a}}function ae(e,t,n,r,i){let a=b(20260417),o=re(e,n,a),s=r?N(e,t,r,i):null,c=s?s.dots:o.black.concat(o.indigo).map(e=>({x:e.x,y:e.y,s:e.s,cls:0,r:.04,g:.05,b:.06,blue:!1,wm:0})),l=o.bbox,u=e.W,d=e.H,f=c.filter(e=>e.blue),p=c.filter(e=>!e.blue),m=f.length>o.indigo.length*.5,h=e=>(e.x-l.x)/l.w+.08*Math.min(1.4,(e.y-l.y)/l.h),g=e=>e.x/u+.08*(e.y/d),_,v;if(m){let e=P(o.black,p,h,g,a),t=P(o.indigo,f,e=>(e.y-o.bar.y)/o.bar.h+.1*(e.x-o.bar.x)/o.bar.w,e=>e.y/d+.05*e.x/u,a);_=e.a.concat(t.a),v=e.b.concat(t.b)}else{let e=P(o.black.concat(o.indigo),c,h,g,a);_=e.a,v=e.b}let y=_.length,x={N:y,pA:o.p,pB:s?s.p:o.p,capH:o.capH,capTop:o.capTop,base:o.base,bar:o.bar,wbox:l,pbox:s?s.box:null,place:s?s.place:null,pos:new Float32Array(y*3),aB:new Float32Array(y*4),aC:new Float32Array(y*4),aS:new Float32Array(y*4),aD:new Float32Array(y*4),aH:new Float32Array(y*4),counts:{sai:o.black.length+o.indigo.length,pano:c.length}};for(let e=0;e<y;e++){let t=_[e],n=v[e],r=a(),i=a(),o=a();x.pos[e*3]=t.x,x.pos[e*3+1]=t.y,x.pos[e*3+2]=t.hidden?0:t.s,x.aB[e*4]=n.x,x.aB[e*4+1]=n.y,x.aB[e*4+2]=n.hidden?0:n.s,x.aB[e*4+3]=n.cls,x.aC[e*4]=n.r,x.aC[e*4+1]=n.g,x.aC[e*4+2]=n.b,x.aC[e*4+3]=0,x.aS[e*4]=r,x.aS[e*4+1]=i,x.aS[e*4+2]=o,x.aS[e*4+3]=t.th;let s=t.hidden?3:t.kind,c=Math.min(1.25,t.yn),u=.25+.34*Math.min(1,Math.max(0,(t.x-l.x)/l.w))+.24*r+.24*(1-Math.min(1,c))+(s===1?.18:0);x.aD[e*4]=t.d0,x.aD[e*4+1]=t.yn,x.aD[e*4+2]=u,x.aD[e*4+3]=s,x.aH[e*4]=0,x.aH[e*4+1]=0,x.aH[e*4+2]=t.pale||0,x.aH[e*4+3]=n.wm||0}return x}var F=document.documentElement,I=document.getElementById(`stage`),oe=document.querySelector(`[data-hero-clip]`)||document.querySelector(`.next h2`),se=document.querySelector(`[data-hero-cover]`),ce=document.querySelector(`.hero`),L=new URLSearchParams(location.search),R=e=>L.has(e)&&L.get(e)!==``&&isFinite(+L.get(e))?+L.get(e):null,z={t:R(`t`),mx:R(`mx`),my:R(`my`),morph:R(`morph`),scroll:R(`scroll`),lit:R(`lit`),open:R(`open`)};z.lit!==null&&z.morph===null&&(z.morph=1);var B=Object.values(z).some(e=>e!==null),le=L.has(`perf`),V=L.has(`rec`),ue=e=>Math.min(1,Math.max(0,e)),de=e=>(e=ue(e),e*e*(3-2*e)),H=(L.get(`lv`)||``).split(`,`).map(Number),fe=H.length===2&&H.every(e=>isFinite(e))?H:T,U=[`std`,`wide`].includes(L.get(`art`))?L.get(`art`):null,pe=R(`widefrom`)??2.3,me=3,he=[0,1,2,3,4].includes(R(`halo`))?R(`halo`):1;he===3&&F.classList.add(`halo-card`);var ge=12,_e=5,ve=2,ye=.9,be=16,xe=()=>U||(window.innerWidth>760&&window.innerWidth/window.innerHeight>=pe?`wide`:`std`),W=new Map;function Se(e){return W.has(e)||W.set(e,O(`/saii-preview/assets/dots/${w[e]}`,e).catch(()=>null)),W.get(e)}var G=(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||L.has(`reduced`))&&!B&&!L.has(`rec`);B&&F.classList.add(`frozen`);var K;try{if(!document.createElement(`canvas`).getContext(`webgl2`))throw Error(`no webgl2`);K=new g({antialias:!1,alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!0,powerPreference:`high-performance`})}catch{K=null}K||F.classList.add(`no-webgl`);var q=`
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
`,Ce=`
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
  uniform vec2 uOpen; // opening assembly running (x), its start time (y): the dots start as loose dust, not as the wordmark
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
    bool open = uOpen.x > 0.5;
    bool isBar = kind > 1.5 && kind < 2.5 && !open;
    // ---- opening: every dot starts loose as fine drifting dust, scattered well away from its place (a faint
    // hint of the campus stays in the dust, and the paths stay short, so they never clot in the middle; two
    // in five visible, the rest appear in flight), then the ring sweep from the centre carries it home
    if (open) {
      A = mix(Bp, vec2(h1(s1 * 517.3 + s2 * 91.7 + 3.1), h1(s2 * 311.9 + s3 * 57.1 + 7.7)) * vec2(uW, uH), 0.6);
      A += vec2(sin(t * 0.6 + s3 * 30.0), cos(t * 0.5 + s1 * 30.0)) * 10.0 * uMotion;
      sA = h1(s3 * 733.1 + s1 * 19.3) < 0.4 ? (0.9 + 1.1 * s2) * smoothstep(0.0, 0.3, t - uOpen.y) : 0.0;
    }

    // ---- morph: a ring sweep from the click, timed by where each dot sits in the campus drawing, so the
    // drawing fills in as one closed front (no patches) and dissolves the same way on the way back
    float Tc = uMorph.z + length(Bp - uMorph.xy) / SPEED + s1 * 0.12;
    float Tp = uPrev.z + length(Bp - uPrev.xy) / SPEED + s1 * 0.12;
    float m0 = stageM(uPrev, 1.0 - uPrev.w, Tp, min(Tc, uMT));
    float m = stageM(uMorph, m0, Tc, uMT);
    float arc = (m > 0.0 && m < 1.0) ? sin(PI * m) : 0.0;
    vec2 dir = Bp - A;
    // (the opening flies nearly straight: its many short paths would bunch into a swirl)
    float sw = open ? 0.25 : 1.0;
    vec2 pos = mix(A, Bp, m) + (vec2(-dir.y, dir.x) * (s3 - 0.5) * 0.24 + vec2((s1 - 0.5) * 36.0, -(16.0 + 46.0 * s2))) * arc * sw;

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
    if (open) vis = 1.0;

    float pale = open ? 0.0 : aH.z * (1.0 - smoothstep(0.0, 0.5, m));   // SAI watermark under the text block
    // in flight the dots thin out to a fine dust, so crossing paths never clot into a dark mass
    float size = mix(sA * vis * (1.0 - 0.18 * pale), sB, smoothstep(0.15, 0.85, m)) * (1.0 - (open ? 0.75 : 0.5) * arc);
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
    if (!open && kind < 0.5 && yn > 0.7 && d0 > th && h1(s1 * 913.0 + s2 * 77.0) < 0.006 && m < 0.01 && t > 3.0 && uMotion > 0.5) {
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
  }`,we=`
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
  }`,Te=`void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,Ee=`
  uniform sampler2D tArt, tMask;
  uniform vec2 uRes, uArtPx, uMaskPx;
  uniform vec4 uBox, uLv;
  uniform float uDpr, uAcc, uClipY, uPaperL, uShift;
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
    // soft zone of the text mask (blue): the ink threshold rises, so stipple dots shrink and drop out
    float e = texture(tMask, P / uMaskPx).b;
    float acc0 = accentOf(c);
    float acc = acc0 * (1.0 - smoothstep(0.25, 0.8, e));
    float ink = smoothstep(uLv.x + 0.62 * e, uLv.y + 0.62 * e, 1.0 - dot(c, LUMA) / uPaperL) * (1.0 - acc0) * (1.0 - smoothstep(0.8, 1.0, e));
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
  #endif`;function J(){let g=Math.min(window.devicePixelRatio||1,2);K.setPixelRatio(g),K.setClearColor(0,0),K.setSize(window.innerWidth,window.innerHeight),I.appendChild(K.domElement);let b=new p,x=new _(0,1,1,0,-1,1),S=.05,ee=.4,te=[244/255,244/255,246/255],C=new u(new Uint8Array([255,255,255,255]),1,1);C.needsUpdate=!0;let w={uRes:{value:new r(1,1)},uDpr:{value:g},uPitch:{value:new r(4,3)},uTime:{value:0},uMT:{value:0},uEntry:{value:0},uAcc:{value:0},uOpen:{value:new r(0,-99)},uScroll:{value:0},uClipY:{value:1e9},uH:{value:800},uW:{value:1200},uMotion:{value:+!G},uBarT:{value:1.55},uBarDrop:{value:600},uOvs:{value:10},uMorph:{value:new y(0,0,-99,0)},uPrev:{value:new y(0,0,-99,0)},uPtr:{value:new y(-1e4,-1e4,0,60)},uWave:{value:new s(0,0,-99)},uInk:{value:new s(11/255,12/255,16/255)},uIndigo:{value:new s(61/255,59/255,243/255)},uLime:{value:new s(200/255,242/255,90/255)},uPaper:{value:new s(...te)},uPaleMix:{value:R(`pale`)??.8},uFloor:{value:1e9},uPtrV:{value:0},tArt:{value:C},uArtPx:{value:new r(1,1)},uBox:{value:new y(0,0,1,1)},uLv:{value:new y(fe[0],fe[1],0,0)},uPaperL:{value:.97},uShift:{value:0},tMask:{value:C},uMaskPx:{value:new r(1,1)},uTouch:{value:Array.from({length:8},()=>new y(0,0,0,0))},uHead:{value:new y(-1e4,-1e4,0,110)},uFx:{value:0},uFxBox:{value:new y(1,1,0,0)}},T=new i({uniforms:w,vertexShader:Ce,fragmentShader:we,depthTest:!1,depthWrite:!1,transparent:!0,blending:1}),E=new i({uniforms:w,vertexShader:Te,fragmentShader:Ee,depthTest:!1,depthWrite:!1,transparent:!0,blending:1});T.toneMapped=E.toneMapped=!1;let D=new i({uniforms:w,vertexShader:Te,fragmentShader:Ee,defines:{BAKE:1},depthTest:!1,depthWrite:!1,blending:0});D.toneMapped=!1;let O=new p,A=new v(new n(2,2),D);A.frustumCulled=!1,O.add(A);let j=null;w.tInk={value:C};function re(){let n=w.uRes.value;j&&j.width===n.x&&j.height===n.y||(j&&j.dispose(),j=new e(n.x,n.y,{minFilter:t,magFilter:t,generateMipmaps:!1,depthBuffer:!1}),j.texture.colorSpace=``),K.setRenderTarget(j),K.render(O,x),K.setRenderTarget(null),w.tInk.value=j.texture}let M=new f,N=new o(M,T),P=new v(new n(2,2),E);N.frustumCulled=P.frustumCulled=!1,P.renderOrder=0,N.renderOrder=1,P.visible=!1,b.add(P,N);let H=null,U=null,pe=null,W={t0:performance.now(),t:0,last:0,entryDone:!0,opening:!1,openT:-99,cur:[0,0,-99,0],prev:[0,0,-99,0],curEnd:-99,prevEnd:-99,wave:[0,0,-99],litStart:1e9,offAt:-99,offFrom:0,ptr:{x:-1e4,y:-1e4,tx:-1e4,ty:-1e4,amt:0,active:!1,v:0},scroll:0,scrollS:0,interacted:!1,autoDone:!1,drawKey:``,skipped:0,drawn:0,partial:0},q=[1,2,3].includes(R(`fx`))?R(`fx`):me,J=[],Y={emit:null,head:0,rect:null,key:``,live:!1,prevRect:null,prevKey:``},X=null,De=`system-ui, sans-serif`,Z=null,Oe=new Map;function ke(e){if(!Oe.has(e.key)){let t=new a(e.img);t.flipY=!1,t.colorSpace=``,t.magFilter=d,t.minFilter=c,t.generateMipmaps=!0,t.wrapS=t.wrapT=m,t.needsUpdate=!0,Oe.set(e.key,t)}return Oe.get(e.key)}function Ae(){let e=xe();X&&X.key!==e&&Se(e).then(e=>{e&&xe()===e.key&&X!==e&&(X=e,Ae(),(B||G)&&$())}),U=k();let t=X?ie(U,X):null,n=ne(U,!!t&&t.oy+t.M.low*t.dh-U.textBox.y0>.05*U.H,!X||X.key!==`wide`&&!t.tight,he);if(n.card){pe||(pe=document.createElement(`div`),pe.className=`halo-card-frame`,document.querySelector(`.ui`).prepend(pe));let e=n.card;pe.style.cssText=`left:${e.x0.toFixed(1)}px;top:${e.y0.toFixed(1)}px;width:${(e.x1-e.x0).toFixed(1)}px;height:${(e.y1-e.y0).toFixed(1)}px;border-radius:${(12*Math.min(U.W/1536,U.H/864)).toFixed(1)}px`}H=ae(U,g,De,X,n),Z&&Z.dispose(),Z=new l(n.canvas),Z.flipY=!1,Z.colorSpace=``,Z.generateMipmaps=!1,Z.minFilter=Z.magFilter=d,w.tMask.value=Z,w.uMaskPx.value.set(n.W,n.H);let i=H.place;I.dataset.layout=JSON.stringify({W:U.W,H:U.H,N:H.N,...H.counts,pA:+H.pA.toFixed(2),pB:+H.pB.toFixed(2),capH:Math.round(H.capH),art:X?X.key:null,family:De,box:i?[i.ox,i.oy,i.dw,i.dh].map(Math.round):null,text:[U.textBox.x0,U.textBox.y0,U.textBox.x1,U.textBox.y1].map(Math.round),nav:Math.round(U.navBottom)});let a=M;M=new f;let o={position:new h(H.pos,3),aB:new h(H.aB,4),aC:new h(H.aC,4),aS:new h(H.aS,4),aD:new h(H.aD,4),aH:new h(H.aH,4)};for(let[e,t]of Object.entries(o))M.setAttribute(e,t);M.setDrawRange(0,H.N),N.geometry=M,a.dispose(),K.setSize(U.W,U.H);let s=K.getDrawingBufferSize(new r),c=w;if(c.uRes.value.copy(s),c.uDpr.value=s.x/U.W,c.uPitch.value.set(H.pA,H.pB),c.uH.value=U.H,c.uW.value=U.W,c.uBarDrop.value=H.bar.y+H.bar.h+60,c.uOvs.value=H.capH*.03,i&&X){c.tArt.value=ke(X),c.uArtPx.value.set(X.w,X.h),c.uBox.value.set(i.ox,i.oy,i.dw,i.dh),c.uPaperL.value=X.paperL;let[e,t,n]=i.M.grid,r=e*i.sc,a=e=>(e%r+r)%r;I.style.backgroundSize=`${r.toFixed(3)}px ${r.toFixed(3)}px`,I.style.backgroundPosition=`${(a(i.ox+t*i.sc)-.5).toFixed(2)}px ${(a(i.oy+n*i.sc)-.5).toFixed(2)}px`,re()}W.drawKey=``,J.length=0}let je=(e,t)=>Math.max(Math.hypot(e,t),Math.hypot(U.W-e,t),Math.hypot(e,U.H-t),Math.hypot(U.W-e,U.H-t))/1100+.12+1.05,Me=()=>[H.wbox.x+H.wbox.w/2,H.wbox.y+H.wbox.h*.45],Ne=e=>W.cur[3]>.5?de((e-W.litStart)/1):W.offFrom*(1-ue((e-W.offAt)/.4)),Pe=.12;function Fe(e){let t=U.W*.5,n=U.H*.48;W.opening=!0,W.openT=e,W.prev=[0,0,-99,0],W.prevEnd=-99,W.cur=[t,n,e+Pe,1],W.curEnd=e+Pe+je(t,n),W.wave=[0,0,-99],W.litStart=W.curEnd+.25,F.classList.add(`scene`),Ve()}function Ie(){W.opening=!1,W.cur=[U.W/2,U.H/2,-99,1],W.prev=[0,0,-99,0],W.curEnd=W.prevEnd=-99,W.wave=[0,0,-99],W.litStart=-99,W.offAt=-99,W.offFrom=0,F.classList.add(`scene`)}function Le(e,t,n){if(W.opening&&n<W.curEnd+.1||(W.opening=!1,n<W.prevEnd&&n<W.curEnd))return!1;let r=W.cur[3]>.5?0:1;return r||(W.offFrom=Ne(n),W.offAt=n),W.prev=W.cur,W.prevEnd=W.curEnd,W.cur=[e,t,n,r],W.curEnd=n+je(e,t),W.wave=[e,t,n],r===1&&(W.litStart=W.curEnd+.25),F.classList.toggle(`scene`,!!r),Ve(),!0}let Re=!G&&!B&&!V&&!L.has(`noauto`),ze=0,Be=()=>(performance.now()-W.t0)/1e3;function Ve(e){if(!Re)return;clearTimeout(ze);let t=W.cur[3]>.5?ge:_e,n=e??Math.max(0,W.curEnd-Be()+t)*1e3;ze=setTimeout(He,n)}function He(){let e=(performance.now()-(W.movedAt||0))/1e3;if(document.hidden||mt||W.scroll>.02||!H||Be()<W.curEnd)return Ve(500);if(W.ptr.active&&e<ve)return Ve((ve-e)*1e3+50);let[t,n]=W.cur[3]>.5?Me():[U.W*.5,U.H*.48];Le(t,n,Be())||Ve(500)}let Ue=e=>e&&e.closest&&e.closest(`a, button, .top, [data-hero-ignore]`),We=e=>e&&e.closest&&e.closest(`[data-hero-ignore]`),Ge=()=>V||B&&z.mx!==null,Ke=null;window.addEventListener(`pointermove`,e=>{Ge()||(We(e.target)?W.ptr.active=!1:(e.pointerType!==`touch`||Ke)&&(W.ptr.tx=e.clientX,W.ptr.ty=e.clientY,W.ptr.active=!0,W.movedAt=performance.now()))},{passive:!0}),window.addEventListener(`pointerdown`,e=>{Ke={x:e.clientX,y:e.clientY},e.pointerType===`touch`&&!Ge()&&!We(e.target)&&(W.ptr.tx=e.clientX,W.ptr.ty=e.clientY,W.ptr.active=!0)},{passive:!0});let qe=e=>{e.pointerType===`touch`&&!Ge()&&(W.ptr.active=!1),Ke=null};window.addEventListener(`pointerup`,qe,{passive:!0}),window.addEventListener(`pointercancel`,qe,{passive:!0});let Je=()=>{Ge()||(W.ptr.active=!1)};document.addEventListener(`pointerleave`,Je),F.addEventListener(`mouseleave`,Je),window.addEventListener(`blur`,Je),window.addEventListener(`click`,e=>{if(!(!H||Ue(e.target)||B||V)){if(W.interacted=!0,G){let t=W.cur[3]>.5?0:1;W.opening=!1,W.cur=[e.clientX,e.clientY,-99,t],W.prev=[0,0,-99,1-t],W.curEnd=W.prevEnd=-99,W.litStart=-99,W.offAt=-99,W.offFrom=0,F.classList.toggle(`scene`,!!t),$()}else Le(e.clientX,e.clientY,W.t)}});let Ye=()=>{z.scroll===null&&(W.scroll=window.scrollY/window.innerHeight)};window.addEventListener(`scroll`,()=>{V||mt||(Ye(),G&&$())},{passive:!0});let Xe=0,Ze=window.innerWidth,Qe=window.innerHeight;window.addEventListener(`resize`,()=>{clearTimeout(Xe);let e=()=>{let e=window.innerWidth,t=window.innerHeight;(e!==Ze||t!==Qe)&&(Ze=e,Qe=t,W.entryDone=!0,Ae(),(G||B)&&$())};B?e():Xe=setTimeout(e,140)});function $e(e,t,n,r){let i=w;i.uTime.value=e,i.uMT.value=t,i.uMorph.value.fromArray(W.cur),i.uPrev.value.fromArray(W.prev),i.uWave.value.fromArray(W.wave),i.uEntry.value=+(!W.entryDone&&e<3.4),i.uOpen.value.set(+!!W.opening,W.openT);let a=W.ptr;if(n<=0)a.x=a.tx,a.y=a.ty,a.amt=+!!a.active;else{a.amt<.02&&a.active&&(a.x=a.tx,a.y=a.ty);let e=1-Math.exp(-n*16),t=a.x,r=a.y;a.x+=(a.tx-a.x)*e,a.y+=(a.ty-a.y)*e;let i=a.amt>.02?Math.min(1,Math.hypot(a.x-t,a.y-r)/n/700):0;a.v+=(i-a.v)*(1-Math.exp(-n*6)),a.amt+=(+!!a.active-a.amt)*(1-Math.exp(-n*7)),!a.active&&a.amt<.002&&(a.amt=0),a.v<.004&&(a.v=0)}let o=W.cur[3]>.5&&P.visible?Math.max(90,Math.min(160,U.W*.075)):Math.max(46,Math.min(92,U.W*.052));i.uPtr.value.set(a.x,a.y,G?0:a.amt,o),i.uPtrV.value=n<=0?R(`pv`)??0:a.v;let s=G?0:W.scrollS;i.uScroll.value=s,i.uClipY.value=s>5e-4&&oe?oe.getBoundingClientRect().top-36:1e9,i.uShift.value=z.scroll===null?window.scrollY:z.scroll*window.innerHeight,i.uAcc.value=r;let c=W.cur[3]>.5;P.visible=!!(X&&H&&H.place)&&(c?t>W.cur[2]+1.17+S:W.prev[3]>.5&&t<W.curEnd);let l=P.visible&&c&&t>=W.curEnd+S+ee+.02&&t>=W.prevEnd&&s<5e-4&&t-W.wave[2]>2.4;N.visible=!l,et(e,n)}function et(e,t){let n=w,r=W.ptr,i=!G&&!!H&&W.cur[3]>.5&&P.visible;n.uFx.value=i?q:0;let a=U?Math.max(80,Math.min(130,U.W*.06)):100,o=i&&r.active;if(t<=0){if(Y.head=+!!o,J.length=0,o&&L.has(`trail`))for(let t=0;t<8;t++){let n=t/7;J.push({x:r.tx-300*(1-n),y:r.ty+60*(1-n)*(1-n),t:e-.62*(1-n)-.03,s:1})}}else{if(Y.head+=(+!!o-Y.head)*(1-Math.exp(-t*10)),Math.abs(Y.head-+!!o)<.004&&(Y.head=+!!o),o){let n=Y.emit,i=n?Math.hypot(r.tx-n.x,r.ty-n.y):0;if(!n)Y.emit={x:r.tx,y:r.ty};else if(i>=be){let a=Math.min(4,Math.floor(i/be));for(let o=1;o<=a;o++){let s=o/a;J.push({x:n.x+(r.tx-n.x)*s,y:n.y+(r.ty-n.y)*s,t:e-t*(1-s),s:Math.min(1,.45+i/a/50)})}Y.emit={x:r.tx,y:r.ty}}}else Y.emit=null;for(;J.length&&(e-J[0].t>ye||J.length>8);)J.shift()}i||(J.length=0),n.uHead.value.set(r.tx,r.ty,q>=2?Y.head:0,a);let s=1e9,c=1e9,l=-1e9,u=-1e9,d=(e,t,n)=>{s=Math.min(s,e-n),c=Math.min(c,t-n),l=Math.max(l,e+n),u=Math.max(u,t+n)};for(let t=0;t<8;t++){let r=J[t],i=n.uTouch.value[t];if(!r){i.set(0,0,0,0);continue}let o=Math.max(0,e-r.t);i.set(r.x,r.y,o,r.s),d(r.x,r.y,Math.max(q===2?0:6+150*o+3*(10+16*o),q>=2?a*.8:0)+6)}q>=2&&Y.head>0&&d(r.tx,r.ty,a+4),Y.rect=l>s?[s,c,l,u]:null,Y.rect?n.uFxBox.value.set(s,c,l,u):n.uFxBox.value.set(1,1,0,0),Y.live=J.length>0||Y.head>0&&Y.head<1,Y.key=Y.rect?`${Math.round(r.tx)},${Math.round(r.ty)},${Math.round(Y.head*255)},${J.length}`:``}let Q=0,tt=0,nt=0,rt=null,it=0,at=0;(le||L.has(`bench`))&&(rt=document.createElement(`div`),rt.className=`perf`,rt.style.cssText=`position:fixed;left:50%;top:70px;z-index:9;font:12px Geist Mono,monospace;background:#fff;color:#000;padding:2px 6px`,document.body.appendChild(rt));function ot(){let e=z.t===null?6:z.t,t=e,n=0;if(W.prev=[0,0,-99,0],W.cur=[0,0,-99,0],W.wave=[0,0,-99],W.opening=!1,z.open!==null){let e=U.W*.5,r=U.H*.48,i=je(e,r);W.opening=!0,W.openT=-10,W.cur=[e,r,0,1],W.curEnd=i,W.prevEnd=-99,t=z.open>=1?i+10:z.open*(i+S+ee),n=z.lit===null?ue(t-i-.25):ue(z.lit),F.classList.add(`scene`)}else if(z.morph!==null){let[e,r]=Me(),i=je(e,r);W.cur=[e,r,0,1],W.curEnd=i,W.prevEnd=-99,W.wave=z.morph>=1?[0,0,-99]:[e,r,0],t=z.morph>=1?i+10:z.morph*(i+S+ee),z.lit!==null&&(n=ue(z.lit)),F.classList.toggle(`scene`,z.morph>=.5)}return{t:e,mt:t,acc:n}}function st(){if((z.mx!==null||z.my!==null)&&(W.ptr.tx=(z.mx??.5)*U.W,W.ptr.ty=(z.my??.5)*U.H,W.ptr.active=!0),z.scroll!==null){W.scroll=W.scrollS=z.scroll;let e=document.querySelector(`.ui`);e.dataset.shift=z.scroll*window.innerHeight,e.style.transform=`translateY(${-z.scroll*window.innerHeight}px)`}}function ct(){K.render(b,x),W.drawn++}function lt(e){let t=Math.max(0,Math.floor(e[0])),n=Math.max(0,Math.floor(e[1])),r=Math.min(U.W,Math.ceil(e[2])),i=Math.min(U.H,Math.ceil(e[3]));r<=t||i<=n||(K.setScissorTest(!0),K.setScissor(t,U.H-i,r-t,i-n),K.render(b,x),K.setScissorTest(!1),W.partial++)}let ut=(e,t)=>e?t?[Math.min(e[0],t[0]),Math.min(e[1],t[1]),Math.max(e[2],t[2]),Math.max(e[3],t[3])]:e:t;function dt(){let e=!0;if(N.visible)W.drawKey=``,ct();else{let t=w,n=[Math.round(t.uAcc.value*500),t.uRes.value.x,t.uRes.value.y,t.uBox.value.x,t.uBox.value.y,t.tArt.value.id].join(`,`);n===W.drawKey?Y.live||Y.key!==Y.prevKey?lt(ut(Y.prevRect,Y.rect)||[0,0,0,0]):(W.skipped++,e=!1):(W.drawKey=n,ct())}return Y.prevRect=Y.rect,Y.prevKey=Y.key,e}function $(){if(B){st();let{t:e,mt:t,acc:n}=ot();W.t=e,W.entryDone=e>=3.4,$e(e,t,0,n)}else G&&(W.t=99,$e(99,99,0,+(W.cur[3]>.5)));ct()}function ft(e){if(!ht()){Q=0;return}Q=requestAnimationFrame(ft);let t=(e-W.t0)/1e3,n=Math.min(1/30,Math.max(0,t-W.last)),r=t-W.last;W.last=t,W.t=t,W.scrollS+=(W.scroll-W.scrollS)*(1-Math.exp(-n*9)),Math.abs(W.scroll-W.scrollS)<2e-4&&(W.scrollS=W.scroll);let i=performance.now();$e(t,t,n,Ne(t));let a=dt();W.frame1||(W.frame1=!0,St(`frame1`)),a&&le&&(tt+=performance.now()-i,it+=r,nt++,at=Math.max(at,r),nt>=60&&(rt.textContent=`${H.N} dots / cpu ${(tt/nt).toFixed(2)} ms / ${(nt/it).toFixed(0)} fps / worst ${(at*1e3).toFixed(0)} ms / dots ${+!!N.visible} drawing ${+!!P.visible} skipped ${W.skipped}`,tt=it=at=0,nt=0))}let pt=!1,mt=!1,ht=()=>pt&&!document.hidden&&!mt,gt=()=>{!Q&&ht()&&(W.last=(performance.now()-W.t0)/1e3,W.drawKey=``,Q=requestAnimationFrame(ft))},_t=()=>{Q&&cancelAnimationFrame(Q),Q=0};document.addEventListener(`visibilitychange`,()=>{B||G||(document.hidden?_t():gt())}),se&&ce&&new IntersectionObserver(([e])=>{mt=!e.isIntersecting,I.style.visibility=mt?`hidden`:``,mt?(_t(),W.scrollS=Math.max(W.scrollS,W.scroll)):(V||Ye(),gt())},{rootMargin:`-1px 0px`}).observe(ce);function vt(){let e=K.getContext(),t=new Uint8Array(4),n=(n,r,i,a)=>{W.cur=[U.W/2,U.H/2,-60,r],W.prev=[0,0,-99,1-r],W.curEnd=-50,W.prevEnd=-99,W.wave=[0,0,-99],W.ptr.tx=U.W*.3,W.ptr.ty=U.H*.4,W.ptr.active=i,W.ptr.v=.5,J.length=0,Y.emit=null,W.drawKey=``,W.opening=!1;let o=5;for(let e=0;e<10;e++)o+=1/60,W.ptr.tx+=6,$e(o,50+o,1/60,r),ct();dt(),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,t);let s=performance.now(),c=0;for(let n=0;n<60;n++){if(o+=1/60,W.ptr.tx+=6,$e(o,50+o,1/60,r),a===`full`)ct();else{let e=ut(Y.prevRect,Y.rect);e&&!N.visible&&(c+=(e[2]-e[0])*(e[3]-e[1])),dt()}e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,t)}let l=(performance.now()-s)/60,u=a===`full`?``:`, ${(100*c/60/(U.W*U.H)).toFixed(0)}% of the screen`;return`${n} ${l.toFixed(2)} ms (dots ${N.visible?`on`:`off`}${u})`},r=`${H.N} dots, fx ${q}: ${n(`SAI`,0,!0,`full`)}, ${n(`campus pointer frame, whole screen (before)`,1,!0,`full`)}, ${n(`campus pointer frame, cursor rectangle (now)`,1,!0,`loop`)} [still frames are skipped]`;W.cur=[0,0,-99,0],W.prev=[0,0,-99,0],W.ptr.active=!1,J.length=0,W.drawKey=``,I.dataset.bench=r,rt&&(rt.textContent=r),console.info(`[dots bench]`,r)}function yt(){let e=K.getContext(),t=document.querySelector(`.hero p`),n=document.createRange();n.selectNodeContents(t);let r=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,i=(e,t,n)=>.2126*r(e)+.7152*r(t)+.0722*r(n),a=getComputedStyle(t).color.match(/[\d.]+/g).map(Number),o=w.uDpr.value,s=[];for(let t of n.getClientRects()){let n=Math.round(t.left*o),r=Math.round(t.width*o),c=Math.round(t.height*o),l=Math.round(w.uRes.value.y-t.bottom*o),u=new Uint8Array(r*c*4);e.readPixels(n,l,r,c,e.RGBA,e.UNSIGNED_BYTE,u);for(let e=0;e<u.length;e+=4){let t=u[e+3]/255,n=i(...[0,1,2].map(n=>u[e+n]/255+(1-t)*te[n])),r=i(a[0]/255,a[1]/255,a[2]/255);s.push((Math.max(n,r)+.05)/(Math.min(n,r)+.05))}}s.sort((e,t)=>e-t);let c=e=>s[Math.min(s.length-1,Math.floor(e*s.length))];return{min:+c(0).toFixed(2),p02:+c(.02).toFixed(2),median:+c(.5).toFixed(2)}}function bt(){let e=document.querySelector(`.ui`),t=document.createElement(`style`);t.textContent=`.rec-cursor,.rec-ring{position:fixed;left:0;top:0;z-index:50;pointer-events:none;opacity:0}.rec-cursor{width:30px;height:30px;transform-origin:4px 3px;filter:drop-shadow(0 2px 2.5px rgba(11,12,16,.38)) drop-shadow(0 0 1px rgba(11,12,16,.25))}.rec-ring{width:48px;height:48px;border-radius:50%;border:2px solid #3D3BF3;box-shadow:0 0 0 1.5px rgba(255,255,255,.8),inset 0 0 0 1.5px rgba(255,255,255,.8)}`,document.head.appendChild(t);let n=document.createElement(`div`);n.className=`rec-ring`;let r=document.createElement(`div`);r.className=`rec-cursor`,r.innerHTML=`<svg width="30" height="30" viewBox="0 0 30 30"><path d="M4 3 L4 23.5 L9.2 18.6 L13 26.6 L16.9 24.9 L13.2 17 L20.6 17 Z" fill="#fff" stroke="#0B0C10" stroke-width="1.7" stroke-linejoin="round"/></svg>`,document.body.append(n,r);let i=null,a=-99,o=0,s=0,c=()=>new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e)));return{async prepare(){await Promise.all([`700 200px "Geist"`,`700 60px "Geist"`,`500 17px "Geist"`].map(e=>document.fonts.load(e))),await document.fonts.ready;let e=await Se(xe());return e&&(X=e),document.fonts.check(`700 100px "Geist"`)&&(De=Ct),Ae(),W.entryDone=!1,W.cur=[0,0,-99,0],W.prev=[0,0,-99,0],W.litStart=1e9,await c(),{layout:I.dataset.layout,geist:document.fonts.check(`700 60px "Geist"`)}},frame(t){let l=t.t,u=i===null?0:1/30;i=l,W.t=l,W.last=l,W.ptr.tx=t.x,W.ptr.ty=t.y,W.ptr.active=!!t.active,t.click&&(W.interacted=!0,Le(t.x,t.y,l),a=l,o=t.x,s=t.y);let d=t.scroll||0;W.scroll=d,W.scrollS+=(d-W.scrollS)*(u?1-Math.exp(-u*9):1),e.style.transform=d?`translateY(${(-d*U.H).toFixed(2)}px)`:``,$e(l,l,u,Ne(l)),w.uShift.value=d*U.H,ct();let f=l-a,p=f>=0&&f<.28?1-.14*Math.sin(Math.PI*f/.28):1;r.style.opacity=t.cursor??0,r.style.transform=`translate(${(t.x-4).toFixed(2)}px, ${(t.y-3).toFixed(2)}px) scale(${p.toFixed(3)})`;let m=f/.7;if(m>=0&&m<1){let e=1-(1-m)**3;n.style.opacity=((1-m)*.95).toFixed(3),n.style.transform=`translate(${(o-24).toFixed(2)}px, ${(s-24).toFixed(2)}px) scale(${(.35+1.5*e).toFixed(3)})`}else n.style.opacity=0;return c()}}}let xt=e=>new Promise(t=>setTimeout(t,e)),St=e=>{try{performance.mark(`dots:`+e)}catch{}};St(`boot`);let Ct=`"Geist", system-ui, sans-serif`,wt=Promise.race([document.fonts.load(`700 200px "Geist"`).then(e=>e&&e.length?Ct:null).catch(()=>null),xt(2600).then(()=>null)]);wt.then(()=>St(`font`));let Tt=Se(xe());Tt.then(()=>St(`art`));let Et=Promise.race([Tt,xt(B||V?15e3:3e3).then(()=>null)]),Dt=Promise.race([Promise.all([document.fonts.load(`700 60px "Geist"`),document.fonts.load(`500 20px "Geist"`)]).then(()=>document.fonts.ready).catch(()=>null),xt(1500)]);Dt.then(()=>St(`layoutFonts`));let Ot=()=>{if(!H)return;let e=!1;De!==Ct&&document.fonts.check(`700 100px "Geist"`)&&(De=Ct,e=!0),k().sig!==U.sig&&(e=!0),e&&(Ae(),(B||G)&&$())};document.fonts.addEventListener?.(`loadingdone`,Ot),Promise.all([wt,Et,Dt]).then(([e,t])=>{if(De=e||`"Arial Black", "Helvetica Neue", Arial, system-ui, sans-serif`,X=t,t||Tt.then(e=>{e&&!X&&(X=e,Ae(),(B||G)&&$())}),St(`ready`),Ae(),St(`built`),window.__dots={uniforms:w,S:W,points:N,artMesh:P,contrast:yt,renderOnce:$,fxs:Y,touches:J,FX:q,get F(){return H},get L(){return U},get art(){return X}},V)window.__dotsRec=bt();else if(!B&&(G||L.has(`noauto`))&&Ie(),B||G){$();let e=()=>{Ot(),$()};setTimeout(e,120),setTimeout(e,600),setTimeout(e,1500)}else L.has(`bench`)&&Tt.then(()=>setTimeout(()=>{X&&vt()},400)),W.t0=performance.now(),W.last=0,L.has(`noauto`)||Fe(0),pt=!0,ht()&&(Q=requestAnimationFrame(ft)),R(`autoclick`)!==null&&setTimeout(()=>{W.interacted=!0;let[e,t]=Me();Le(e,t,W.t)},R(`autoclick`)*1e3)})}K&&J();