import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{t}from"./links-CWt2JFbz.js";var n=e({mount:()=>_}),r=[[`Instagram`,`https://instagram.com/saii.wu`,!0],[`LinkedIn`,`https://linkedin.com/company/saii-wu`,!0],[`Impressum`,`/saii-preview/impressum/`,!1],[`Privacy`,`/saii-preview/privacy/`,!1]],i=[`0`,`1`,`A`,`I`],a=[`.`,`'`,`,`,`:`],o=[`#`,`%`,`&`,`*`,`+`,`/`,`<`,`>`,`=`,`?`,`$`,`@`,`7`,`3`,`x`,`\\`,`~`,`^`],s=[...i,...a,...o],c=i.length+a.length,l=2.6,u=[.043,.047,.063],d=[.239,.231,.953],ee=[.7,.89,.24],f=`#version 300 es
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
}`,p=`#version 300 es
precision mediump float;
in vec2 v_uv;
in vec4 v_col;
uniform sampler2D u_tex;
out vec4 o;
void main() {
  float a = texture(u_tex, v_uv).a * v_col.a;
  o = vec4(v_col.rgb * a, a);
}`,m=(e,t,n)=>Math.min(n,Math.max(t,e)),h=e=>e==null||e===``||Number.isNaN(+e)?null:+e;function te(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function g(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!=null&&(r.innerHTML=n),r}function _(e,n={}){let i={p:h(n.p),mx:h(n.mx),my:h(n.my),t:h(n.t),reduced:n.reduced===!0||n.reduced===1||n.reduced===`1`},a=i.reduced||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,o=i.t!==null,c=i.mx!==null&&i.my!==null,_=g(`section`,`footer footer-js`);_.setAttribute(`aria-label`,`SAII — join`),a&&_.classList.add(`footer-reduced`);let y=g(`div`,`footer-top`);y.append(g(`p`,`footer-lede`,`The AI club at WU Vienna. Learn AI by doing, at your level.`));let b=g(`div`,`footer-cta`);b.append(g(`a`,`pill solid`,`I’m a student`),g(`a`,`pill ghost`,`I’m a company`)),Object.assign(b.children[0].dataset,{cta:`footer-student`,mateSay:`start here`}),Object.assign(b.children[1].dataset,{cta:`footer-company`,mateSay:`for teams`}),b.children[0].href=t.level,b.children[1].href=t.introCall,y.append(b);let x=g(`div`,`footer-gap`),S=g(`div`,`footer-mark`),C=g(`canvas`,`footer-canvas`);C.setAttribute(`role`,`img`),C.setAttribute(`aria-label`,`SAII`);let w=g(`a`,`footer-i`,`
    <svg class="footer-i-shape" aria-hidden="true"><path class="footer-i-glow"/><path class="footer-i-line"/></svg>
    <span class="footer-i-bubble" aria-hidden="true"><span>Find your level&nbsp;&rarr;</span></span>
    <span class="footer-i-note" aria-hidden="true">Click the I.</span>`);w.href=t.level,w.setAttribute(`aria-label`,`I: find your level`),Object.assign(w.dataset,{cta:`footer-i`,mateSay:`click the I`}),w.hidden=!0,S.append(C,w);let T=g(`footer`,`footer-bottom`),E=g(`nav`);E.setAttribute(`aria-label`,`Social and legal`);let ne=g(`ul`,`footer-links`);for(let[e,t,n]of r){let r=g(`li`),i=g(`a`,null,e);i.href=t,n&&(i.target=`_blank`,i.rel=`noopener noreferrer`),r.append(i),ne.append(r)}E.append(ne),T.append(E,g(`span`,`footer-meta`,`© 2026 SAII · WU Vienna`)),_.append(y,x,S,T),e.append(_);let D=!1,O=0,k=!1,A=null,re=performance.now(),ie=()=>o?i.t:(performance.now()-re)/1e3,j=null,ae=0,oe=0,M={x:-1e4,y:-1e4,tx:-1e4,ty:-1e4,str:0,vel:0,target:0,down:!1},N=null,P=null,F=null,se=null,ce=null,I={},le=0,L=null,R=null;if(N=C.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,powerPreference:`high-performance`}),N)try{P=v(N,f,p);for(let e of[`u_view`,`u_quad`,`u_time`,`u_p`,`u_str`,`u_R`,`u_reduced`,`u_hot`,`u_ptr`,`u_atlas`,`u_ink`,`u_indigo`,`u_lime`,`u_tex`])I[e]=N.getUniformLocation(P,e);F=N.createVertexArray(),se=N.createBuffer(),ce=N.createTexture(),N.bindVertexArray(F),N.bindBuffer(N.ARRAY_BUFFER,se);let e=N.getAttribLocation(P,`a_pos`),t=N.getAttribLocation(P,`a_info`);N.enableVertexAttribArray(e),N.vertexAttribPointer(e,2,N.FLOAT,!1,24,0),N.vertexAttribDivisor(e,1),N.enableVertexAttribArray(t),N.vertexAttribPointer(t,4,N.FLOAT,!1,24,8),N.vertexAttribDivisor(t,1),N.bindVertexArray(null),C.addEventListener(`webglcontextlost`,z)}catch(e){console.warn(`[footer] WebGL init failed, falling back to 2D`,e),N=null}N||(L=C.getContext(`2d`));function z(e){e.preventDefault(),J()}function B(){if(D)return;let e=S.clientWidth;if(!e)return;let t=window.innerHeight;ae=e,oe=t;let n=_.clientWidth,r=Math.min(window.devicePixelRatio||1,2),a=document.createElement(`canvas`).getContext(`2d`);a.font=`700 200px Geist, system-ui, sans-serif`;let o=a.measureText(`H`).actualBoundingBoxAscent||142,l=e=>{let t=a.measureText(e);return{l:t.actualBoundingBoxLeft,w:t.actualBoundingBoxLeft+t.actualBoundingBoxRight}},u=l(`S`),d=l(`A`),ee=l(`I`),f=e=>e/o,p=Math.max(f(ee.w),.235),h=p*1.95,g=.06,v=n<640,y,b,x,w,T;if(v){let t=f(u.w)+f(d.w)+g;y=Math.round(m(e*.52,80,e/t*1.05)),b=e/(t*y),x=m(e/52,5,9),w=Math.max(6,Math.round(y/(x*1.45))),T=2}else{let n=f(u.w)+f(d.w)+h*2+g*3,r=e/n,i=Math.max(t*.54,120);y=Math.round(m(i,r/1.38,r)),b=e/(n*y),x=m(e/225,4.4,10),w=Math.max(6,Math.round(y/(x*1.45))),T=0}let E=y/w,ne=v?2:1,O=w*ne+T*(ne-1),k=O*E,A=Math.floor(e/x),re=(e-A*x)/2,ie=200*y/o,P=ie/200,F=Math.ceil(e),I=Math.ceil(k),L=document.createElement(`canvas`);L.width=F,L.height=I;let z=L.getContext(`2d`,{willReadFrequently:!0});z.fillStyle=`#000`,z.font=`700 ${ie}px Geist, system-ui, sans-serif`;let B=[];z.setTransform(b,0,0,1,0,0);let V=0;z.fillText(`S`,V+u.l*P,y),B.push([V*b,(V+u.w*P)*b,0,y]),V+=u.w*P+g*y,z.fillText(`A`,V+d.l*P,y),B.push([V*b,(V+d.w*P)*b,0,y]),V+=d.w*P+g*y,z.setTransform(1,0,0,1,0,0);let H=v?(w+T)*E:0;for(let e=0;e<2;e++){let t,n,r;if(!v)t=Math.max(3,Math.round(h*y*b/x)),r=Math.min(Math.round((V*b-re)/x),A-t),n=Math.max(1,Math.round(p*y*b/x));else{let i=Math.max(1,Math.round(g*y*b/x));t=Math.floor((A-i)/2),r=e===0?0:A-t,n=Math.max(1,Math.min(Math.round(p*y*Math.min(b,1.45)/x),Math.round(t*.44)))}(t-n)%2&&n++;let i=Math.max(1,Math.round(.175*y/E)),a=re+r*x,o=t*x;z.fillRect(a,H,o,i*E),z.fillRect(a+(t-n)/2*x,H,n*x,y),z.fillRect(a,H+y-i*E,o,i*E),B.push([a,a+o,H,H+y]),e===1&&ue(a,H,o,y,i*E,(t-n)/2*x,n*x),V+=h*y+g*y}let U=z.getImageData(0,0,F,I).data,de=(e,t)=>{let n=Math.min(F-1,Math.max(0,e|0)),r=Math.min(I-1,Math.max(0,t|0));return U[(r*F+n)*4+3]},fe=m(v?e*.19:y*.27,48,170),G=Math.round(Math.min(fe*.6,56)),pe=x*1.45,K=n,q=k+G*2,J=-S.offsetLeft;Object.assign(C.style,{left:`${J}px`,top:`${-G}px`,width:`${K}px`,height:`${q}px`}),S.style.height=`${k}px`,C.width=Math.round(K*r),C.height=Math.round(q*r);let Y=Math.ceil(x*r),X=Math.ceil(E*r),me=[Y/r,X/r],he=te(23057+A*7+O),Z=[];for(let e=0;e<O;e++)for(let t=0;t<A;t++){let n=0,i=0,a=0,o=re+t*x,s=e*E;for(let e=0;e<4;e++)for(let t=0;t<4;t++)de(o+(t+.5)/4*x,s+(e+.5)/4*E)>110&&(n++,e<2?i++:a++);let c=n/16,l=he(),u=he();if(c<.22)continue;let d;d=c>=.5?l<.25?0:l<.5?1:l<.84?2:3:i>a*1.5?5:a>i*1.5?l<.6?4:6:7;let ee=o+x/2,f=s+E/2,p=0;for(let e=0;e<B.length;e++)ee>=B[e][0]-x&&f>=B[e][2]-E&&f<=B[e][3]+E&&(p=e);let h=m(e/O*.8+t/A*.12+.08*u,0,1),te=-J+ee,g=G+s+E/2,_=Math.round(te*r-Y/2)/r,v=Math.round(g*r-X/2)/r;Z.push(_,v,d,p,h,c)}le=Z.length/6,_.dataset.glyphs=String(le);let Q=Y+2;R=document.createElement(`canvas`),R.width=Q*s.length,R.height=X;let $=R.getContext(`2d`);$.fillStyle=`#fff`,$.textAlign=`center`,$.textBaseline=`alphabetic`,$.font=`500 ${pe*r}px "Geist Mono", ui-monospace, monospace`;let ge=$.measureText(`0`).actualBoundingBoxAscent||pe*r*.71;if(s.forEach((e,t)=>$.fillText(e,t*Q+1+Y/2,Math.round(X/2+ge/2))),j={W:e,H:y,R:fe,cssW:K,cssH:q,dpr:r,quad:me,stride:Q,gw:Y,margin:G,offX:J,data:new Float32Array(Z)},N&&(N.bindBuffer(N.ARRAY_BUFFER,se),N.bufferData(N.ARRAY_BUFFER,j.data,N.STATIC_DRAW),N.bindTexture(N.TEXTURE_2D,ce),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),N.texImage2D(N.TEXTURE_2D,0,N.RGBA,N.RGBA,N.UNSIGNED_BYTE,R),N.texParameteri(N.TEXTURE_2D,N.TEXTURE_MIN_FILTER,N.LINEAR),N.texParameteri(N.TEXTURE_2D,N.TEXTURE_MAG_FILTER,N.LINEAR),N.texParameteri(N.TEXTURE_2D,N.TEXTURE_WRAP_S,N.CLAMP_TO_EDGE),N.texParameteri(N.TEXTURE_2D,N.TEXTURE_WRAP_T,N.CLAMP_TO_EDGE)),c){let e=_.getBoundingClientRect(),t=C.getBoundingClientRect();M.x=M.tx=i.mx*e.width-(t.left-e.left),M.y=M.ty=i.my*e.height-(t.top-e.top),M.str=M.target=1}W()}function ue(e,t,n,r,i,a,o){Object.assign(w.style,{left:`${e}px`,top:`${t}px`,width:`${n}px`,height:`${r}px`});let s=w.querySelector(`svg`);Object.assign(s.style,{left:`-7px`,top:`-7px`}),s.setAttribute(`width`,n+14),s.setAttribute(`height`,r+14);let c=a,l=a+o,u=`M${[[-7,-7],[n+7,-7],[n+7,i+7],[l+7,i+7],[l+7,r-i-7],[n+7,r-i-7],[n+7,r+7],[-7,r+7],[-7,r-i-7],[c-7,r-i-7],[c-7,i+7],[-7,i+7]].map(([e,t])=>`${(e+7).toFixed(1)} ${(t+7).toFixed(1)}`).join(`L`)}Z`;w.querySelectorAll(`path`).forEach(e=>e.setAttribute(`d`,u)),w.hidden=!1;let d=w.querySelector(`.footer-i-bubble`);w.style.setProperty(`--bubble-w`,`${d.offsetWidth}px`),w.style.setProperty(`--bubble-h`,`${d.offsetHeight}px`)}let V=0,H=0,U=e=>()=>{H=e,K()?(V=e,W()):q()};w.addEventListener(`pointerenter`,U(1)),w.addEventListener(`pointerleave`,U(0)),w.addEventListener(`focus`,U(1)),w.addEventListener(`blur`,U(0));function de(e){return i.p===null?a||o?1:A===null?0:m((e-A)/l,0,1):m(i.p,0,1)}function W(){if(!j||D)return;let e=ie(),t=de(e),n=j;if(N){if(N.viewport(0,0,C.width,C.height),N.clearColor(0,0,0,0),N.clear(N.COLOR_BUFFER_BIT),!le)return;N.enable(N.BLEND),N.blendFunc(N.ONE,N.ONE_MINUS_SRC_ALPHA),N.useProgram(P),N.bindVertexArray(F),N.activeTexture(N.TEXTURE0),N.bindTexture(N.TEXTURE_2D,ce),N.uniform1i(I.u_tex,0),N.uniform2f(I.u_view,n.cssW,n.cssH),N.uniform2f(I.u_quad,n.quad[0],n.quad[1]),N.uniform1f(I.u_time,e),N.uniform1f(I.u_p,t),N.uniform1f(I.u_str,M.str),N.uniform1f(I.u_R,n.R),N.uniform1f(I.u_reduced,+!!a),N.uniform1f(I.u_hot,V),N.uniform2f(I.u_ptr,M.x,M.y),N.uniform3f(I.u_atlas,n.stride,n.gw,R.width),N.uniform3f(I.u_ink,...u),N.uniform3f(I.u_indigo,...d),N.uniform3f(I.u_lime,...ee),N.drawArraysInstanced(N.TRIANGLE_STRIP,0,4,le),N.bindVertexArray(null)}else L&&fe(t)}function fe(e){let t=j,n=t.data,r=L;r.setTransform(t.dpr,0,0,t.dpr,0,0),r.clearRect(0,0,t.cssW,t.cssH);let i={},a=e=>{let t=e.join();if(i[t])return i[t];let n=document.createElement(`canvas`);n.width=R.width,n.height=R.height;let r=n.getContext(`2d`);return r.drawImage(R,0,0),r.globalCompositeOperation=`source-in`,r.fillStyle=`rgb(${e.map(e=>Math.round(e*255)).join(`,`)})`,r.fillRect(0,0,n.width,n.height),i[t]=n},o=a(u),s=a(d);for(let i=0;i<n.length;i+=6){if(n[i+4]>e*1.3)continue;let a=n[i+3]>2.5?s:o;r.globalAlpha=n[i+2]<4?.93:.8,r.drawImage(a,n[i+2]*t.stride+1,0,t.gw,R.height,n[i],n[i+1],t.quad[0],t.quad[1])}r.globalAlpha=1}let G=performance.now();function pe(e){if(O=0,D)return;let t=Math.min(.05,(e-G)/1e3);if(G=e,!c){let e=1-Math.exp(-t*16);M.x+=(M.tx-M.x)*e,M.y+=(M.ty-M.y)*e;let n=2*Math.sqrt(90)*.62;M.vel+=((M.target-M.str)*90-M.vel*n)*t,M.str=m(M.str+M.vel*t,-.2,1.2)}V+=(H-V)*(1-Math.exp(-t*9)),W(),k&&!K()&&(O=requestAnimationFrame(pe))}let K=()=>a||o&&(c||i.p!==null);function q(){!O&&!D&&(G=performance.now(),O=requestAnimationFrame(pe))}function J(){O&&cancelAnimationFrame(O),O=0}function Y(){_.classList.contains(`footer-in`)||(_.classList.add(`footer-in`),A===null&&(A=ie()))}i.p===null?(a||o)&&_.classList.add(`footer-in`):i.p>0&&_.classList.add(`footer-in`);let X=new IntersectionObserver(e=>{for(let t of e)k=t.isIntersecting,k?((t.intersectionRatio>.2||t.intersectionRect.height>window.innerHeight*.35)&&i.p===null&&Y(),K()?W():q()):J()},{threshold:[0,.05,.1,.2,.3,.5,1],rootMargin:`-1px 0px`});function me(e){let t=C.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]}function he(e){if(c||e.pointerType!==`mouse`&&!M.down)return;let[t,n]=me(e);M.target===0&&M.str<.05&&(M.x=t,M.y=n),M.tx=t,M.ty=n,M.target=1,K()&&(M.x=t,M.y=n,M.str=1,W())}function Z(e){e.pointerType!==`mouse`&&(M.down=!0,he(e))}function Q(e){e.pointerType!==`mouse`&&(M.down=!1),$()}function $(){c||(M.target=0,K()&&(M.str=0,W()))}function ge(e){e.pointerType===`mouse`&&$()}_.addEventListener(`pointermove`,he,{passive:!0}),_.addEventListener(`pointerdown`,Z,{passive:!0}),_.addEventListener(`pointerup`,Q,{passive:!0}),_.addEventListener(`pointercancel`,Q,{passive:!0}),_.addEventListener(`pointerleave`,ge,{passive:!0});let _e=0,ve=new ResizeObserver(()=>{let e=S.clientWidth,t=window.innerHeight;Math.abs(e-ae)<1&&Math.abs(t-oe)<120||(cancelAnimationFrame(_e),_e=requestAnimationFrame(B))}),ye=()=>{(Math.abs(window.innerHeight-oe)>=120||Math.abs(S.clientWidth-ae)>=1)&&(cancelAnimationFrame(_e),_e=requestAnimationFrame(B))};return window.addEventListener(`resize`,ye),(document.fonts?Promise.race([Promise.all([document.fonts.load(`700 100px Geist`),document.fonts.load(`500 20px "Geist Mono"`)]),new Promise(e=>setTimeout(e,3e3))]).catch(()=>{}):Promise.resolve()).then(()=>{D||(B(),ve.observe(_),X.observe(_))}),{destroy(){D=!0,J(),cancelAnimationFrame(_e),X.disconnect(),ve.disconnect(),window.removeEventListener(`resize`,ye),_.removeEventListener(`pointermove`,he),_.removeEventListener(`pointerdown`,Z),_.removeEventListener(`pointerup`,Q),_.removeEventListener(`pointercancel`,Q),_.removeEventListener(`pointerleave`,ge),N&&(C.removeEventListener(`webglcontextlost`,z),N.deleteBuffer(se),N.deleteTexture(ce),N.deleteVertexArray(F),N.deleteProgram(P),N.getExtension(`WEBGL_lose_context`)?.loseContext()),_.remove()}}}function v(e,t,n){let r=(t,n)=>{let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r));return r},i=e.createProgram(),a=r(e.VERTEX_SHADER,t),o=r(e.FRAGMENT_SHADER,n);if(e.attachShader(i,a),e.attachShader(i,o),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw Error(e.getProgramInfoLog(i));return e.deleteShader(a),e.deleteShader(o),i}export{n,_ as t};