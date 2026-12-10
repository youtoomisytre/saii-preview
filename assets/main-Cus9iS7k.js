import{B as e,C as t,D as n,L as r,M as i,N as a,O as o,R as s,_ as c,a as l,c as u,g as d,i as f,j as p,o as m,r as h,t as g,w as _,x as v,z as y}from"./three.module-Cmqr3Ik7.js";function b(e){return function(){e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function x(e,t){let n=0;for(let r=0;r<3;r++){let i=e>>r&1,a=t>>r&1;n|=((i^a)<<1|a)<<2*(2-r)}return(n+.5)/64}var S=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},ee=.5;function te(e){return 1.12-.88*Math.max(0,e)**1.9}var C={std:{feet:.8,roof:.119,low:.735,cx:.5,grid:[44.8,20.8,37],pcx:.545,proof:.225},wide:{feet:.86,roof:.19,low:.76,cx:0,grid:[45.4,22,24]}},w={wide:`s3w-day.jpg`,std:`s3-day.jpg`},T=[.14,.5];function E(e,t,n,r){let i=Math.min(1,Math.max(0,1-(.299*e+.587*t+.114*n)/r));return S(T[0],T[1],i)}function ne(e,t,n){let r=Math.max(e,t,n);return S(.17,.3,r-Math.min(e,t,n))*S(.55,.78,r)}async function D(e,t){let n=new Image;n.decoding=`async`,n.src=e,await n.decode();let r=n.naturalWidth,i=n.naturalHeight,a=document.createElement(`canvas`);a.width=r,a.height=i;let o=a.getContext(`2d`,{willReadFrequently:!0});o.drawImage(n,0,0);let s=o.getImageData(0,0,r,i).data,c=[],l=[],u=[],d=Math.round(i*.05);for(let e=0;e<d;e+=2)for(let t=0;t<r;t+=3){let n=(e*r+t)*4;s[n]+s[n+1]+s[n+2]>600&&(c.push(s[n]),l.push(s[n+1]),u.push(s[n+2]))}let f=e=>(e.sort((e,t)=>e-t),e.length?e[e.length>>1]:242),p=[f(c),f(l),f(u)].map(e=>e/255),m=.299*p[0]+.587*p[1]+.114*p[2],h=new Float32Array(r*i),g=new Uint8Array(r*i);for(let e=0,t=0;e<r*i;e++,t+=4){let n=s[t]/255,r=s[t+1]/255,i=s[t+2]/255,a=ne(n,r,i);a>.5?g[e]=i>n?1:2:h[e]=E(n,r,i,m)*(1-a)}return{key:t,w:r,h:i,img:n,paper:p,paperL:m,ink:h,acc:g}}var O=()=>window.innerWidth<=760;function re(){let e=window.innerWidth,t=O(),n=t&&document.getElementById(`stage`),r=n&&n.clientHeight||window.innerHeight,i=t,a=document.querySelector(`.ui`),o=parseFloat(a.dataset.shift)||0,s=document.querySelector(`.hero h1`).getBoundingClientRect().top+window.scrollY+o,c=document.querySelector(`.top .logo`),l=c?c.getBoundingClientRect().left:24,u=0,d=[],f=(e,t,n,r,i=0)=>{t.width>0&&t.height>0&&e.push({x0:t.left-n,y0:t.top+i-r,x1:t.right+n,y1:t.bottom+i+r})};for(let e of document.querySelectorAll(`.top .logo, .top .nav a`)){let t=e.getBoundingClientRect();t.height>0&&(u=Math.max(u,t.bottom),f(d,t,2,0))}let p=[],m=[],h=[],g=window.scrollY+o;for(let[e,t]of[[`.hero h1`,p],[`.hero p`,m]]){let n=document.createRange();n.selectNodeContents(document.querySelector(e));for(let e of n.getClientRects())f(t,e,4,-2,g)}for(let e of document.querySelectorAll(`.hero .cta .pill`))f(h,e.getBoundingClientRect(),2,2,g);let _=m.concat(h),v=p.concat(_),y=v.length?v.reduce((e,t)=>({x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}),{x0:1e9,y0:1e9,x1:-1e9,y1:-1e9}):{x0:0,y0:r,x1:0,y1:r},b=[e,r,...[...p,..._,...d].map(e=>`${Math.round(e.x0)},${Math.round(e.y0)},${Math.round(e.x1)},${Math.round(e.y1)}`)].join(`|`),x=null;if(t){let e=Math.max(216,y.y0-12);x={y0:56,y1:e,fade:Math.min(96,Math.max(56,.2*(e-56)))}}return{W:e,H:r,narrow:i,phone:t,zone:x,pad:l,x0:l,x1:e-l,navBottom:u,termBottom:u,cornerTop:x?x.y1:r,h1Top:s,head:p,text:_,textP:m,textCta:h,nav:d,textBox:y,labels:[],trLabel:null,sy:g,sig:b}}function k(e,t,n){let r=1e9;for(let i of e){let e=Math.max(i.x0-t,0,t-i.x1),a=Math.max(i.y0-n,0,n-i.y1),o;o=e===0&&a===0?-Math.min(t-i.x0,i.x1-t,n-i.y0,i.y1-n):Math.hypot(e,a),o<r&&(r=o)}return r}function A(e,t,n,r,i,a=t){return(o,s)=>{let c=a+(1-a)*S(-2,n,k(e.head,o,s)),l=t+(1-t)*S(-2,n*.6,k(e.text,o,s)),u=e.labels.length?r+(1-r)*S(-2,i,k(e.labels,o,s)):1;return Math.min(c,l,u)}}function ie(e,t=!1,n=!0,r=0){let i=Math.ceil(e.W),a=Math.ceil(e.H),o=()=>{let e=document.createElement(`canvas`);return e.width=i,e.height=a,e},s=o(),c=s.getContext(`2d`,{willReadFrequently:!0});c.fillStyle=`#000`,c.fillRect(0,0,i,a);let l=o(),u=l.getContext(`2d`,{willReadFrequently:!0});u.lineJoin=`round`;let d=e.sy,f={r:[1,0,0],g:[0,1,0],b:[0,0,1]},p=(e,t)=>`rgb(${f[e].map(e=>Math.round(255*t*e)).join(`,`)})`,m=(e,t,n,r,o)=>{let s=Math.max(0,Math.floor(o[0])),d=Math.max(0,Math.floor(o[1])),f=Math.min(i,Math.ceil(o[2]))-s,m=Math.min(a,Math.ceil(o[3]))-d;f<=0||m<=0||(u.globalCompositeOperation=`source-over`,u.fillStyle=`#000`,u.fillRect(s,d,f,m),u.fillStyle=u.strokeStyle=p(e,t),r(p(e,t)),c.globalCompositeOperation=`lighten`,c.filter=n||`none`,c.drawImage(l,s,d,f,m,s,d,f,m),c.filter=`none`)},h=(e,t)=>{if(!e)return null;let n=getComputedStyle(e),r={fs:parseFloat(n.fontSize),font:`${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,ls:n.letterSpacing===`normal`?`0px`:n.letterSpacing,words:[]};u.font=r.font;try{u.letterSpacing=r.ls}catch{}let i=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let e=i.nextNode();e;e=i.nextNode()){let n=/\S+/g,i;for(;i=n.exec(e.textContent);){let n=document.createRange();n.setStart(e,i.index),n.setEnd(e,i.index+i[0].length);let a=n.getClientRects()[0];if(!a||a.width<=0)continue;let o=u.measureText(i[0]).fontBoundingBoxAscent??r.fs*.9;r.words.push([i[0],a.left,a.top+t+o,a.right])}}return r},g=(e,t)=>{if(e){u.font=e.font;try{u.letterSpacing=e.ls}catch{}u.lineWidth=2*t;for(let[n,r,i]of e.words)t>0&&u.strokeText(n,r,i),u.fillText(n,r,i)}},_=(e,t)=>{let n=e.getBoundingClientRect();return n.width>0?{x0:n.left,y0:n.top+t,x1:n.right,y1:n.bottom+t}:null},v=(e,t,n=(e.y1-e.y0)/2+t)=>{e&&(u.beginPath(),u.roundRect(e.x0-t,e.y0-t,e.x1-e.x0+2*t,e.y1-e.y0+2*t,Math.max(0,n)),u.fill())},y=(e,t,n)=>{let r=[];if(!e)return r;for(let[,i,a,o]of e.words){let s=r.find(t=>Math.abs(t.base-a)<e.fs*.3);s||r.push(s={base:a,x0:i,x1:o,y0:a-t*e.fs,y1:a+n*e.fs}),s.x0=Math.min(s.x0,i),s.x1=Math.max(s.x1,o)}return r},b=`blur(0.7px)`,x=e=>1.9*(1.2+.075*e.fs),S=[...document.querySelectorAll(`.top .nav a:not(.pill)`)].map(e=>h(e,0)),ee=document.querySelector(`.top .logo`),te=h(ee,0);m(`g`,1,b,()=>{for(let e of S)g(e,x(e));te&&g(te,x(te));for(let e of document.querySelectorAll(`.top .nav .pill, .top .menu-btn`)){let t=_(e,0);t&&v(t,8)}let e=ee&&ee.querySelector(`i`);e&&v(_(e,0),7)},[0,0,i,e.navBottom+40]);let C=h(document.querySelector(`.hero h1`),d),w=h(document.querySelector(`.hero p`),d),T=[...document.querySelectorAll(`.hero .cta .pill`)].map(e=>_(e,d)).filter(Boolean),E=C?C.fs:60,ne=()=>{let e=[...y(C,.8,.21),...y(w,1,.42)];T.length&&e.push({x0:Math.min(...T.map(e=>e.x0)),x1:Math.max(...T.map(e=>e.x1)),y0:Math.min(...T.map(e=>e.y0)),y1:Math.max(...T.map(e=>e.y1))}),e.sort((e,t)=>e.y0-t.y0);let t=Math.min(...e.map(e=>e.x0));for(let n=0;n<e.length;n++)e[n].x0=t,e[n+1]&&(e[n].y1=Math.max(e[n].y1,e[n+1].y0));let n=e.map(e=>e.x1);return e.forEach((e,t)=>{let r=Math.max(-1e9,...n.slice(0,t)),i=Math.max(-1e9,...n.slice(t+1));e.x1=Math.max(e.x1,Math.min(r,i))}),e},D=e.textBox,O=e=>[D.x0-e,D.y0-e,D.x1+e,D.y1+e],re=null;if(e.phone&&e.zone){let{y1:t,fade:n}=e.zone;m(`b`,1,null,()=>{let e=u.createLinearGradient(0,t-n,0,t);e.addColorStop(0,`#000`),e.addColorStop(.55,p(`b`,.5)),e.addColorStop(1,p(`b`,1)),u.fillStyle=e,u.fillRect(0,t-n,i,n+1),u.fillStyle=p(`b`,1),u.fillRect(0,t,i,a-t)},[0,t-n,i,a]),m(`r`,1,b,()=>{g(C,.045*E),g(w,.045*E);for(let e of T)v(e,4)},O(.3*E))}else if(r===1){let e=ne();m(`b`,1,`blur(${(.3*E).toFixed(1)}px)`,()=>{for(let t of e)v(t,.5*E,.5*E)},O(1.7*E)),m(`r`,1,b,()=>{g(C,.045*E),g(w,.045*E);for(let e of T)v(e,4)},O(.3*E))}else if(r===2){let e=ne(),t=.3*E;m(`r`,1,`blur(${((t-.16*E)/.95).toFixed(1)}px) brightness(0.62) contrast(12)`,()=>{for(let n of e)v(n,t,0)},O(1.2*E))}else if(r===3){let t=ne(),n=Math.min(e.W/1536,e.H/864);re={x0:t[0].x0-18*n,y0:t[0].y0-9*n,x1:Math.max(...t.map(e=>e.x1))+22*n,y1:t[t.length-1].y1+12*n},m(`r`,1,b,()=>v(re,0,12*n),O(40*n))}else r===4?(m(`b`,1,null,()=>{let e=D.x1*1.3,t=(a-D.y0)*1.55;u.save(),u.translate(0,a),u.scale(e,t);let n=u.createRadialGradient(0,0,0,0,0,1);n.addColorStop(0,p(`b`,1)),n.addColorStop(.6,p(`b`,1)),n.addColorStop(.8,p(`b`,.45)),n.addColorStop(1,`#000`),u.fillStyle=n,u.fillRect(0,-1,1,1),u.restore()},[0,0,i,a]),m(`r`,1,b,()=>{g(C,.045*E),g(w,.045*E);for(let e of T)v(e,4)},O(.3*E))):(n&&m(`r`,.74,b,()=>{let e=t?1.09:.325;g(C,e*E),w&&g(w,e*w.fs);for(let e of T)v(e,24)},O(1.3*E)),m(`r`,1,b,()=>{C&&g(C,x(C)),w&&g(w,x(w));for(let e of T)v(e,8)},O(.5*E)));let k=c.getImageData(0,0,i,a).data;return{canvas:s,W:i,H:a,at:(e,t)=>{let n=Math.round(e),r=Math.round(t);if(n<0||r<0||n>=i||r>=a)return 0;let o=(r*i+n)*4;return Math.max(k[o],k[o+1],k[o+2])/255},card:re}}function ae(e,t,n){let r=e.W,i=e.H,a=(e,n)=>{e.font=`700 ${n}px ${t}`;try{e.letterSpacing=`${(-.045*n).toFixed(2)}px`}catch{}},o=(e=>{let t=document.createElement(`canvas`);t.width=640,t.height=280;let n=t.getContext(`2d`,{willReadFrequently:!0});a(n,e),n.lineJoin=`round`,n.lineWidth=e*.022;let r=e*1.1;n.fillText(`SAI`,e*.2,r),n.strokeText(`SAI`,e*.2,r);let i=n.getImageData(0,0,t.width,t.height).data,o=t.width,s=0,c=t.height,l=0;for(let e=0;e<t.height;e++)for(let n=0;n<t.width;n++)i[(e*t.width+n)*4+3]>127&&(n<o&&(o=n),n>s&&(s=n),e<c&&(c=e),e>l&&(l=e));return{w:s-o+1,h:l-c+1,offX:o-e*.2,offTop:r-c}})(200),s=(o.w+.32999999999999996*o.h)/200,c=o.h/200,l,u,d=1;if(e.narrow){l=e.zone?e.zone.y0+16:e.termBottom+14;let t=Math.max(60,(e.zone?e.zone.y1-.5*e.zone.fade+26:e.h1Top)-26-l);u=Math.min((e.x1-e.x0)*1/s,t*.8/c)}else{l=e.navBottom+24;let t=i-22-l,n=(r-e.pad*.6-e.pad*.6)/s,a=t/c;u=Math.min(n,a),a<n&&(d=Math.min(1.16,n/a))}let f=u/200,p=o.h*f,m=o.w*f*d,h=.21*p*d,g=.12*p*d,_=m+g+h,v=(r-_)/2;e.narrow&&(l+=Math.max(0,((e.zone?e.zone.y1-.5*e.zone.fade:e.h1Top-26)-l-p)*(e.zone?.5:.42)));let y=l+p,b=l+o.offTop*f,C=document.createElement(`canvas`);C.width=Math.ceil(r),C.height=Math.ceil(Math.max(i,y+4));let w=C.getContext(`2d`,{willReadFrequently:!0});a(w,u),w.fillStyle=`#000`,w.strokeStyle=`#000`,w.lineJoin=`round`,w.lineWidth=u*.022,w.setTransform(d,0,0,1,v,0),w.fillText(`SAI`,-o.offX*f,b),w.strokeText(`SAI`,-o.offX*f,b),w.setTransform(1,0,0,1,0,0);let T=w.getImageData(0,0,C.width,C.height).data,E=C.width,ne=C.height,D=(e,t)=>{let n=Math.round(e),r=Math.round(t);return n>=0&&r>=0&&n<E&&r<ne&&T[(r*E+n)*4+3]>=128},O=e.narrow?Math.max(2.4,p/46):Math.max(3.2,p/80),re=O*.866,ie=A(e,1,1,.1,16),ae=(t,n)=>1-S(-4,34,Math.min(k(e.head,t,n),k(e.text,t,n))),oe=v-O,j=l-O,M=Math.ceil((m+2*O)/O)+1,N=Math.ceil((p+2*O)/re)+1,se=[],P=new Float32Array(M).fill(-1);for(let e=0;e<N;e++){let t=j+(e+.5)*re,r=(t-l)/p,i=te(r);for(let a=0;a<M;a++){let o=oe+(a+.5+(e&1)*.5)*O;if(!D(o,t))continue;r>P[a]&&(P[a]=r);let s=ae(o,t),c=Math.max(i,ee*s)*ie(o,t),l=.45*x(a,e)+.55*n();if(l>c+.08)continue;let u=O*(.42+.42*S(.12,1,c))*(.94+.12*n());se.push({x:o,y:t,s:u,d0:c,th:l,yn:r,kind:0,pale:s})}}let F=Math.min(i-30,e.cornerTop-22),ce=A(e,0,26,0,10);for(let e=0;e<M;e++){if(P[e]<.55)continue;let t=+(n()<.5)+ +(n()<.22)+ +(n()<.08);for(let r=0;r<t;r++){let t=y+(1+Math.floor(-Math.log(1-n()*.999)*(p*.1)/O))*O,r=oe+(e+.5+(n()-.5)*7)*O;t>F||n()>ce(r,t)||se.push({x:r,y:t,s:O*.5,d0:2,th:0,yn:1+(t-y)/p,kind:1})}}let le=Math.round(M*.3);for(let e=0;e<le;e++){let e=v+n()*m,t=l+p*(.55+n()*.6)+n()*n()*p*.3;t>F||D(e,t)||n()>ce(e,t)||se.push({x:e,y:t,s:O*(.38+.2*n()),d0:2,th:0,yn:1+(t-y)/p,kind:1})}let ue=[],I=O,L=v+m+g,R=Math.max(2,Math.round(h/I)),z=e.narrow?p:p*.86,B=Math.max(4,Math.round(z/I));for(let e=0;e<B;e++)for(let t=0;t<R;t++){let n=L+(t+.5)*I,r=l+(e+.5)*I;ie(n,r)<.5||ue.push({x:n,y:r,s:I*1.3,d0:2,th:0,yn:(e+.5)/B,kind:2})}return{black:se,indigo:ue,p:O,capH:p,capTop:l,base:y,bbox:{x:v,y:l,w:_,h:p,base:y},bar:{x:L,y:l,w:R*I,h:B*I}}}function oe(e,t){let n=C[t.key],r=e.W,i=e.H;if(e.phone&&e.zone){let i=e.zone.y0+10,a=e.zone.y1-.6*e.zone.fade,o=n.proof??n.roof,s=Math.max(r/t.w,Math.min(r/(.38*t.w),Math.max(120,a-i)/(n.feet-o)/t.h))*(1+1e-6),c=t.w*s,l=t.h*s;return{ox:Math.min(0,Math.max(r-c,r/2-(n.pcx??n.cx)*c)),oy:a-n.feet*l,dw:c,dh:l,sc:s,M:n,tight:!1}}let a=Math.max(r/t.w,i/t.h)*(1+1e-6),o=t.w*a,s=t.h*a,c=Math.min(0,Math.max(r-o,r/2-n.cx*o)),l=Math.min(0,i-8-n.feet*s,e.textBox.y0-6-n.low*s),u=e.navBottom+4-n.roof*s;return{ox:c,oy:Math.max(i-s,Math.min(l<0?Math.max(l,u):0,0,i-8-n.feet*s)),dw:o,dh:s,sc:a,M:n,tight:l<u-.5}}function j(e,t,n,r){let i=e.phone?2.4:e.narrow?2.2:2.6,a=0,o=0;for(let t=0;t<e.H;t+=12)for(let i=0;i<e.W;i+=12){let e=Math.floor((i-r.ox)/r.sc),s=Math.floor((t-r.oy)/r.sc);if(e<0||s<0||e>=n.w||s>=n.h)continue;let c=s*n.w+e;a+=n.acc[c]?1:+(n.ink[c]>.02),o++}let s=o?a/o:.5,c=Math.max(i,Math.sqrt(s*1.6*e.W*e.H/95e3));return Math.max(2,Math.round(c*t))/t}function M(e,t,n,r){let{W:i,H:a}=e,o=oe(e,n),{ox:s,oy:c,sc:l}=o,u=j(e,t,n,o),d=Math.ceil(i/u),f=Math.ceil(a/u),p=n.w,m=n.h,h=n.ink,g=n.acc,_=[];for(let e=0;e<f;e++){let t=(e+.5)*u,n=Math.max(0,Math.floor((t-u/2-c)/l)),i=Math.min(m,Math.max(Math.floor((t-u/2-c)/l)+1,Math.ceil((t+u/2-c)/l)));if(!(i<=n))for(let e=0;e<d;e++){let a=(e+.5)*u,o=Math.max(0,Math.floor((a-u/2-s)/l)),c=Math.min(p,Math.max(Math.floor((a-u/2-s)/l)+1,Math.ceil((a+u/2-s)/l)));if(c<=o)continue;let d=0,f=0,m=0,v=0;for(let e=n;e<i;e++)for(let t=o;t<c;t++){let n=e*p+t;d++,g[n]===1?m++:g[n]===2?v++:f+=h[n]}if(!d)continue;let y=r?r.at(a,t):0;if(y>=.999)continue;let b=1-y;if((m+v)/d>.45){let e=m>=v;_.push({x:a,y:t,s:u*1.42*b,cls:2,r:e?61/255:200/255,g:e?59/255:242/255,b:e?243/255:90/255,blue:e,wm:y});continue}let x=f/d;if(x<.05)continue;let S=u*Math.min(1.45,1.13*Math.sqrt(x)*(1+.28*x*x))*b;S<.45||_.push({x:a,y:t,s:S,cls:0,r:.043,g:.047,b:.063,blue:!1,wm:y})}}return{dots:_,p:u,box:{x:s,y:c,w:o.dw,h:o.dh},place:o}}function N(e,t,n,r,i){let a=Math.max(e.length,t.length);if(!a)return{a:[],b:[],N:0};let o=(e,t)=>{let n=e.slice();for(;n.length<a;){let r=e[Math.floor(i()*e.length)];n.push({...r,s:0,kind:t,hidden:!0})}return n},s=o(e,3).map(e=>({o:e,k:n(e)+i()*.04})),c=o(t,0).map(e=>({o:e,k:r(e)+i()*.04}));return s.sort((e,t)=>e.k-t.k),c.sort((e,t)=>e.k-t.k),{a:s.map(e=>e.o),b:c.map(e=>e.o),N:a}}function se(e,t,n,r,i){let a=b(20260417),o=ae(e,n,a),s=r?M(e,t,r,i):null,c=s?s.dots:o.black.concat(o.indigo).map(e=>({x:e.x,y:e.y,s:e.s,cls:0,r:.04,g:.05,b:.06,blue:!1,wm:0})),l=o.bbox,u=e.W,d=e.H,f=c.filter(e=>e.blue),p=c.filter(e=>!e.blue),m=f.length>o.indigo.length*.5,h=e=>(e.x-l.x)/l.w+.08*Math.min(1.4,(e.y-l.y)/l.h),g=e=>e.x/u+.08*(e.y/d),_,v;if(m){let e=N(o.black,p,h,g,a),t=N(o.indigo,f,e=>(e.y-o.bar.y)/o.bar.h+.1*(e.x-o.bar.x)/o.bar.w,e=>e.y/d+.05*e.x/u,a);_=e.a.concat(t.a),v=e.b.concat(t.b)}else{let e=N(o.black.concat(o.indigo),c,h,g,a);_=e.a,v=e.b}let y=_.length,x={N:y,pA:o.p,pB:s?s.p:o.p,capH:o.capH,capTop:o.capTop,base:o.base,bar:o.bar,wbox:l,pbox:s?s.box:null,place:s?s.place:null,pos:new Float32Array(y*3),aB:new Float32Array(y*4),aC:new Float32Array(y*4),aS:new Float32Array(y*4),aD:new Float32Array(y*4),aH:new Float32Array(y*4),counts:{sai:o.black.length+o.indigo.length,pano:c.length}};for(let e=0;e<y;e++){let t=_[e],n=v[e],r=a(),i=a(),o=a();x.pos[e*3]=t.x,x.pos[e*3+1]=t.y,x.pos[e*3+2]=t.hidden?0:t.s,x.aB[e*4]=n.x,x.aB[e*4+1]=n.y,x.aB[e*4+2]=n.hidden?0:n.s,x.aB[e*4+3]=n.cls,x.aC[e*4]=n.r,x.aC[e*4+1]=n.g,x.aC[e*4+2]=n.b,x.aC[e*4+3]=0,x.aS[e*4]=r,x.aS[e*4+1]=i,x.aS[e*4+2]=o,x.aS[e*4+3]=t.th;let s=t.hidden?3:t.kind,c=Math.min(1.25,t.yn),u=.25+.34*Math.min(1,Math.max(0,(t.x-l.x)/l.w))+.24*r+.24*(1-Math.min(1,c))+(s===1?.18:0);x.aD[e*4]=t.d0,x.aD[e*4+1]=t.yn,x.aD[e*4+2]=u,x.aD[e*4+3]=s,x.aH[e*4]=0,x.aH[e*4+1]=0,x.aH[e*4+2]=t.pale||0,x.aH[e*4+3]=n.wm||0}return x}var P=document.documentElement,F=document.getElementById(`stage`),ce=document.querySelector(`[data-hero-clip]`)||document.querySelector(`.next h2`),le=document.querySelector(`[data-hero-cover]`),ue=document.querySelector(`.hero`),I=document.querySelector(`.hero h1`),L=new URLSearchParams(location.search),R=e=>L.has(e)&&L.get(e)!==``&&isFinite(+L.get(e))?+L.get(e):null,z={t:R(`t`),mx:R(`mx`),my:R(`my`),morph:R(`morph`),scroll:R(`scroll`),lit:R(`lit`),open:R(`open`)};z.lit!==null&&z.morph===null&&(z.morph=1);var B=Object.values(z).some(e=>e!==null),de=L.has(`perf`),V=L.has(`rec`),fe=e=>Math.min(1,Math.max(0,e)),pe=e=>(e=fe(e),e*e*(3-2*e)),H=(L.get(`lv`)||``).split(`,`).map(Number),me=H.length===2&&H.every(e=>isFinite(e))?H:T,U=[`std`,`wide`].includes(L.get(`art`))?L.get(`art`):null,he=R(`widefrom`)??2.3,ge=3,_e=[0,1,2,3,4].includes(R(`halo`))?R(`halo`):1;_e===3&&P.classList.add(`halo-card`);var ve=12,ye=5,be=2,xe=.9,Se=16,Ce=()=>U||(window.innerWidth>760&&window.innerWidth/window.innerHeight>=he?`wide`:`std`),W=new Map;function we(e){return W.has(e)||W.set(e,D(`/saii-preview/assets/dots/${w[e]}`,e).catch(()=>null)),W.get(e)}var G=(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||L.has(`reduced`))&&!B&&!L.has(`rec`);B&&P.classList.add(`frozen`);var K;try{if(!document.createElement(`canvas`).getContext(`webgl2`))throw Error(`no webgl2`);K=new g({antialias:!1,alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!0,powerPreference:`high-performance`})}catch{K=null}K||P.classList.add(`no-webgl`);var q=`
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
`,Te=`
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
  }`,Ee=`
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
  }`,De=`void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,Oe=`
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
  #endif`;function J(){let g=Math.min(window.devicePixelRatio||1,2);K.setPixelRatio(g),K.setClearColor(0,0),K.setSize(window.innerWidth,window.innerHeight),F.appendChild(K.domElement);let b=new p,x=new _(0,1,1,0,-1,1),S=.05,ee=.4,te=[244/255,244/255,246/255],C=new u(new Uint8Array([255,255,255,255]),1,1);C.needsUpdate=!0;let w={uRes:{value:new r(1,1)},uDpr:{value:g},uPitch:{value:new r(4,3)},uTime:{value:0},uMT:{value:0},uEntry:{value:0},uAcc:{value:0},uOpen:{value:new r(0,-99)},uScroll:{value:0},uClipY:{value:1e9},uH:{value:800},uW:{value:1200},uMotion:{value:+!G},uBarT:{value:1.55},uBarDrop:{value:600},uOvs:{value:10},uMorph:{value:new y(0,0,-99,0)},uPrev:{value:new y(0,0,-99,0)},uPtr:{value:new y(-1e4,-1e4,0,60)},uWave:{value:new s(0,0,-99)},uInk:{value:new s(11/255,12/255,16/255)},uIndigo:{value:new s(61/255,59/255,243/255)},uLime:{value:new s(200/255,242/255,90/255)},uPaper:{value:new s(...te)},uPaleMix:{value:R(`pale`)??.8},uFloor:{value:1e9},uPtrV:{value:0},tArt:{value:C},uArtPx:{value:new r(1,1)},uBox:{value:new y(0,0,1,1)},uLv:{value:new y(me[0],me[1],0,0)},uPaperL:{value:.97},uShift:{value:0},tMask:{value:C},uMaskPx:{value:new r(1,1)},uTouch:{value:Array.from({length:8},()=>new y(0,0,0,0))},uHead:{value:new y(-1e4,-1e4,0,110)},uFx:{value:0},uFxBox:{value:new y(1,1,0,0)}},T=new i({uniforms:w,vertexShader:Te,fragmentShader:Ee,depthTest:!1,depthWrite:!1,transparent:!0,blending:1}),E=new i({uniforms:w,vertexShader:De,fragmentShader:Oe,depthTest:!1,depthWrite:!1,transparent:!0,blending:1});T.toneMapped=E.toneMapped=!1;let ne=new i({uniforms:w,vertexShader:De,fragmentShader:Oe,defines:{BAKE:1},depthTest:!1,depthWrite:!1,blending:0});ne.toneMapped=!1;let D=new p,k=new v(new n(2,2),ne);k.frustumCulled=!1,D.add(k);let A=null;w.tInk={value:C};function ae(){let n=w.uRes.value;A&&A.width===n.x&&A.height===n.y||(A&&A.dispose(),A=new e(n.x,n.y,{minFilter:t,magFilter:t,generateMipmaps:!1,depthBuffer:!1}),A.texture.colorSpace=``),K.setRenderTarget(A),K.render(D,x),K.setRenderTarget(null),w.tInk.value=A.texture}let j=new f,M=new o(j,T),N=new v(new n(2,2),E);M.frustumCulled=N.frustumCulled=!1,N.renderOrder=0,M.renderOrder=1,N.visible=!1,b.add(N,M);let H=null,U=null,he=null,W={t0:performance.now(),t:0,last:0,entryDone:!0,opening:!1,openT:-99,cur:[0,0,-99,0],prev:[0,0,-99,0],curEnd:-99,prevEnd:-99,wave:[0,0,-99],litStart:1e9,offAt:-99,offFrom:0,ptr:{x:-1e4,y:-1e4,tx:-1e4,ty:-1e4,amt:0,active:!1,v:0},scroll:0,scrollS:0,interacted:!1,autoDone:!1,drawKey:``,skipped:0,drawn:0,partial:0},q=[1,2,3].includes(R(`fx`))?R(`fx`):ge,J=[],Y={emit:null,head:0,rect:null,key:``,live:!1,prevRect:null,prevKey:``},X=null,ke=`system-ui, sans-serif`,Z=null,Ae=new Map;function je(e){if(!Ae.has(e.key)){let t=new a(e.img);t.flipY=!1,t.colorSpace=``,t.magFilter=d,t.minFilter=c,t.generateMipmaps=!0,t.wrapS=t.wrapT=m,t.needsUpdate=!0,Ae.set(e.key,t)}return Ae.get(e.key)}function Me(){let e=Ce();X&&X.key!==e&&we(e).then(e=>{e&&Ce()===e.key&&X!==e&&(X=e,Me(),(B||G)&&$())}),U=re();let t=X?oe(U,X):null,n=ie(U,!!t&&t.oy+t.M.low*t.dh-U.textBox.y0>.05*U.H,!X||X.key!==`wide`&&!t.tight,_e);if(n.card){he||(he=document.createElement(`div`),he.className=`halo-card-frame`,document.querySelector(`.ui`).prepend(he));let e=n.card;he.style.cssText=`left:${e.x0.toFixed(1)}px;top:${e.y0.toFixed(1)}px;width:${(e.x1-e.x0).toFixed(1)}px;height:${(e.y1-e.y0).toFixed(1)}px;border-radius:${(12*Math.min(U.W/1536,U.H/864)).toFixed(1)}px`}H=se(U,g,ke,X,n),Z&&Z.dispose(),Z=new l(n.canvas),Z.flipY=!1,Z.colorSpace=``,Z.generateMipmaps=!1,Z.minFilter=Z.magFilter=d,w.tMask.value=Z,w.uMaskPx.value.set(n.W,n.H);let i=H.place;F.dataset.layout=JSON.stringify({W:U.W,H:U.H,N:H.N,...H.counts,pA:+H.pA.toFixed(2),pB:+H.pB.toFixed(2),capH:Math.round(H.capH),art:X?X.key:null,family:ke,box:i?[i.ox,i.oy,i.dw,i.dh].map(Math.round):null,text:[U.textBox.x0,U.textBox.y0,U.textBox.x1,U.textBox.y1].map(Math.round),nav:Math.round(U.navBottom)});let a=j;j=new f;let o={position:new h(H.pos,3),aB:new h(H.aB,4),aC:new h(H.aC,4),aS:new h(H.aS,4),aD:new h(H.aD,4),aH:new h(H.aH,4)};for(let[e,t]of Object.entries(o))j.setAttribute(e,t);j.setDrawRange(0,H.N),M.geometry=j,a.dispose(),K.setSize(U.W,U.H);let s=K.getDrawingBufferSize(new r),c=w;if(c.uRes.value.copy(s),c.uDpr.value=s.x/U.W,c.uPitch.value.set(H.pA,H.pB),c.uH.value=U.H,c.uW.value=U.W,c.uBarDrop.value=H.bar.y+H.bar.h+60,c.uOvs.value=H.capH*.03,i&&X){c.tArt.value=je(X),c.uArtPx.value.set(X.w,X.h),c.uBox.value.set(i.ox,i.oy,i.dw,i.dh),c.uPaperL.value=X.paperL;let[e,t,n]=i.M.grid,r=e*i.sc,a=e=>(e%r+r)%r;F.style.backgroundSize=`${r.toFixed(3)}px ${r.toFixed(3)}px`,F.style.backgroundPosition=`${(a(i.ox+t*i.sc)-.5).toFixed(2)}px ${(a(i.oy+n*i.sc)-.5).toFixed(2)}px`,ae()}W.drawKey=``,J.length=0}let Ne=(e,t)=>{let n=U.zone?U.zone.y1:U.H;return Math.max(Math.hypot(e,t),Math.hypot(U.W-e,t),Math.hypot(e,n-t),Math.hypot(U.W-e,n-t))/1100+.12+1.05},Pe=()=>[H.wbox.x+H.wbox.w/2,H.wbox.y+H.wbox.h*.45],Fe=()=>U.zone?[U.W*.5,(U.zone.y0+U.zone.y1)*.5]:[U.W*.5,U.H*.48],Ie=e=>W.cur[3]>.5?pe((e-W.litStart)/1):W.offFrom*(1-fe((e-W.offAt)/.4)),Le=.12;function Re(e){let[t,n]=Fe();W.opening=!0,W.openT=e,W.prev=[0,0,-99,0],W.prevEnd=-99,W.cur=[t,n,e+Le,1],W.curEnd=e+Le+Ne(t,n),W.wave=[0,0,-99],W.litStart=W.curEnd+.25,P.classList.add(`scene`),We()}function ze(){W.opening=!1,W.cur=[U.W/2,U.H/2,-99,1],W.prev=[0,0,-99,0],W.curEnd=W.prevEnd=-99,W.wave=[0,0,-99],W.litStart=-99,W.offAt=-99,W.offFrom=0,P.classList.add(`scene`)}function Be(e,t,n){if(W.opening&&n<W.curEnd+.1||(W.opening=!1,n<W.prevEnd&&n<W.curEnd))return!1;let r=W.cur[3]>.5?0:1;return r||(W.offFrom=Ie(n),W.offAt=n),W.prev=W.cur,W.prevEnd=W.curEnd,W.cur=[e,t,n,r],W.curEnd=n+Ne(e,t),W.wave=[e,t,n],r===1&&(W.litStart=W.curEnd+.25),P.classList.toggle(`scene`,!!r),We(),!0}let Ve=!G&&!B&&!V&&!L.has(`noauto`),He=0,Ue=()=>(performance.now()-W.t0)/1e3;function We(e){if(!Ve)return;clearTimeout(He);let t=W.cur[3]>.5?ve:ye,n=e??Math.max(0,W.curEnd-Ue()+t)*1e3;He=setTimeout(Ge,n)}function Ge(){let e=(performance.now()-(W.movedAt||0))/1e3;if(document.hidden||yt||W.scroll>.02||!H||Ue()<W.curEnd)return We(500);if(W.ptr.active&&e<be)return We((be-e)*1e3+50);let[t,n]=W.cur[3]>.5?Pe():Fe();Be(t,n,Ue())||We(500)}let Ke=e=>e&&e.closest&&e.closest(`a, button, .top, [data-hero-ignore]`),qe=e=>e&&e.closest&&e.closest(`[data-hero-ignore]`),Je=()=>V||B&&z.mx!==null,Ye=null;window.addEventListener(`pointermove`,e=>{Je()||(qe(e.target)?W.ptr.active=!1:(e.pointerType!==`touch`||Ye)&&(W.ptr.tx=e.clientX,W.ptr.ty=e.clientY,W.ptr.active=!0,W.movedAt=performance.now()))},{passive:!0}),window.addEventListener(`pointerdown`,e=>{Ye={x:e.clientX,y:e.clientY},e.pointerType===`touch`&&!Je()&&!qe(e.target)&&(W.ptr.tx=e.clientX,W.ptr.ty=e.clientY,W.ptr.active=!0)},{passive:!0});let Xe=e=>{e.pointerType===`touch`&&!Je()&&(W.ptr.active=!1),Ye=null};window.addEventListener(`pointerup`,Xe,{passive:!0}),window.addEventListener(`pointercancel`,Xe,{passive:!0});let Ze=()=>{Je()||(W.ptr.active=!1)};document.addEventListener(`pointerleave`,Ze),P.addEventListener(`mouseleave`,Ze),window.addEventListener(`blur`,Ze),window.addEventListener(`click`,e=>{if(!(!H||Ke(e.target)||B||V)&&!(U.zone&&I&&e.clientY>I.getBoundingClientRect().top-8)){if(W.interacted=!0,G){let t=W.cur[3]>.5?0:1;W.opening=!1,W.cur=[e.clientX,e.clientY,-99,t],W.prev=[0,0,-99,1-t],W.curEnd=W.prevEnd=-99,W.litStart=-99,W.offAt=-99,W.offFrom=0,P.classList.toggle(`scene`,!!t),$()}else Be(e.clientX,e.clientY,W.t)}});let Qe=()=>{z.scroll===null&&(W.scroll=window.scrollY/(U&&U.zone?U.H:window.innerHeight))};window.addEventListener(`scroll`,()=>{V||yt||(Qe(),G&&$())},{passive:!0});let $e=()=>O()&&F.clientHeight||window.innerHeight,et=window.matchMedia(`(pointer: coarse)`),tt=0,nt=window.innerWidth,rt=$e();window.addEventListener(`resize`,()=>{clearTimeout(tt);let e=()=>{let e=window.innerWidth,t=$e();e===nt&&(t===rt||et.matches&&O())||(nt=e,rt=t,W.entryDone=!0,Me(),(G||B)&&$())};B?e():tt=setTimeout(e,140)});function it(e,t,n,r){let i=w;i.uTime.value=e,i.uMT.value=t,i.uMorph.value.fromArray(W.cur),i.uPrev.value.fromArray(W.prev),i.uWave.value.fromArray(W.wave),i.uEntry.value=+(!W.entryDone&&e<3.4),i.uOpen.value.set(+!!W.opening,W.openT);let a=W.ptr;if(n<=0)a.x=a.tx,a.y=a.ty,a.amt=+!!a.active;else{a.amt<.02&&a.active&&(a.x=a.tx,a.y=a.ty);let e=1-Math.exp(-n*16),t=a.x,r=a.y;a.x+=(a.tx-a.x)*e,a.y+=(a.ty-a.y)*e;let i=a.amt>.02?Math.min(1,Math.hypot(a.x-t,a.y-r)/n/700):0;a.v+=(i-a.v)*(1-Math.exp(-n*6)),a.amt+=(+!!a.active-a.amt)*(1-Math.exp(-n*7)),!a.active&&a.amt<.002&&(a.amt=0),a.v<.004&&(a.v=0)}let o=W.cur[3]>.5&&N.visible?Math.max(90,Math.min(160,U.W*.075)):Math.max(46,Math.min(92,U.W*.052));i.uPtr.value.set(a.x,a.y,G?0:a.amt,o),i.uPtrV.value=n<=0?R(`pv`)??0:a.v;let s=G?0:W.scrollS;i.uScroll.value=s,s>5e-4&&U.zone&&I?i.uClipY.value=I.getBoundingClientRect().top-4+110*(1-Math.min(1,s/.12)):i.uClipY.value=s>5e-4&&ce?ce.getBoundingClientRect().top-36:1e9,i.uShift.value=z.scroll===null?window.scrollY:z.scroll*window.innerHeight,i.uAcc.value=r;let c=W.cur[3]>.5;N.visible=!!(X&&H&&H.place)&&(c?t>W.cur[2]+1.17+S:W.prev[3]>.5&&t<W.curEnd);let l=N.visible&&c&&t>=W.curEnd+S+ee+.02&&t>=W.prevEnd&&s<5e-4&&t-W.wave[2]>2.4;M.visible=!l,at(e,n)}function at(e,t){let n=w,r=W.ptr,i=!G&&!!H&&W.cur[3]>.5&&N.visible;n.uFx.value=i?q:0;let a=U?Math.max(80,Math.min(130,U.W*.06)):100,o=i&&r.active;if(t<=0){if(Y.head=+!!o,J.length=0,o&&L.has(`trail`))for(let t=0;t<8;t++){let n=t/7;J.push({x:r.tx-300*(1-n),y:r.ty+60*(1-n)*(1-n),t:e-.62*(1-n)-.03,s:1})}}else{if(Y.head+=(+!!o-Y.head)*(1-Math.exp(-t*10)),Math.abs(Y.head-+!!o)<.004&&(Y.head=+!!o),o){let n=Y.emit,i=n?Math.hypot(r.tx-n.x,r.ty-n.y):0;if(!n)Y.emit={x:r.tx,y:r.ty};else if(i>=Se){let a=Math.min(4,Math.floor(i/Se));for(let o=1;o<=a;o++){let s=o/a;J.push({x:n.x+(r.tx-n.x)*s,y:n.y+(r.ty-n.y)*s,t:e-t*(1-s),s:Math.min(1,.45+i/a/50)})}Y.emit={x:r.tx,y:r.ty}}}else Y.emit=null;for(;J.length&&(e-J[0].t>xe||J.length>8);)J.shift()}i||(J.length=0),n.uHead.value.set(r.tx,r.ty,q>=2?Y.head:0,a);let s=1e9,c=1e9,l=-1e9,u=-1e9,d=(e,t,n)=>{s=Math.min(s,e-n),c=Math.min(c,t-n),l=Math.max(l,e+n),u=Math.max(u,t+n)};for(let t=0;t<8;t++){let r=J[t],i=n.uTouch.value[t];if(!r){i.set(0,0,0,0);continue}let o=Math.max(0,e-r.t);i.set(r.x,r.y,o,r.s),d(r.x,r.y,Math.max(q===2?0:6+150*o+3*(10+16*o),q>=2?a*.8:0)+6)}q>=2&&Y.head>0&&d(r.tx,r.ty,a+4),Y.rect=l>s?[s,c,l,u]:null,Y.rect?n.uFxBox.value.set(s,c,l,u):n.uFxBox.value.set(1,1,0,0),Y.live=J.length>0||Y.head>0&&Y.head<1,Y.key=Y.rect?`${Math.round(r.tx)},${Math.round(r.ty)},${Math.round(Y.head*255)},${J.length}`:``}let Q=0,ot=0,st=0,ct=null,lt=0,ut=0;(de||L.has(`bench`))&&(ct=document.createElement(`div`),ct.className=`perf`,ct.style.cssText=`position:fixed;left:50%;top:70px;z-index:9;font:12px Geist Mono,monospace;background:#fff;color:#000;padding:2px 6px`,document.body.appendChild(ct));function dt(){let e=z.t===null?6:z.t,t=e,n=0;if(W.prev=[0,0,-99,0],W.cur=[0,0,-99,0],W.wave=[0,0,-99],W.opening=!1,z.open!==null){let[e,r]=Fe(),i=Ne(e,r);W.opening=!0,W.openT=-10,W.cur=[e,r,0,1],W.curEnd=i,W.prevEnd=-99,t=z.open>=1?i+10:z.open*(i+S+ee),n=z.lit===null?fe(t-i-.25):fe(z.lit),P.classList.add(`scene`)}else if(z.morph!==null){let[e,r]=Pe(),i=Ne(e,r);W.cur=[e,r,0,1],W.curEnd=i,W.prevEnd=-99,W.wave=z.morph>=1?[0,0,-99]:[e,r,0],t=z.morph>=1?i+10:z.morph*(i+S+ee),z.lit!==null&&(n=fe(z.lit)),P.classList.toggle(`scene`,z.morph>=.5)}return{t:e,mt:t,acc:n}}function ft(){if((z.mx!==null||z.my!==null)&&(W.ptr.tx=(z.mx??.5)*U.W,W.ptr.ty=(z.my??.5)*U.H,W.ptr.active=!0),z.scroll!==null){W.scroll=W.scrollS=z.scroll;let e=document.querySelector(`.ui`);e.dataset.shift=z.scroll*window.innerHeight,e.style.transform=`translateY(${-z.scroll*window.innerHeight}px)`}}function pt(){K.render(b,x),W.drawn++}function mt(e){let t=Math.max(0,Math.floor(e[0])),n=Math.max(0,Math.floor(e[1])),r=Math.min(U.W,Math.ceil(e[2])),i=Math.min(U.H,Math.ceil(e[3]));r<=t||i<=n||(K.setScissorTest(!0),K.setScissor(t,U.H-i,r-t,i-n),K.render(b,x),K.setScissorTest(!1),W.partial++)}let ht=(e,t)=>e?t?[Math.min(e[0],t[0]),Math.min(e[1],t[1]),Math.max(e[2],t[2]),Math.max(e[3],t[3])]:e:t;function gt(){let e=!0;if(M.visible)W.drawKey=``,pt();else{let t=w,n=[Math.round(t.uAcc.value*500),t.uRes.value.x,t.uRes.value.y,t.uBox.value.x,t.uBox.value.y,t.tArt.value.id].join(`,`);n===W.drawKey?Y.live||Y.key!==Y.prevKey?mt(ht(Y.prevRect,Y.rect)||[0,0,0,0]):(W.skipped++,e=!1):(W.drawKey=n,pt())}return Y.prevRect=Y.rect,Y.prevKey=Y.key,e}function $(){if(B){ft();let{t:e,mt:t,acc:n}=dt();W.t=e,W.entryDone=e>=3.4,it(e,t,0,n)}else G&&(W.t=99,it(99,99,0,+(W.cur[3]>.5)));pt()}function _t(e){if(!bt()){Q=0;return}Q=requestAnimationFrame(_t);let t=(e-W.t0)/1e3,n=Math.min(1/30,Math.max(0,t-W.last)),r=t-W.last;W.last=t,W.t=t,W.scrollS+=(W.scroll-W.scrollS)*(1-Math.exp(-n*9)),Math.abs(W.scroll-W.scrollS)<2e-4&&(W.scrollS=W.scroll);let i=performance.now();it(t,t,n,Ie(t));let a=gt();W.frame1||(W.frame1=!0,Dt(`frame1`)),a&&de&&(ot+=performance.now()-i,lt+=r,st++,ut=Math.max(ut,r),st>=60&&(ct.textContent=`${H.N} dots / cpu ${(ot/st).toFixed(2)} ms / ${(st/lt).toFixed(0)} fps / worst ${(ut*1e3).toFixed(0)} ms / dots ${+!!M.visible} drawing ${+!!N.visible} skipped ${W.skipped}`,ot=lt=ut=0,st=0))}let vt=!1,yt=!1,bt=()=>vt&&!document.hidden&&!yt,xt=()=>{!Q&&bt()&&(W.last=(performance.now()-W.t0)/1e3,W.drawKey=``,Q=requestAnimationFrame(_t))},St=()=>{Q&&cancelAnimationFrame(Q),Q=0};document.addEventListener(`visibilitychange`,()=>{B||G||(document.hidden?St():xt())}),le&&ue&&new IntersectionObserver(([e])=>{yt=!e.isIntersecting,F.style.visibility=yt?`hidden`:``,yt?(St(),W.scrollS=Math.max(W.scrollS,W.scroll)):(V||Qe(),xt())},{rootMargin:`-1px 0px`}).observe(ue);function Ct(){let e=K.getContext(),t=new Uint8Array(4),n=(n,r,i,a)=>{W.cur=[U.W/2,U.H/2,-60,r],W.prev=[0,0,-99,1-r],W.curEnd=-50,W.prevEnd=-99,W.wave=[0,0,-99],W.ptr.tx=U.W*.3,W.ptr.ty=U.H*.4,W.ptr.active=i,W.ptr.v=.5,J.length=0,Y.emit=null,W.drawKey=``,W.opening=!1;let o=5;for(let e=0;e<10;e++)o+=1/60,W.ptr.tx+=6,it(o,50+o,1/60,r),pt();gt(),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,t);let s=performance.now(),c=0;for(let n=0;n<60;n++){if(o+=1/60,W.ptr.tx+=6,it(o,50+o,1/60,r),a===`full`)pt();else{let e=ht(Y.prevRect,Y.rect);e&&!M.visible&&(c+=(e[2]-e[0])*(e[3]-e[1])),gt()}e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,t)}let l=(performance.now()-s)/60,u=a===`full`?``:`, ${(100*c/60/(U.W*U.H)).toFixed(0)}% of the screen`;return`${n} ${l.toFixed(2)} ms (dots ${M.visible?`on`:`off`}${u})`},r=`${H.N} dots, fx ${q}: ${n(`SAI`,0,!0,`full`)}, ${n(`campus pointer frame, whole screen (before)`,1,!0,`full`)}, ${n(`campus pointer frame, cursor rectangle (now)`,1,!0,`loop`)} [still frames are skipped]`;W.cur=[0,0,-99,0],W.prev=[0,0,-99,0],W.ptr.active=!1,J.length=0,W.drawKey=``,F.dataset.bench=r,ct&&(ct.textContent=r),console.info(`[dots bench]`,r)}function wt(){let e=K.getContext(),t=document.querySelector(`.hero p`),n=document.createRange();n.selectNodeContents(t);let r=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,i=(e,t,n)=>.2126*r(e)+.7152*r(t)+.0722*r(n),a=getComputedStyle(t).color.match(/[\d.]+/g).map(Number),o=w.uDpr.value,s=[];for(let t of n.getClientRects()){let n=Math.round(t.left*o),r=Math.round(t.width*o),c=Math.round(t.height*o),l=Math.round(w.uRes.value.y-t.bottom*o),u=new Uint8Array(r*c*4);e.readPixels(n,l,r,c,e.RGBA,e.UNSIGNED_BYTE,u);for(let e=0;e<u.length;e+=4){let t=u[e+3]/255,n=i(...[0,1,2].map(n=>u[e+n]/255+(1-t)*te[n])),r=i(a[0]/255,a[1]/255,a[2]/255);s.push((Math.max(n,r)+.05)/(Math.min(n,r)+.05))}}s.sort((e,t)=>e-t);let c=e=>s[Math.min(s.length-1,Math.floor(e*s.length))];return{min:+c(0).toFixed(2),p02:+c(.02).toFixed(2),median:+c(.5).toFixed(2)}}function Tt(){let e=document.querySelector(`.ui`),t=document.createElement(`style`);t.textContent=`.rec-cursor,.rec-ring{position:fixed;left:0;top:0;z-index:50;pointer-events:none;opacity:0}.rec-cursor{width:30px;height:30px;transform-origin:4px 3px;filter:drop-shadow(0 2px 2.5px rgba(11,12,16,.38)) drop-shadow(0 0 1px rgba(11,12,16,.25))}.rec-ring{width:48px;height:48px;border-radius:50%;border:2px solid #3D3BF3;box-shadow:0 0 0 1.5px rgba(255,255,255,.8),inset 0 0 0 1.5px rgba(255,255,255,.8)}`,document.head.appendChild(t);let n=document.createElement(`div`);n.className=`rec-ring`;let r=document.createElement(`div`);r.className=`rec-cursor`,r.innerHTML=`<svg width="30" height="30" viewBox="0 0 30 30"><path d="M4 3 L4 23.5 L9.2 18.6 L13 26.6 L16.9 24.9 L13.2 17 L20.6 17 Z" fill="#fff" stroke="#0B0C10" stroke-width="1.7" stroke-linejoin="round"/></svg>`,document.body.append(n,r);let i=null,a=-99,o=0,s=0,c=()=>new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e)));return{async prepare(){await Promise.all([`700 200px "Geist"`,`700 60px "Geist"`,`500 17px "Geist"`].map(e=>document.fonts.load(e))),await document.fonts.ready;let e=await we(Ce());return e&&(X=e),document.fonts.check(`700 100px "Geist"`)&&(ke=Ot),Me(),W.entryDone=!1,W.cur=[0,0,-99,0],W.prev=[0,0,-99,0],W.litStart=1e9,await c(),{layout:F.dataset.layout,geist:document.fonts.check(`700 60px "Geist"`)}},frame(t){let l=t.t,u=i===null?0:1/30;i=l,W.t=l,W.last=l,W.ptr.tx=t.x,W.ptr.ty=t.y,W.ptr.active=!!t.active,t.click&&(W.interacted=!0,Be(t.x,t.y,l),a=l,o=t.x,s=t.y);let d=t.scroll||0;W.scroll=d,W.scrollS+=(d-W.scrollS)*(u?1-Math.exp(-u*9):1),e.style.transform=d?`translateY(${(-d*U.H).toFixed(2)}px)`:``,it(l,l,u,Ie(l)),w.uShift.value=d*U.H,pt();let f=l-a,p=f>=0&&f<.28?1-.14*Math.sin(Math.PI*f/.28):1;r.style.opacity=t.cursor??0,r.style.transform=`translate(${(t.x-4).toFixed(2)}px, ${(t.y-3).toFixed(2)}px) scale(${p.toFixed(3)})`;let m=f/.7;if(m>=0&&m<1){let e=1-(1-m)**3;n.style.opacity=((1-m)*.95).toFixed(3),n.style.transform=`translate(${(o-24).toFixed(2)}px, ${(s-24).toFixed(2)}px) scale(${(.35+1.5*e).toFixed(3)})`}else n.style.opacity=0;return c()}}}let Et=e=>new Promise(t=>setTimeout(t,e)),Dt=e=>{try{performance.mark(`dots:`+e)}catch{}};Dt(`boot`);let Ot=`"Geist", system-ui, sans-serif`,kt=Promise.race([document.fonts.load(`700 200px "Geist"`).then(e=>e&&e.length?Ot:null).catch(()=>null),Et(2600).then(()=>null)]);kt.then(()=>Dt(`font`));let At=we(Ce());At.then(()=>Dt(`art`));let jt=Promise.race([At,Et(B||V?15e3:3e3).then(()=>null)]),Mt=Promise.race([Promise.all([document.fonts.load(`700 60px "Geist"`),document.fonts.load(`500 20px "Geist"`)]).then(()=>document.fonts.ready).catch(()=>null),Et(1500)]);Mt.then(()=>Dt(`layoutFonts`));let Nt=()=>{if(!H)return;let e=!1;ke!==Ot&&document.fonts.check(`700 100px "Geist"`)&&(ke=Ot,e=!0),re().sig!==U.sig&&(e=!0),e&&(Me(),(B||G)&&$())};document.fonts.addEventListener?.(`loadingdone`,Nt),Promise.all([kt,jt,Mt]).then(([e,t])=>{if(ke=e||`"Arial Black", "Helvetica Neue", Arial, system-ui, sans-serif`,X=t,t||At.then(e=>{e&&!X&&(X=e,Me(),(B||G)&&$())}),Dt(`ready`),Me(),Dt(`built`),window.__dots={uniforms:w,S:W,points:M,artMesh:N,contrast:wt,renderOnce:$,fxs:Y,touches:J,FX:q,get F(){return H},get L(){return U},get art(){return X}},V)window.__dotsRec=Tt();else if(!B&&(G||L.has(`noauto`))&&ze(),B||G){$();let e=()=>{Nt(),$()};setTimeout(e,120),setTimeout(e,600),setTimeout(e,1500)}else L.has(`bench`)&&At.then(()=>setTimeout(()=>{X&&Ct()},400)),W.t0=performance.now(),W.last=0,L.has(`noauto`)||Re(0),vt=!0,bt()&&(Q=requestAnimationFrame(_t)),R(`autoclick`)!==null&&setTimeout(()=>{W.interacted=!0;let[e,t]=Pe();Be(e,t,W.t)},R(`autoclick`)*1e3)})}K&&J();