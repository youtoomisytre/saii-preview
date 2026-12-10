import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{t}from"./links-BLMS51bq.js";var n=e({mount:()=>v}),r=[[`Instagram`,t.instagram,!0],[`LinkedIn`,t.linkedin,!0],[`Contact`,t.mail,!1],[`Impressum`,`/saii-preview/impressum/`,!1],[`Privacy`,`/saii-preview/privacy/`,!1]],i=[`0`,`1`,`A`,`I`],a=[`.`,`'`,`,`,`:`],o=[`#`,`%`,`&`,`*`,`+`,`/`,`<`,`>`,`=`,`?`,`$`,`@`,`7`,`3`,`x`,`\\`,`~`,`^`],s=[...i,...a,...o],c=i.length+a.length,l=2.6,u=[.043,.047,.063],d=[.239,.231,.953],f=[.7,.89,.24],p=`#version 300 es
precision highp float;
precision highp int;
in vec2 a_pos;      // quad top-left, css px inside the canvas (snapped to device px)
in vec4 a_info;     // base glyph, letter index, settle order (0..1), unused
uniform vec2 u_view, u_quad;
uniform float u_time, u_p, u_str, u_R, u_reduced, u_hot;
uniform vec2 u_ptr;
uniform vec3 u_atlas;   // stride px, glyph width px, atlas width px
uniform vec3 u_ink, u_indigo, u_lime;
out vec2 v_uv;
out vec4 v_col;

uint hsh(uint x) { x ^= x >> 16; x *= 0x7feb352du; x ^= x >> 15; x *= 0x846ca68bu; x ^= x >> 16; return x; }
float h01(uint x) { return float(hsh(x) >> 8) / 16777215.0; }
float flip(float g) { return g + (mod(g, 2.0) < 0.5 ? 1.0 : -1.0); } // 0<->1, A<->I

void main() {
  uint id = uint(gl_InstanceID);
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
  float base = a_info.x, letter = a_info.y, s = a_info.z;
  float t = u_time;

  // decode-in: each glyph has a settle order s; a window W wide sweeps through the order as p goes 0 -> 1
  const float W = 0.3;
  float ph = (u_p * (1.0 + W) - s) / W;
  if (ph <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float glyph = base;
  bool body = base < 4.0;
  if (ph < 1.0) {
    float tick = floor(t * 17.0 + h01(id ^ 0x2545u) * 9.0);
    uint k = hsh(id * 7919u + uint(tick) * 104729u);
    float scr = ${c}.0 + floor(h01(k) * ${o.length}.0);
    glyph = h01(k ^ 0x9e3779b9u) < ph * ph ? base : scr;
  } else if (body && u_reduced < 0.5) {
    // idle: now and then a glyph swaps 0/1 (or A/I) for a while, with a one-frame scramble flicker
    float st = t * 0.45 + h01(id ^ 0x51edu) * 97.0;
    float slot = floor(st);
    if (h01(hsh(id * 2654435761u + uint(slot) * 40503u)) < 0.01) {
      glyph = fract(st) < 0.05 ? ${c}.0 + floor(h01(id + uint(slot)) * ${o.length}.0) : flip(base);
    }
  }

  // cursor dent: push outward with a travelling ripple ring; nearest glyphs turn lime and churn
  vec2 c = a_pos + u_quad * 0.5;
  vec2 d = c - u_ptr;
  float dist = length(d);
  float k = 1.0 - smoothstep(0.0, u_R, dist);
  float str = u_str;
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0, -1.0);
  // moderate outward push + per-glyph scatter + travelling ripple; most glyphs inside the dent fade out
  // (softly, by a per-glyph threshold) so the centre gets sparse instead of piling up into a ring
  float push = u_R * 0.3 * pow(k, 1.2) + sin(dist * (6.2832 / (u_R * 0.42)) - t * 6.0) * u_R * 0.035 * k;
  float ang = h01(id ^ 0xa53u) * 6.2832;
  vec2 scatter = vec2(cos(ang), sin(ang)) * u_R * 0.12 * k;
  float m = (1.0 - u_reduced) * clamp(str, -0.3, 1.2);
  c += (dir * push + scatter) * m;
  float thin = smoothstep(0.0, 0.12, 1.12 - 0.92 * k * clamp(m, 0.0, 1.0) - h01(id ^ 0x3c1u));
  float lime = smoothstep(u_R * 0.95, u_R * 0.35, dist) * clamp(str, 0.0, 1.0);
  if (body && ph >= 1.0 && lime > 0.2 && u_reduced < 0.5) {
    float tk = floor(t * 7.0 + h01(id ^ 0x77u) * 13.0);
    if (h01(hsh(id * 31u + uint(tk) * 977u)) < 0.35 * lime) glyph = flip(base);
  }
  float scale = 1.0 + 0.12 * k * clamp(str, 0.0, 1.2) * (1.0 - u_reduced);

  vec2 p = c + (corner - 0.5) * u_quad * scale;
  gl_Position = vec4(p.x / u_view.x * 2.0 - 1.0, 1.0 - p.y / u_view.y * 2.0, 0.0, 1.0);
  v_uv = vec2((glyph * u_atlas.x + 1.0 + corner.x * u_atlas.y) / u_atlas.z, corner.y);

  vec3 col = letter > 2.5 ? u_indigo : u_ink;
  float a = body ? 0.93 : 0.8;
  if (ph < 1.0) {
    // the decoding front is lime, fades to ink/indigo as glyphs lock in
    col = mix(u_lime, col, smoothstep(0.0, 0.75, ph));
    a *= 0.35 + 0.65 * smoothstep(0.0, 1.0, ph);
  }
  col = mix(col, u_lime, lime);
  // the last I is a button: while it is hovered / focused its glyphs brighten and sparkle lime now and then
  if (letter > 2.5 && u_hot > 0.0) {
    col = mix(col, vec3(0.36, 0.35, 1.0), 0.45 * u_hot);
    a = mix(a, 1.0, u_hot);
    float tk2 = floor(t * 6.0 + h01(id ^ 0x1d3u) * 11.0);
    if (body && ph >= 1.0 && u_reduced < 0.5 && h01(hsh(id * 131u + uint(tk2) * 7151u)) < 0.07 * u_hot) col = u_lime;
  }
  v_col = vec4(col, a * thin);
}`,m=`#version 300 es
precision mediump float;
in vec2 v_uv;
in vec4 v_col;
uniform sampler2D u_tex;
out vec4 o;
void main() {
  float a = texture(u_tex, v_uv).a * v_col.a;
  o = vec4(v_col.rgb * a, a);
}`,h=(e,t,n)=>Math.min(n,Math.max(t,e)),g=e=>e==null||e===``||Number.isNaN(+e)?null:+e;function ee(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function _(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!=null&&(r.innerHTML=n),r}function v(e,n={}){let i={p:g(n.p),mx:g(n.mx),my:g(n.my),t:g(n.t),reduced:n.reduced===!0||n.reduced===1||n.reduced===`1`},a=i.reduced||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,o=window.matchMedia(`(max-width: 760px)`),c=window.matchMedia(`(hover: none), (pointer: coarse)`),v=i.t!==null,te=i.mx!==null&&i.my!==null,b=_(`section`,`footer footer-js`);b.setAttribute(`aria-label`,`SAII — join`),a&&b.classList.add(`footer-reduced`);let x=_(`div`,`footer-top`);x.append(_(`p`,`footer-lede`,`The AI club at WU Vienna. Learn AI by doing, at your level.`));let S=_(`div`,`footer-cta`);S.append(_(`a`,`pill solid`,`I’m a student`),_(`a`,`pill ghost`,`I’m a company`)),Object.assign(S.children[0].dataset,{cta:`footer-student`,mateSay:`start here`}),Object.assign(S.children[1].dataset,{cta:`footer-company`,mateSay:`for teams`}),S.children[0].href=t.start,S.children[1].href=t.companies,x.append(S);let C=_(`div`,`footer-gap`),w=_(`div`,`footer-mark`),T=_(`canvas`,`footer-canvas`);T.setAttribute(`role`,`img`),T.setAttribute(`aria-label`,`SAII`);let E=_(`a`,`footer-i`,`
    <svg class="footer-i-shape" aria-hidden="true"><path class="footer-i-glow"/><path class="footer-i-line"/></svg>
    <span class="footer-i-bubble" aria-hidden="true"><span>Find your level&nbsp;&rarr;</span></span>
    <span class="footer-i-note" aria-hidden="true">Click the I.</span>`);E.href=t.level,/^https?:/.test(t.level)&&(E.target=`_blank`,E.rel=`noopener`),E.setAttribute(`aria-label`,`I: find your level`),Object.assign(E.dataset,{cta:`footer-i`,mateSay:`click the I`}),E.hidden=!0,w.append(T,E);let D=_(`footer`,`footer-bottom`),O=_(`nav`);O.setAttribute(`aria-label`,`Social and legal`);let ne=_(`ul`,`footer-links`);for(let[e,t,n]of r){let r=_(`li`),i=_(`a`,null,e);i.href=t,n&&(i.target=`_blank`,i.rel=`noopener noreferrer`),r.append(i),ne.append(r)}O.append(ne),D.append(O,_(`span`,`footer-meta`,`© 2026 SAII · WU Vienna`)),b.append(x,C,w,D),e.append(b);let k=!1,A=0,j=!1,M=null,re=performance.now(),ie=()=>v?i.t:(performance.now()-re)/1e3,ae=null,oe=0,se=0,N={x:-1e4,y:-1e4,tx:-1e4,ty:-1e4,str:0,vel:0,target:0,down:!1},P=null,F=null,I=null,ce=null,le=null,L={},ue=0,R=null,z=null;if(P=T.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,powerPreference:`high-performance`}),P)try{F=y(P,p,m);for(let e of[`u_view`,`u_quad`,`u_time`,`u_p`,`u_str`,`u_R`,`u_reduced`,`u_hot`,`u_ptr`,`u_atlas`,`u_ink`,`u_indigo`,`u_lime`,`u_tex`])L[e]=P.getUniformLocation(F,e);I=P.createVertexArray(),ce=P.createBuffer(),le=P.createTexture(),P.bindVertexArray(I),P.bindBuffer(P.ARRAY_BUFFER,ce);let e=P.getAttribLocation(F,`a_pos`),t=P.getAttribLocation(F,`a_info`);P.enableVertexAttribArray(e),P.vertexAttribPointer(e,2,P.FLOAT,!1,24,0),P.vertexAttribDivisor(e,1),P.enableVertexAttribArray(t),P.vertexAttribPointer(t,4,P.FLOAT,!1,24,8),P.vertexAttribDivisor(t,1),P.bindVertexArray(null),T.addEventListener(`webglcontextlost`,B)}catch(e){console.warn(`[footer] WebGL init failed, falling back to 2D`,e),P=null}P||(R=T.getContext(`2d`));function B(e){e.preventDefault(),Y()}function V(){if(k)return;let e=w.clientWidth;if(!e)return;let t=window.innerHeight;oe=e,se=t;let n=b.clientWidth,r=Math.min(window.devicePixelRatio||1,2),a=document.createElement(`canvas`).getContext(`2d`);a.font=`700 200px Geist, system-ui, sans-serif`;let c=a.measureText(`H`).actualBoundingBoxAscent||142,l=e=>{let t=a.measureText(e);return{l:t.actualBoundingBoxLeft,w:t.actualBoundingBoxLeft+t.actualBoundingBoxRight}},u=l(`S`),d=l(`A`),f=l(`I`),p=e=>e/c,m=Math.max(p(f.w),.235),g=m*1.95,_=.06,v=o.matches,y=n<640&&!v,x,S,C,E,D;if(y){let t=p(u.w)+p(d.w)+_;x=Math.round(h(e*.52,80,e/t*1.05)),S=e/(t*x),C=h(e/52,5,9),E=Math.max(6,Math.round(x/(C*1.45))),D=2}else{let n=p(u.w)+p(d.w)+g*2+_*3,r=e/n,i=Math.max(t*.54,120);x=Math.round(v?r:h(i,r/1.38,r)),S=e/(n*x),C=v?h(e/64,4.6,7):h(e/225,4.4,10),E=Math.max(6,Math.round(x/(C*1.45))),D=0}let O=x/E,ne=y?2:1,A=E*ne+D*(ne-1),j=A*O,M=Math.floor(e/C),re=(e-M*C)/2,ie=200*x/c,F=ie/200,I=Math.ceil(e),L=Math.ceil(j),R=document.createElement(`canvas`);R.width=I,R.height=L;let B=R.getContext(`2d`,{willReadFrequently:!0});B.fillStyle=`#000`,B.font=`700 ${ie}px Geist, system-ui, sans-serif`;let V=[];B.setTransform(S,0,0,1,0,0);let H=0;B.fillText(`S`,H+u.l*F,x),V.push([H*S,(H+u.w*F)*S,0,x]),H+=u.w*F+_*x,B.fillText(`A`,H+d.l*F,x),V.push([H*S,(H+d.w*F)*S,0,x]),H+=d.w*F+_*x,B.setTransform(1,0,0,1,0,0);let U=y?(E+D)*O:0;for(let e=0;e<2;e++){let t,n,r;if(!y)t=Math.max(3,Math.round(g*x*S/C)),r=Math.min(Math.round((H*S-re)/C),M-t),n=Math.max(1,Math.round(m*x*S/C));else{let i=Math.max(1,Math.round(_*x*S/C));t=Math.floor((M-i)/2),r=e===0?0:M-t,n=Math.max(1,Math.min(Math.round(m*x*Math.min(S,1.45)/C),Math.round(t*.44)))}(t-n)%2&&n++;let i=Math.max(1,Math.round(.175*x/O)),a=re+r*C,o=t*C;B.fillRect(a,U,o,i*O),B.fillRect(a+(t-n)/2*C,U,n*C,x),B.fillRect(a,U+x-i*O,o,i*O),V.push([a,a+o,U,U+x]),e===1&&de(a,U,o,x,i*O,(t-n)/2*C,n*C),H+=g*x+_*x}let W=B.getImageData(0,0,I,L).data,fe=(e,t)=>{let n=Math.min(I-1,Math.max(0,e|0)),r=Math.min(L-1,Math.max(0,t|0));return W[(r*I+n)*4+3]},pe=h(y?e*.19:x*.27,48,170),K=Math.round(Math.min(pe*.6,56)),me=C*1.45,q=n,J=j+K*2,Y=-w.offsetLeft;Object.assign(T.style,{left:`${Y}px`,top:`${-K}px`,width:`${q}px`,height:`${J}px`}),w.style.height=`${j}px`,T.width=Math.round(q*r),T.height=Math.round(J*r);let X=Math.ceil(C*r),Z=Math.ceil(O*r),he=[X/r,Z/r],ge=ee(23057+M*7+A),_e=[];for(let e=0;e<A;e++)for(let t=0;t<M;t++){let n=0,i=0,a=0,o=re+t*C,s=e*O;for(let e=0;e<4;e++)for(let t=0;t<4;t++)fe(o+(t+.5)/4*C,s+(e+.5)/4*O)>110&&(n++,e<2?i++:a++);let c=n/16,l=ge(),u=ge();if(c<.22)continue;let d;d=c>=.5?l<.25?0:l<.5?1:l<.84?2:3:i>a*1.5?5:a>i*1.5?l<.6?4:6:7;let f=o+C/2,p=s+O/2,m=0;for(let e=0;e<V.length;e++)f>=V[e][0]-C&&p>=V[e][2]-O&&p<=V[e][3]+O&&(m=e);let g=h(e/A*.8+t/M*.12+.08*u,0,1),ee=-Y+f,_=K+s+O/2,v=Math.round(ee*r-X/2)/r,y=Math.round(_*r-Z/2)/r;_e.push(v,y,d,m,g,c)}ue=_e.length/6,b.dataset.glyphs=String(ue);let Q=X+2;z=document.createElement(`canvas`),z.width=Q*s.length,z.height=Z;let $=z.getContext(`2d`);$.fillStyle=`#fff`,$.textAlign=`center`,$.textBaseline=`alphabetic`,$.font=`500 ${me*r}px "Geist Mono", ui-monospace, monospace`;let ve=$.measureText(`0`).actualBoundingBoxAscent||me*r*.71;if(s.forEach((e,t)=>$.fillText(e,t*Q+1+X/2,Math.round(Z/2+ve/2))),ae={W:e,H:x,R:pe,cssW:q,cssH:J,dpr:r,quad:he,stride:Q,gw:X,margin:K,offX:Y,data:new Float32Array(_e)},P&&(P.bindBuffer(P.ARRAY_BUFFER,ce),P.bufferData(P.ARRAY_BUFFER,ae.data,P.STATIC_DRAW),P.bindTexture(P.TEXTURE_2D,le),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),P.texImage2D(P.TEXTURE_2D,0,P.RGBA,P.RGBA,P.UNSIGNED_BYTE,z),P.texParameteri(P.TEXTURE_2D,P.TEXTURE_MIN_FILTER,P.LINEAR),P.texParameteri(P.TEXTURE_2D,P.TEXTURE_MAG_FILTER,P.LINEAR),P.texParameteri(P.TEXTURE_2D,P.TEXTURE_WRAP_S,P.CLAMP_TO_EDGE),P.texParameteri(P.TEXTURE_2D,P.TEXTURE_WRAP_T,P.CLAMP_TO_EDGE)),te){let e=b.getBoundingClientRect(),t=T.getBoundingClientRect();N.x=N.tx=i.mx*e.width-(t.left-e.left),N.y=N.ty=i.my*e.height-(t.top-e.top),N.str=N.target=1}G()}function de(e,t,n,r,i,a,s){Object.assign(E.style,{left:`${e}px`,top:`${t}px`,width:`${n}px`,height:`${r}px`});let l=E.querySelector(`svg`);Object.assign(l.style,{left:`-7px`,top:`-7px`}),l.setAttribute(`width`,n+14),l.setAttribute(`height`,r+14);let u=a,d=a+s,f=`M${[[-7,-7],[n+7,-7],[n+7,i+7],[d+7,i+7],[d+7,r-i-7],[n+7,r-i-7],[n+7,r+7],[-7,r+7],[-7,r-i-7],[u-7,r-i-7],[u-7,i+7],[-7,i+7]].map(([e,t])=>`${(e+7).toFixed(1)} ${(t+7).toFixed(1)}`).join(`L`)}Z`;E.querySelectorAll(`path`).forEach(e=>e.setAttribute(`d`,f)),E.hidden=!1;let p=E.querySelector(`.footer-i-note`),m=o.matches&&c.matches?`Tap the I.`:`Click the I.`;p.textContent!==m&&(p.textContent=m);let h=E.querySelector(`.footer-i-bubble`);E.style.setProperty(`--bubble-w`,`${h.offsetWidth}px`),E.style.setProperty(`--bubble-h`,`${h.offsetHeight}px`)}let H=0,U=0,W=e=>()=>{U=e,q()?(H=e,G()):J()};E.addEventListener(`pointerenter`,W(1)),E.addEventListener(`pointerleave`,W(0)),E.addEventListener(`focus`,W(1)),E.addEventListener(`blur`,W(0));function fe(e){return i.p===null?a||v?1:M===null?0:h((e-M)/l,0,1):h(i.p,0,1)}function G(){if(!ae||k)return;let e=ie(),t=fe(e),n=ae;if(P){if(P.viewport(0,0,T.width,T.height),P.clearColor(0,0,0,0),P.clear(P.COLOR_BUFFER_BIT),!ue)return;P.enable(P.BLEND),P.blendFunc(P.ONE,P.ONE_MINUS_SRC_ALPHA),P.useProgram(F),P.bindVertexArray(I),P.activeTexture(P.TEXTURE0),P.bindTexture(P.TEXTURE_2D,le),P.uniform1i(L.u_tex,0),P.uniform2f(L.u_view,n.cssW,n.cssH),P.uniform2f(L.u_quad,n.quad[0],n.quad[1]),P.uniform1f(L.u_time,e),P.uniform1f(L.u_p,t),P.uniform1f(L.u_str,N.str),P.uniform1f(L.u_R,n.R),P.uniform1f(L.u_reduced,+!!a),P.uniform1f(L.u_hot,H),P.uniform2f(L.u_ptr,N.x,N.y),P.uniform3f(L.u_atlas,n.stride,n.gw,z.width),P.uniform3f(L.u_ink,...u),P.uniform3f(L.u_indigo,...d),P.uniform3f(L.u_lime,...f),P.drawArraysInstanced(P.TRIANGLE_STRIP,0,4,ue),P.bindVertexArray(null)}else R&&pe(t)}function pe(e){let t=ae,n=t.data,r=R;r.setTransform(t.dpr,0,0,t.dpr,0,0),r.clearRect(0,0,t.cssW,t.cssH);let i={},a=e=>{let t=e.join();if(i[t])return i[t];let n=document.createElement(`canvas`);n.width=z.width,n.height=z.height;let r=n.getContext(`2d`);return r.drawImage(z,0,0),r.globalCompositeOperation=`source-in`,r.fillStyle=`rgb(${e.map(e=>Math.round(e*255)).join(`,`)})`,r.fillRect(0,0,n.width,n.height),i[t]=n},o=a(u),s=a(d);for(let i=0;i<n.length;i+=6){if(n[i+4]>e*1.3)continue;let a=n[i+3]>2.5?s:o;r.globalAlpha=n[i+2]<4?.93:.8,r.drawImage(a,n[i+2]*t.stride+1,0,t.gw,z.height,n[i],n[i+1],t.quad[0],t.quad[1])}r.globalAlpha=1}let K=performance.now();function me(e){if(A=0,k)return;let t=Math.min(.05,(e-K)/1e3);if(K=e,!te){let e=1-Math.exp(-t*16);N.x+=(N.tx-N.x)*e,N.y+=(N.ty-N.y)*e;let n=2*Math.sqrt(90)*.62;N.vel+=((N.target-N.str)*90-N.vel*n)*t,N.str=h(N.str+N.vel*t,-.2,1.2)}H+=(U-H)*(1-Math.exp(-t*9)),G(),j&&!q()&&(A=requestAnimationFrame(me))}let q=()=>a||v&&(te||i.p!==null);function J(){!A&&!k&&(K=performance.now(),A=requestAnimationFrame(me))}function Y(){A&&cancelAnimationFrame(A),A=0}function X(){b.classList.contains(`footer-in`)||(b.classList.add(`footer-in`),M===null&&(M=ie()))}i.p===null?(a||v)&&b.classList.add(`footer-in`):i.p>0&&b.classList.add(`footer-in`);let Z=new IntersectionObserver(e=>{for(let t of e)j=t.isIntersecting,j?((t.intersectionRatio>.2||t.intersectionRect.height>window.innerHeight*.35)&&i.p===null&&X(),q()?G():J()):Y()},{threshold:[0,.05,.1,.2,.3,.5,1],rootMargin:`-1px 0px`});function he(e){let t=T.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]}function ge(e){if(te||e.pointerType!==`mouse`&&!N.down)return;let[t,n]=he(e);N.target===0&&N.str<.05&&(N.x=t,N.y=n),N.tx=t,N.ty=n,N.target=1,q()&&(N.x=t,N.y=n,N.str=1,G())}function _e(e){e.pointerType!==`mouse`&&(N.down=!0,ge(e))}function Q(e){e.pointerType!==`mouse`&&(N.down=!1),$()}function $(){te||(N.target=0,q()&&(N.str=0,G()))}function ve(e){e.pointerType===`mouse`&&$()}b.addEventListener(`pointermove`,ge,{passive:!0}),b.addEventListener(`pointerdown`,_e,{passive:!0}),b.addEventListener(`pointerup`,Q,{passive:!0}),b.addEventListener(`pointercancel`,Q,{passive:!0}),b.addEventListener(`pointerleave`,ve,{passive:!0});let ye=0,be=()=>!o.matches,xe=new ResizeObserver(()=>{let e=w.clientWidth,t=window.innerHeight;Math.abs(e-oe)<1&&(Math.abs(t-se)<120||!be())||(cancelAnimationFrame(ye),ye=requestAnimationFrame(V))}),Se=()=>{(Math.abs(window.innerHeight-se)>=120&&be()||Math.abs(w.clientWidth-oe)>=1)&&(cancelAnimationFrame(ye),ye=requestAnimationFrame(V))};return window.addEventListener(`resize`,Se),(document.fonts?Promise.race([Promise.all([document.fonts.load(`700 100px Geist`),document.fonts.load(`500 20px "Geist Mono"`)]),new Promise(e=>setTimeout(e,3e3))]).catch(()=>{}):Promise.resolve()).then(()=>{k||(V(),xe.observe(b),Z.observe(b))}),{destroy(){k=!0,Y(),cancelAnimationFrame(ye),Z.disconnect(),xe.disconnect(),window.removeEventListener(`resize`,Se),b.removeEventListener(`pointermove`,ge),b.removeEventListener(`pointerdown`,_e),b.removeEventListener(`pointerup`,Q),b.removeEventListener(`pointercancel`,Q),b.removeEventListener(`pointerleave`,ve),P&&(T.removeEventListener(`webglcontextlost`,B),P.deleteBuffer(ce),P.deleteTexture(le),P.deleteVertexArray(I),P.deleteProgram(F),P.getExtension(`WEBGL_lose_context`)?.loseContext()),b.remove()}}}function y(e,t,n){let r=(t,n)=>{let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r));return r},i=e.createProgram(),a=r(e.VERTEX_SHADER,t),o=r(e.FRAGMENT_SHADER,n);if(e.attachShader(i,a),e.attachShader(i,o),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw Error(e.getProgramInfoLog(i));return e.deleteShader(a),e.deleteShader(o),i}export{n,v as t};