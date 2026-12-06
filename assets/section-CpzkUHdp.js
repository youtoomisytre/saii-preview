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
        <a class="companies-handle" href="${t.introCall}" draggable="false" data-cta="companies-call" data-mate-say="free call">
          <span class="companies-handle-txt">Book a free intro call</span><span class="companies-handle-arrow" aria-hidden="true">&rarr;</span>
        </a>
        <span class="companies-knob" role="slider" tabindex="0" aria-label="Before and after: compare"
             aria-orientation="horizontal" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="50% before, 50% after"></span>
      </div>
    </div>
    <div class="companies-foot">
      <ul class="companies-services" aria-label="What we offer companies">
        ${i.map(([e,t],n)=>`<li><a href="${t}"><span>0${n+1}</span>${e}</a></li>`).join(``)}
      </ul>
      <p class="companies-hint" aria-hidden="true">Drag to compare</p>
    </div>`,e.appendChild(h);let g=h.querySelector(`.companies-scene`),_=h.querySelector(`.companies-canvas`),v=h.querySelector(`.companies-divider`),y=h.querySelector(`.companies-handle`),b=h.querySelector(`.companies-knob`),x=h.querySelector(`.companies-tag-before`),S=h.querySelector(`.companies-tag-after`),C={x:s?.5:1,v:0,target:s?.5:1,dragging:!1,pointerId:null,lastPX:0,lastPT:0,dragV:0,demo:s||m?`off`:`wait`,demoT0:0,band:42,w:1,h:1,dpr:1,span:[0,1],rect:[0,0,1,1],visible:!1,raf:0,last:0,ready:!1,valueNow:-1,tagAOn:null,tagBOn:null};n.x==null?n.p!=null&&(C.x=C.target=s?.5:l(n.p)):C.x=C.target=a(n.x);let w=_.getContext(`webgl2`,{antialias:!1,alpha:!1,powerPreference:`high-performance`}),T,E={},D,O,k,A;if(w){let e=(e,t)=>{let n=w.createShader(e);if(w.shaderSource(n,t),w.compileShader(n),!w.getShaderParameter(n,w.COMPILE_STATUS))throw Error(w.getShaderInfoLog(n));return n};T=w.createProgram(),w.attachShader(T,e(w.VERTEX_SHADER,u)),w.attachShader(T,e(w.FRAGMENT_SHADER,d)),w.linkProgram(T),w.useProgram(T);let t=w.createBuffer();w.bindBuffer(w.ARRAY_BUFFER,t),w.bufferData(w.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),w.STATIC_DRAW);let n=w.getAttribLocation(T,`aPos`);w.enableVertexAttribArray(n),w.vertexAttribPointer(n,2,w.FLOAT,!1,0,0);for(let e of[`uA`,`uB`,`uRes`,`uRect`,`uFixB`,`uPaperA`,`uPaperB`,`uX`,`uBand`,`uCell`,`uHard`,`uFade`,`uClockA`,`uClockB`,`uHands`,`uLampA`,`uLampB`])E[e]=w.getUniformLocation(T,e);w.uniform1i(E.uA,0),w.uniform1i(E.uB,1),w.uniform3f(E.uPaperA,r.paperA[0]/255,r.paperA[1]/255,r.paperA[2]/255),w.uniform3f(E.uPaperB,r.paperB[0]/255,r.paperB[1]/255,r.paperB[2]/255),w.uniform4f(E.uFixB,r.fixB.dx,r.fixB.dy,r.fixB.s,0)}let j=w?null:_.getContext(`2d`);function M(e,t){let n=w.createTexture();return w.activeTexture(w.TEXTURE0+e),w.bindTexture(w.TEXTURE_2D,n),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,!1),w.texImage2D(w.TEXTURE_2D,0,w.RGB,w.RGB,w.UNSIGNED_BYTE,t),w.texParameteri(w.TEXTURE_2D,w.TEXTURE_WRAP_S,w.CLAMP_TO_EDGE),w.texParameteri(w.TEXTURE_2D,w.TEXTURE_WRAP_T,w.CLAMP_TO_EDGE),w.texParameteri(w.TEXTURE_2D,w.TEXTURE_MAG_FILTER,w.LINEAR),w.generateMipmap(w.TEXTURE_2D),w.texParameteri(w.TEXTURE_2D,w.TEXTURE_MIN_FILTER,w.LINEAR_MIPMAP_LINEAR),n}function N(){let e=g.getBoundingClientRect();if(C.w=Math.max(1,e.width),C.h=Math.max(1,e.height),C.dpr=Math.min(window.devicePixelRatio||1,2,Math.sqrt(3e6/(C.w*C.h))),_.width=Math.round(C.w*C.dpr),_.height=Math.round(C.h*C.dpr),C.handleW=y.offsetWidth,!k)return;let t=k.naturalWidth,n=k.naturalHeight,i=Math.min(Math.max(C.w/t,C.h/n),C.h/(n*r.minVisible)),a=t*i,o=n*i,s=(C.w-a)/2,c=(C.h-o)*r.anchorY;C.rect=[s,c,a,o],C.span=[Math.max(0,s),Math.min(C.w,s+a)];let l=Math.max(10,c+10),u=Math.max(0,s)+10;x.style.transform=`translate(${u}px, ${l}px)`,S.style.left=`auto`,S.style.right=`0`,S.style.transform=`translate(${-u}px, ${l}px)`,C.tagBox=[u+x.offsetWidth+14,C.w-u-S.offsetWidth-14],C.tagAOn=C.tagBOn=null,P()}function P(){if(!w||!k)return;let e=C.dpr,[t,n,i,a]=C.rect;w.viewport(0,0,_.width,_.height),w.uniform2f(E.uRes,_.width,_.height),w.uniform4f(E.uRect,t*e,n*e,i*e,a*e),w.uniform1f(E.uCell,Math.max(3,Math.round(4.5*e))),w.uniform1f(E.uHard,+!!s);let o=(t>=0?Math.min(120,i*.06):Math.min(56,C.w*.04))*e;w.uniform4f(E.uFade,C.span[0]*e,C.span[1]*e,o,Math.min(26,C.h*.05)*e);let c=r=>[(t+r.x*i)*e,(n+r.y*a)*e,r.r*a*e,r.cover],l=r=>[(t+r.x*i)*e,(n+r.y*a)*e,r.r*a*e,r.amount],u=e=>({...e,x:(e.x+r.fixB.dx-.5)*r.fixB.s+.5,y:(e.y+r.fixB.dy-.5)*r.fixB.s+.5,r:e.r*r.fixB.s});w.uniform4f(E.uClockA,...c(r.clockA)),w.uniform4f(E.uClockB,...c(u(r.clockB))),C.lampA=l(r.lampA),C.lampB=l(u(r.lampB))}let F=e=>C.span[0]+e*(C.span[1]-C.span[0]);function I(e){let t=F(C.x);v.style.transform=`translate3d(${t}px,0,0)`;let n=t>(C.tagBox?.[0]??0),r=t<(C.tagBox?.[1]??1e9);n!==C.tagAOn&&(x.style.opacity=n?`1`:`0`,C.tagAOn=n),r!==C.tagBOn&&(S.style.opacity=r?`1`:`0`,C.tagBOn=r);let i=Math.round(C.x*100);i!==C.valueNow&&(C.valueNow=i,b.setAttribute(`aria-valuenow`,String(i)),b.setAttribute(`aria-valuetext`,`${i}% before, ${100-i}% after`));let a=C.handleW||0,o=C.flip?t-a<C.span[0]+24:t-a<C.span[0]-6;if(o!==C.flip&&(C.flip=o,v.classList.toggle(`is-flip`,o)),!C.ready)return;if(j){let e=j,n=C.dpr,[r,i,a,o]=C.rect;e.setTransform(n,0,0,n,0,0),e.fillStyle=`#fff`,e.fillRect(0,0,C.w,C.h),e.drawImage(A,r,i,a,o),e.save(),e.beginPath(),e.rect(0,0,t,C.h),e.clip(),e.drawImage(k,r,i,a,o),e.restore();return}let c=C.dpr;w.uniform1f(E.uX,t*c),w.uniform1f(E.uBand,C.band*c);let l=16+7*C.x;w.uniform2f(E.uHands,l%12/12*Math.PI*2,l%1*Math.PI*2);let u=s||m?1:.84+.16*Math.sin(e/1e3*(Math.PI*2/4.6));w.uniform4f(E.uLampA,C.lampA[0],C.lampA[1],C.lampA[2],C.lampA[3]*u),w.uniform4f(E.uLampB,C.lampB[0],C.lampB[1],C.lampB[2],C.lampB[3]*u),w.drawArrays(w.TRIANGLES,0,3)}let L=2*Math.sqrt(170)*.92;function R(e){C.raf=0;let t=Math.min(.05,C.last?(e-C.last)/1e3:1/60);C.last=e;let n=C.x;if(C.demo===`run`){let t=(e-C.demoT0)/1e3/c;C.x=C.target=l(t),t>=1&&(C.demo=`done`)}else if(s)C.x=C.target;else{let e=170*(C.target-C.x)-L*C.v;C.v+=e*t,C.x+=C.v*t,Math.abs(C.target-C.x)<4e-4&&Math.abs(C.v)<.002&&(C.x=C.target,C.v=0)}let r=Math.abs(C.x-n)/Math.max(t,.001)*(C.span[1]-C.span[0]),i=42+Math.min(40,r*.03);C.band+=(i-C.band)*Math.min(1,t*10);let a=C.demo===`run`||C.dragging||C.x!==C.target||Math.abs(C.band-42)>.3;C.idleTick=a?0:(C.idleTick||0)+1,(a||C.idleTick%2==1)&&I(e),C.visible&&(a||!s&&!m)&&(C.raf=requestAnimationFrame(R))}let z=()=>{C.raf||=(C.last=0,requestAnimationFrame(R))};function B(){if(C.demo!==`wait`||!C.ready)return;let e=g.getBoundingClientRect(),t=window.innerHeight;e.top<t*.62&&e.bottom>t*.3&&(C.demo=`run`,C.demoT0=performance.now(),z())}let V=()=>{C.visible&&B()};window.addEventListener(`scroll`,V,{passive:!0});let H=new IntersectionObserver(e=>{C.visible=e[0].isIntersecting,C.visible&&(B(),z())},{rootMargin:`-1px 0px`});H.observe(g);let U=e=>a((e-g.getBoundingClientRect().left-C.span[0])/Math.max(1,C.span[1]-C.span[0]));function W(){(C.demo===`run`||C.demo===`wait`)&&(C.demo=`done`,C.v=0)}function G(e){C.dragging=!0,C.pointerId=e.pointerId,C.lastPX=e.clientX,C.lastPT=e.timeStamp,C.dragV=0;try{g.setPointerCapture(e.pointerId)}catch{}h.classList.add(`is-dragging`)}function K(e){if(e.button!==0||!C.ready)return;let t=y.contains(e.target);(!e.target.closest(`a`)||t)&&(W(),C.grab=0,t?(C.press={id:e.pointerId,x0:e.clientX,grab:U(e.clientX)-C.x},e.pointerType===`mouse`&&e.preventDefault(),z()):(G(e),e.pointerType===`mouse`&&(C.target=U(e.clientX)),e.pointerType===`mouse`&&e.preventDefault(),z()))}function q(e){if(C.press&&e.pointerId===C.press.id&&!C.dragging){if(Math.abs(e.clientX-C.press.x0)<5)return;C.grab=C.press.grab,C.moved=!0,G(e)}if(!C.dragging||e.pointerId!==C.pointerId)return;let t=Math.max(1,e.timeStamp-C.lastPT),n=(e.clientX-C.lastPX)/Math.max(1,C.span[1]-C.span[0])/(t/1e3);C.dragV=C.dragV*.6+n*.4,C.lastPX=e.clientX,C.lastPT=e.timeStamp,C.target=a(U(e.clientX)-C.grab),z()}y.addEventListener(`click`,e=>{C.moved&&(e.preventDefault(),e.stopPropagation()),C.moved=!1});function J(e){if(C.press&&e.pointerId===C.press.id&&(C.press=null,C.moved&&setTimeout(()=>{C.moved=!1},0)),!C.dragging||e.pointerId!==C.pointerId)return;C.dragging=!1,h.classList.remove(`is-dragging`);let t=e.timeStamp-C.lastPT>90;!s&&!t&&e.type!==`pointercancel`&&(C.target=a(C.target+a(C.dragV,-3,3)*.09)),z()}g.addEventListener(`pointerdown`,K),g.addEventListener(`pointermove`,q),g.addEventListener(`pointerup`,J),g.addEventListener(`pointercancel`,J);function Y(e){let t=e.shiftKey?.15:.05,n=C.target;switch(e.key){case`ArrowLeft`:case`ArrowDown`:n-=t;break;case`ArrowRight`:case`ArrowUp`:n+=t;break;case`PageDown`:n-=.2;break;case`PageUp`:n+=.2;break;case`Home`:n=0;break;case`End`:n=1;break;default:return}e.preventDefault(),W(),C.target=a(Math.round(n*100)/100),z()}b.addEventListener(`keydown`,Y);let X=()=>{N(),I(performance.now()),z()},Z=new ResizeObserver(X);Z.observe(g),window.addEventListener(`resize`,X);let Q=!1;return Promise.all([p(r.before),p(r.after)]).then(([e,t])=>{Q||(k=e,A=t,w&&(D=M(0,e),O=M(1,t)),C.ready=!0,h.classList.add(`is-ready`),N(),I(performance.now()),B(),z())}).catch(e=>console.error(e)),{destroy(){Q=!0,C.raf&&cancelAnimationFrame(C.raf),window.removeEventListener(`scroll`,V),window.removeEventListener(`resize`,X),H.disconnect(),Z.disconnect(),w&&(w.deleteTexture(D),w.deleteTexture(O),w.deleteProgram(T)),h.remove()}}}export{n,m as t};