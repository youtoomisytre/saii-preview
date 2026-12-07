import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{t}from"./links-CWt2JFbz.js";var n=e({mount:()=>m}),r={before:`/saii-preview/assets/companies/office-before.jpg`,after:`/saii-preview/assets/companies/office-after.jpg`,paperA:[245.8,245.3,241.7],paperB:[244.2,243.5,240.7],minVisible:.84,anchorY:.19,clockA:{x:1555/1774,y:171/887,r:121/887,cover:.8},clockB:{x:1555/1774,y:171.5/887,r:121/887,cover:.8},lampA:{x:438/1774,y:392/887,r:.065,amount:.2},lampB:{x:438/1774,y:392/887,r:.065,amount:.1},fixB:{dx:0,dy:0,s:1}},i=[[`AI onboarding for teams`,`#onboarding`],[`In-house workshops`,`#workshops`],[`Prototype sprint`,`#sprint`],[`Hire AI-ready talent`,`#talent`],[`Speak at SAII Talks`,`#talks`]],a=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),o=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,s=e=>1-(1-e)**3,c=2.4;function l(e){return e=a(e),e<.58?1+-.65*o(e/.58):.35+(.5-.35)*s((e-.58)/.42)}var u=`#version 300 es
in vec2 aPos; void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`,d=`#version 300 es
precision highp float;
out vec4 fragColor;
uniform sampler2D uA, uB;
uniform vec2 uRes;          // canvas px
uniform vec4 uRect;         // picture rect, canvas px, top-left origin: x y w h
uniform vec4 uFixB;         // AFTER alignment: dx dy s -
uniform vec3 uPaperA, uPaperB; // artwork background colours (0..1)
uniform float uX;           // divider, canvas px
uniform float uBand;        // half width of the dissolve band, px
uniform float uCell;        // halftone cell, px
uniform float uHard;        // 1 = plain hard edge (reduced motion)
uniform vec4 uFade;         // visible picture span: left right (px) + fade widths x y
uniform vec4 uClockA, uClockB; // centre xy px, radius px, cover share
uniform vec2 uHands;        // hour, minute angle (radians, clockwise from 12)
uniform vec4 uLampA, uLampB;   // centre xy px, sigma px, amount

vec2 P(){ return vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y); }
float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
float bayer4(vec2 a){ return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float segD(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }

vec3 overlay(vec3 col, vec2 p, vec4 clk, vec4 lamp){
  vec2 dl = p - lamp.xy;
  float q = dot(dl, dl) / (2.0 * lamp.z * lamp.z);
  if (q < 5.0) col *= mix(vec3(1.0), vec3(1.0, 0.54, 0.12), exp(-q) * lamp.w);
  float d = length(p - clk.xy);
  if (clk.z > 0.0 && d < clk.z) {
    float aa = 0.9;
    float c = 1.0 - smoothstep(clk.z * clk.w - aa, clk.z * clk.w + aa, d);
    col = mix(col, vec3(1.0), c);
    vec2 hd = vec2(sin(uHands.x), -cos(uHands.x));
    vec2 md = vec2(sin(uHands.y), -cos(uHands.y));
    float wH = max(clk.z * 0.034, 1.1), wM = max(clk.z * 0.024, 0.8);
    float h = 1.0 - smoothstep(wH - aa, wH + aa, segD(p, clk.xy, clk.xy + hd * clk.z * 0.6));
    float m = 1.0 - smoothstep(wM - aa, wM + aa, segD(p, clk.xy, clk.xy + md * clk.z * 0.86));
    float cap = 1.0 - smoothstep(clk.z * 0.07 - aa, clk.z * 0.07 + aa, d);
    float pin = 1.0 - smoothstep(clk.z * 0.022 - aa * 0.5, clk.z * 0.022 + aa * 0.5, d);
    col = mix(col, vec3(0.06), max(max(h, m), cap) * (1.0 - pin * 0.9));
  }
  return col;
}

// one picture per pixel; uv is linear in p, so the mip gradients are constants (safe inside branches)
vec3 pic(float side, vec2 p, float blur){
  vec2 uv = (p - uRect.xy) / uRect.zw;
  vec2 gx = vec2(blur / uRect.z, 0.0), gy = vec2(0.0, blur / uRect.w);
  if (side < 0.5) return overlay(clamp(textureGrad(uA, uv, gx, gy).rgb / uPaperA, 0.0, 1.0), p, uClockA, uLampA);
  vec2 ub = (uv - 0.5) / uFixB.z + 0.5 - uFixB.xy;
  return overlay(clamp(textureGrad(uB, ub, gx / uFixB.z, gy / uFixB.z).rgb / uPaperB, 0.0, 1.0), p, uClockB, uLampB);
}

void main(){
  vec2 p = P();
  vec2 cell = floor(p / uCell);
  vec2 cc = (cell + 0.5) * uCell;
  float d = (cc.x - uX) / uBand;            // -1..1 inside the band
  float thr = mix(bayer4(cell), hash(cell), 0.45);
  float side = uHard > 0.5 ? step(uX, p.x) : step(thr, clamp(0.5 + 0.5 * d, 0.0, 1.0));
  vec3 col = pic(side, p, 1.0);
  float k = (1.0 - abs(d));
  if (uHard < 0.5 && k > 0.0) {
    // halftone re-drawing of the picture near the line: ink becomes round dots
    vec3 s = pic(side, cc, 4.0);
    float ink = 1.0 - dot(s, vec3(0.299, 0.587, 0.114));
    // a faint dot even on blank paper, so the band reads as a screen of dots the picture passes through
    float r = 0.1 * k + sqrt(clamp(ink * 2.2, 0.0, 1.0)) * 0.44;
    vec2 j = (vec2(hash(cell + 3.1), hash(cell + 9.7)) - 0.5) * 0.22 * k;
    float dist = length((p - cc) / uCell - j);
    float aa = 0.8 / uCell;
    float dotm = 1.0 - smoothstep(r - aa, r + aa, dist);
    dotm *= step(k * 0.28, hash(cell + 17.0));   // scattered empty cells: the picture breaks up
    float chroma = max(s.r, max(s.g, s.b)) - min(s.r, min(s.g, s.b));
    vec3 inkc = mix(vec3(0.06), s * 0.82, step(0.1, chroma));
    inkc = mix(vec3(0.62), inkc, smoothstep(0.03, 0.3, ink));
    vec3 ht = mix(vec3(1.0), inkc, dotm);
    col = mix(col, ht, smoothstep(0.0, 0.85, k));
  }
  // feather the visible picture into the paper
  float fx = smoothstep(uFade.x, uFade.x + uFade.z, p.x) * smoothstep(uFade.y, uFade.y - uFade.z, p.x);
  float fy = smoothstep(0.0, uFade.w, p.y) * smoothstep(uRes.y, uRes.y - uFade.w, p.y);
  col = mix(vec3(1.0), col, fx * fy);
  fragColor = vec4(col, 1.0);
}`;function f(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!=null&&(r.innerHTML=n),r}function p(e){return new Promise((t,n)=>{let r=new Image;r.decoding=`async`,r.onload=()=>t(r),r.onerror=()=>n(Error(`companies: cannot load `+e)),r.src=e})}function m(e,n={}){let o=window.matchMedia(`(prefers-reduced-motion: reduce)`),s=!!n.reduced||o.matches,m=n.x!=null||n.p!=null,h=f(`section`,`companies`);h.setAttribute(`aria-labelledby`,`companies-title`),h.innerHTML=`
    <div class="companies-head">
      <div class="companies-copy">
        <p class="companies-kicker">For companies</p>
        <h2 class="companies-title" id="companies-title">We help teams and businesses.</h2>
        <p class="companies-sub">From first prompts to working automations, at every skill level.</p>
      </div>
      <div class="companies-actions">
        <a class="pill solid companies-cta" href="${t.introCall}" data-cta="companies-head" data-mate-say="book a call">Book a free intro call</a>
        <a class="companies-student" href="${t.level}" data-cta="companies-student" data-mate-say="students too">Student? Practise on real cases&nbsp;&rarr;</a>
      </div>
    </div>
    <div class="companies-scene">
      <canvas class="companies-canvas" aria-hidden="true"></canvas>
      <span class="companies-tag companies-tag-before" aria-hidden="true">BEFORE</span>
      <span class="companies-tag companies-tag-after" aria-hidden="true">AFTER</span>
      <div class="companies-divider">
        <div class="companies-line"></div>
        <div class="companies-handle" role="slider" tabindex="0" aria-label="Before and after: drag to compare"
             aria-orientation="horizontal" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="50% before, 50% after">
          <svg viewBox="0 0 26 14" aria-hidden="true"><path d="M8 1.5 1.5 7 8 12.5ZM18 1.5 24.5 7 18 12.5Z" fill="currentColor"/></svg>
        </div>
      </div>
    </div>
    <div class="companies-foot">
      <ul class="companies-services" aria-label="What we offer companies">
        ${i.map(([e,t],n)=>`<li><a href="${t}"><span>0${n+1}</span>${e}</a></li>`).join(``)}
      </ul>
      <p class="companies-hint" aria-hidden="true">Drag to compare</p>
    </div>`,e.appendChild(h);let g=h.querySelector(`.companies-scene`),_=h.querySelector(`.companies-canvas`),v=h.querySelector(`.companies-divider`),y=h.querySelector(`.companies-handle`),b=h.querySelector(`.companies-tag-before`),x=h.querySelector(`.companies-tag-after`),S={x:s?.5:1,v:0,target:s?.5:1,dragging:!1,pointerId:null,lastPX:0,lastPT:0,dragV:0,demo:s||m?`off`:`wait`,demoT0:0,band:42,w:1,h:1,dpr:1,span:[0,1],rect:[0,0,1,1],visible:!1,raf:0,last:0,ready:!1,valueNow:-1,tagAOn:null,tagBOn:null};n.x==null?n.p!=null&&(S.x=S.target=s?.5:l(n.p)):S.x=S.target=a(n.x);let C=_.getContext(`webgl2`,{antialias:!1,alpha:!1,powerPreference:`high-performance`}),w,T={},E,D,O,k;if(C){let e=(e,t)=>{let n=C.createShader(e);if(C.shaderSource(n,t),C.compileShader(n),!C.getShaderParameter(n,C.COMPILE_STATUS))throw Error(C.getShaderInfoLog(n));return n};w=C.createProgram(),C.attachShader(w,e(C.VERTEX_SHADER,u)),C.attachShader(w,e(C.FRAGMENT_SHADER,d)),C.linkProgram(w),C.useProgram(w);let t=C.createBuffer();C.bindBuffer(C.ARRAY_BUFFER,t),C.bufferData(C.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),C.STATIC_DRAW);let n=C.getAttribLocation(w,`aPos`);C.enableVertexAttribArray(n),C.vertexAttribPointer(n,2,C.FLOAT,!1,0,0);for(let e of[`uA`,`uB`,`uRes`,`uRect`,`uFixB`,`uPaperA`,`uPaperB`,`uX`,`uBand`,`uCell`,`uHard`,`uFade`,`uClockA`,`uClockB`,`uHands`,`uLampA`,`uLampB`])T[e]=C.getUniformLocation(w,e);C.uniform1i(T.uA,0),C.uniform1i(T.uB,1),C.uniform3f(T.uPaperA,r.paperA[0]/255,r.paperA[1]/255,r.paperA[2]/255),C.uniform3f(T.uPaperB,r.paperB[0]/255,r.paperB[1]/255,r.paperB[2]/255),C.uniform4f(T.uFixB,r.fixB.dx,r.fixB.dy,r.fixB.s,0)}let A=C?null:_.getContext(`2d`);function j(e,t){let n=C.createTexture();return C.activeTexture(C.TEXTURE0+e),C.bindTexture(C.TEXTURE_2D,n),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,!1),C.texImage2D(C.TEXTURE_2D,0,C.RGB,C.RGB,C.UNSIGNED_BYTE,t),C.texParameteri(C.TEXTURE_2D,C.TEXTURE_WRAP_S,C.CLAMP_TO_EDGE),C.texParameteri(C.TEXTURE_2D,C.TEXTURE_WRAP_T,C.CLAMP_TO_EDGE),C.texParameteri(C.TEXTURE_2D,C.TEXTURE_MAG_FILTER,C.LINEAR),C.generateMipmap(C.TEXTURE_2D),C.texParameteri(C.TEXTURE_2D,C.TEXTURE_MIN_FILTER,C.LINEAR_MIPMAP_LINEAR),n}function M(){let e=g.getBoundingClientRect();if(S.w=Math.max(1,e.width),S.h=Math.max(1,e.height),S.dpr=Math.min(window.devicePixelRatio||1,2,Math.sqrt(3e6/(S.w*S.h))),_.width=Math.round(S.w*S.dpr),_.height=Math.round(S.h*S.dpr),!O)return;let t=O.naturalWidth,n=O.naturalHeight,i=Math.min(Math.max(S.w/t,S.h/n),S.h/(n*r.minVisible)),a=t*i,o=n*i,s=(S.w-a)/2,c=(S.h-o)*r.anchorY;S.rect=[s,c,a,o],S.span=[Math.max(0,s),Math.min(S.w,s+a)];let l=Math.max(10,c+10),u=Math.max(0,s)+10;b.style.transform=`translate(${u}px, ${l}px)`,x.style.left=`auto`,x.style.right=`0`,x.style.transform=`translate(${-u}px, ${l}px)`,S.tagBox=[u+b.offsetWidth+14,S.w-u-x.offsetWidth-14],S.tagAOn=S.tagBOn=null,N()}function N(){if(!C||!O)return;let e=S.dpr,[t,n,i,a]=S.rect;C.viewport(0,0,_.width,_.height),C.uniform2f(T.uRes,_.width,_.height),C.uniform4f(T.uRect,t*e,n*e,i*e,a*e),C.uniform1f(T.uCell,Math.max(3,Math.round(4.5*e))),C.uniform1f(T.uHard,+!!s);let o=(t>=0?Math.min(120,i*.06):Math.min(56,S.w*.04))*e;C.uniform4f(T.uFade,S.span[0]*e,S.span[1]*e,o,Math.min(26,S.h*.05)*e);let c=r=>[(t+r.x*i)*e,(n+r.y*a)*e,r.r*a*e,r.cover],l=r=>[(t+r.x*i)*e,(n+r.y*a)*e,r.r*a*e,r.amount],u=e=>({...e,x:(e.x+r.fixB.dx-.5)*r.fixB.s+.5,y:(e.y+r.fixB.dy-.5)*r.fixB.s+.5,r:e.r*r.fixB.s});C.uniform4f(T.uClockA,...c(r.clockA)),C.uniform4f(T.uClockB,...c(u(r.clockB))),S.lampA=l(r.lampA),S.lampB=l(u(r.lampB))}let P=e=>S.span[0]+e*(S.span[1]-S.span[0]);function F(e){let t=P(S.x);v.style.transform=`translate3d(${t}px,0,0)`;let n=t>(S.tagBox?.[0]??0),r=t<(S.tagBox?.[1]??1e9);n!==S.tagAOn&&(b.style.opacity=n?`1`:`0`,S.tagAOn=n),r!==S.tagBOn&&(x.style.opacity=r?`1`:`0`,S.tagBOn=r);let i=Math.round(S.x*100);if(i!==S.valueNow&&(S.valueNow=i,y.setAttribute(`aria-valuenow`,String(i)),y.setAttribute(`aria-valuetext`,`${i}% before, ${100-i}% after`)),!S.ready)return;if(A){let e=A,n=S.dpr,[r,i,a,o]=S.rect;e.setTransform(n,0,0,n,0,0),e.fillStyle=`#fff`,e.fillRect(0,0,S.w,S.h),e.drawImage(k,r,i,a,o),e.save(),e.beginPath(),e.rect(0,0,t,S.h),e.clip(),e.drawImage(O,r,i,a,o),e.restore();return}let a=S.dpr;C.uniform1f(T.uX,t*a),C.uniform1f(T.uBand,S.band*a);let o=16+7*S.x;C.uniform2f(T.uHands,o%12/12*Math.PI*2,o%1*Math.PI*2);let c=s||m?1:.84+.16*Math.sin(e/1e3*(Math.PI*2/4.6));C.uniform4f(T.uLampA,S.lampA[0],S.lampA[1],S.lampA[2],S.lampA[3]*c),C.uniform4f(T.uLampB,S.lampB[0],S.lampB[1],S.lampB[2],S.lampB[3]*c),C.drawArrays(C.TRIANGLES,0,3)}let I=2*Math.sqrt(170)*.92;function L(e){S.raf=0;let t=Math.min(.05,S.last?(e-S.last)/1e3:1/60);S.last=e;let n=S.x;if(S.demo===`run`){let t=(e-S.demoT0)/1e3/c;S.x=S.target=l(t),t>=1&&(S.demo=`done`)}else if(s)S.x=S.target;else{let e=170*(S.target-S.x)-I*S.v;S.v+=e*t,S.x+=S.v*t,Math.abs(S.target-S.x)<4e-4&&Math.abs(S.v)<.002&&(S.x=S.target,S.v=0)}let r=Math.abs(S.x-n)/Math.max(t,.001)*(S.span[1]-S.span[0]),i=42+Math.min(40,r*.03);S.band+=(i-S.band)*Math.min(1,t*10);let a=S.demo===`run`||S.dragging||S.x!==S.target||Math.abs(S.band-42)>.3;S.idleTick=a?0:(S.idleTick||0)+1,(a||S.idleTick%2==1)&&F(e),S.visible&&(a||!s&&!m)&&(S.raf=requestAnimationFrame(L))}let R=()=>{S.raf||=(S.last=0,requestAnimationFrame(L))};function z(){if(S.demo!==`wait`||!S.ready)return;let e=g.getBoundingClientRect(),t=window.innerHeight;e.top<t*.62&&e.bottom>t*.3&&(S.demo=`run`,S.demoT0=performance.now(),R())}let B=()=>{S.visible&&z()};window.addEventListener(`scroll`,B,{passive:!0});let V=new IntersectionObserver(e=>{S.visible=e[0].isIntersecting,S.visible&&(z(),R())},{rootMargin:`-1px 0px`});V.observe(g);let H=e=>a((e-g.getBoundingClientRect().left-S.span[0])/Math.max(1,S.span[1]-S.span[0]));function U(){(S.demo===`run`||S.demo===`wait`)&&(S.demo=`done`,S.v=0)}function W(e){if(e.button!==0||!S.ready||e.target.closest(`a`))return;U(),S.dragging=!0,S.pointerId=e.pointerId,S.lastPX=e.clientX,S.lastPT=e.timeStamp,S.dragV=0;let t=e.target===y||y.contains(e.target);(e.pointerType===`mouse`||t)&&(S.target=H(e.clientX));try{g.setPointerCapture(e.pointerId)}catch{}h.classList.add(`is-dragging`),e.pointerType===`mouse`&&e.preventDefault(),t&&y.focus({preventScroll:!0}),R()}function G(e){if(!S.dragging||e.pointerId!==S.pointerId)return;let t=Math.max(1,e.timeStamp-S.lastPT),n=(e.clientX-S.lastPX)/Math.max(1,S.span[1]-S.span[0])/(t/1e3);S.dragV=S.dragV*.6+n*.4,S.lastPX=e.clientX,S.lastPT=e.timeStamp,S.target=H(e.clientX),R()}function K(e){if(!S.dragging||e.pointerId!==S.pointerId)return;S.dragging=!1,h.classList.remove(`is-dragging`);let t=e.timeStamp-S.lastPT>90;!s&&!t&&e.type!==`pointercancel`&&(S.target=a(S.target+a(S.dragV,-3,3)*.09)),R()}g.addEventListener(`pointerdown`,W),g.addEventListener(`pointermove`,G),g.addEventListener(`pointerup`,K),g.addEventListener(`pointercancel`,K);function q(e){let t=e.shiftKey?.15:.05,n=S.target;switch(e.key){case`ArrowLeft`:case`ArrowDown`:n-=t;break;case`ArrowRight`:case`ArrowUp`:n+=t;break;case`PageDown`:n-=.2;break;case`PageUp`:n+=.2;break;case`Home`:n=0;break;case`End`:n=1;break;default:return}e.preventDefault(),U(),S.target=a(Math.round(n*100)/100),R()}y.addEventListener(`keydown`,q);let J=()=>{M(),F(performance.now()),R()},Y=new ResizeObserver(J);Y.observe(g),window.addEventListener(`resize`,J);let X=!1;return Promise.all([p(r.before),p(r.after)]).then(([e,t])=>{X||(O=e,k=t,C&&(E=j(0,e),D=j(1,t)),S.ready=!0,h.classList.add(`is-ready`),M(),F(performance.now()),z(),R())}).catch(e=>console.error(e)),{destroy(){X=!0,S.raf&&cancelAnimationFrame(S.raf),window.removeEventListener(`scroll`,B),window.removeEventListener(`resize`,J),V.disconnect(),Y.disconnect(),C&&(C.deleteTexture(E),C.deleteTexture(D),C.deleteProgram(w)),h.remove()}}}export{n,m as t};