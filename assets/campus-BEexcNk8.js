import"./modulepreload-polyfill-P2Xu9kJm.js";/* empty css           */import{L as e,M as t,O as n,T as r,i,j as a,r as o,t as s,z as c}from"./three.module-Cmqr3Ik7.js";import{t as l}from"./lenis-B5Dkc5Zd.js";var u=`
uniform float uTime, uMotion, uHold, uScroll, uPointer, uPR, uSize, uCamDist, uGround, uAspect;
uniform float uGain, uTextGain, uBarGain;
uniform vec2 uMouse, uPivot, uIgnite, uBox;
uniform vec4 uBars;          // x0, x1, base y, bar width (world)
uniform float uBarH[5];
uniform float uLime;

attribute vec3 aScatter;
attribute vec4 aText;
attribute vec4 aBar;
attribute vec3 aColor;
attribute vec4 aInfo;
attribute vec4 aRnd;

varying vec3 vColor;
varying float vSoft;
varying float vOcc;

const float PI = 3.14159265;
float easeOut(float p) { return 1.0 - pow(1.0 - p, 4.0); }                       // ~ cubic-bezier(.16,1,.3,1)
float easeInOut(float p) { return p < 0.5 ? 8.0 * p * p * p * p : 1.0 - pow(-2.0 * p + 2.0, 4.0) * 0.5; } // ~ (.76,0,.24,1)
float easeBack(float p) { const float c1 = 1.7; const float c3 = c1 + 1.0; float q = p - 1.0; return 1.0 + c3 * q * q * q + c1 * q * q; }
vec2 rot(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }

void main() {
  float kind = aInfo.x, cant = aInfo.y, edge = aInfo.z, mirror = aInfo.w;
  float r1 = aRnd.x, r2 = aRnd.y, r3 = aRnd.z, wh = aRnd.w;
  float t = uTime;

  vec3 home = position;
  // inverse perspective: at rest (no orbit) every particle projects exactly onto its photo pixel
  home.xy *= (uCamDist - home.z) / uCamDist;

  vec3 col = aColor;
  float a = 1.0;
  float size = 1.0;
  float soft = 0.0;
  float leave = 0.0;
  vec3 pos;

  if (kind < 4.5) {
    a = uGain;
    float nx = clamp(home.x / uBox.x * 0.5 + 0.5, 0.0, 1.0);
    float ny = clamp(home.y / uBox.y * 0.5 + 0.5, 0.0, 1.0);

    // ---- 1. entry: drifting cloud -> banded body (bottom up) -> cantilever sweeps in with overshoot
    vec3 cloud = aScatter + vec3(sin(t * 0.31 + r1 * 31.0), cos(t * 0.27 + r2 * 29.0), sin(t * 0.23 + r3 * 27.0)) * 0.45;
    vec3 target = home;
    float p;
    if (cant > 0.5) {
      float pc = clamp((t - 1.0) / 1.45, 0.0, 1.0);
      float ang = (1.0 - easeBack(pc)) * 0.42;
      target.xy = uPivot + rot(home.xy - uPivot, ang);
      float st = 0.9 + r1 * 0.3 + length(home.xy - uPivot) / uBox.x * 0.25;
      p = clamp((t - st) / 0.8, 0.0, 1.0);
    } else {
      float st = 0.02 + ny * 0.6 + nx * 0.12 + r1 * 0.22;
      p = clamp((t - st) / 0.95, 0.0, 1.0);
    }
    float e = easeOut(p);
    pos = mix(cloud, target, e);
    a *= mix(0.42, 1.0, smoothstep(0.25, 0.9, p));
    size *= mix(0.85, 1.0, e);
    leave = 1.0 - e;

    // ---- windows switch on: warm light spreads from the entrance through the glazing
    if (kind > 0.5 && kind < 3.5) {
      float ws = 1.95 + length(home.xy - uIgnite) / uBox.x * 0.6 + r2 * 0.12;
      float w = smoothstep(ws, ws + 0.35, t);
      float fl = 1.0;
      if (kind < 2.5) {
        fl += uMotion * 0.06 * sin(t * 0.9 + wh * 40.0) * sin(t * 1.7 + wh * 17.0);
        float cell = floor(t * 0.3 + wh * 9.0);
        float dip = step(0.97, fract(sin(cell * 91.7 + wh * 311.0) * 43758.5));
        fl *= 1.0 - 0.28 * dip * uMotion;
      }
      float flash = smoothstep(ws, ws + 0.1, t) * (1.0 - smoothstep(ws + 0.1, ws + 0.7, t));
      col = mix(vec3(0.07, 0.08, 0.17), aColor * fl, w) + aColor * flash * 0.3;
    }

    // ---- 2. idle: very slight shimmer; a few edge particles drift off and come back
    float settled = smoothstep(2.8, 3.6, t) * uMotion;
    pos += settled * 0.005 * vec3(sin(t * 1.9 + r1 * 60.0), cos(t * 1.6 + r2 * 60.0), sin(t * 1.3 + r3 * 60.0));
    a *= 1.0 + settled * 0.07 * sin(t * 2.6 + r3 * 80.0);
    if (r3 < 0.018 && edge > 0.2) {
      float cyc = fract(t * 0.05 + r1 * 7.0);
      float d = sin(PI * cyc); d = d * d * d;
      vec3 dir = normalize(vec3(r1 - 0.5, r2 - 0.3, r3 * 55.0 - 0.5));
      pos += dir * d * 0.9 * settled;
      a *= 1.0 - 0.45 * d;
    }

    // ---- 4. press and hold: flow into "SAI" + bar
    float hs = nx * 0.3 + r2 * 0.12;
    float hp = easeInOut(clamp(uHold * 1.42 - hs, 0.0, 1.0));
    vec3 sw = vec3(sin(home.y * 0.9 + r1 * 6.283 + t * 0.6), cos(home.x * 0.7 + r2 * 6.283 + t * 0.5),
                   sin(home.x * 0.4 + home.y * 0.6 + r3 * 6.283));
    pos = mix(pos, aText.xyz, hp) + sw * sin(PI * hp) * (0.22 + 0.4 * r3);
    vec3 tcol = aText.w > 0.5 ? vec3(0.2, 0.19, 0.95) : vec3(0.74, 0.77, 0.92);
    col = mix(col, tcol, smoothstep(0.2, 0.9, hp));
    a *= mix(1.0, uTextGain * (aText.w > 0.5 ? 0.95 : 0.7), hp) * (1.0 - 0.3 * sin(PI * hp));

    // ---- 5. scroll: lift off, stream upward, reorganise into the signal bars
    // top of the building lifts off first, the ground floor last
    float sd = (1.0 - ny) * 0.9 + r1 * 0.15;
    float sp = clamp((uScroll * 1.6 - sd) / 0.45, 0.0, 1.0);
    if (sp > 0.0) {
      int bi = int(aBar.x + 0.5);
      float bh = uBarH[bi];
      float bx = mix(uBars.x, uBars.y, (aBar.x + 0.5) / 5.0) + aBar.z * uBars.w * 0.5;
      vec3 bt = vec3(bx, uBars.z + aBar.y * bh, (r3 - 0.5) * 0.2);
      float ex = easeInOut(smoothstep(0.15, 1.0, sp));
      float ey = easeInOut(smoothstep(0.0, 0.85, sp));
      pos.x = mix(pos.x, bt.x, ex) + sin(PI * sp) * (r1 - 0.5) * 0.25;
      pos.y = mix(pos.y, bt.y, ey) + sin(PI * sp) * (0.9 + r2 * 1.6);
      pos.z = mix(pos.z, bt.z, ex);
      vec3 bc = abs(aBar.x - uLime) < 0.5 ? vec3(0.78, 0.95, 0.35) : vec3(0.27, 0.26, 1.0);
      col = mix(col, bc, smoothstep(0.25, 0.9, sp));
      a *= mix(1.0, uBarGain, sp);
    }
    leave = max(leave, max(hp, sp));

    // ---- wet-ground reflection
    if (mirror > 0.5) {
      float h = max(0.0, pos.y - uGround);
      pos.y = 2.0 * uGround - pos.y + (r2 - 0.5) * 0.08 * h;
      pos.x += sin(pos.y * 7.0 + t * 1.2 * uMotion + r1) * 0.01 * h;
      a *= 0.5 * exp(-h / 2.0) * (1.0 - leave);
      col *= vec3(0.72, 0.78, 1.0);
    }
  } else {
    // ---- background light bars (rise after the windows switch on)
    pos = home;
    bool lime = (kind > 5.5 && kind < 6.5) || kind > 7.5;
    bool halo = kind > 6.5;
    float v = aBar.y;
    float rise = easeOut(clamp((t - aBar.x) / 0.9, 0.0, 1.0));
    a = smoothstep(rise + 0.002, rise - 0.03, v) * step(0.001, rise);
    a *= smoothstep(0.0, aBar.z, v) * aBar.w;
    a *= 1.0 + uMotion * 0.05 * sin(t * 3.1 + r1 * 50.0);
    col = lime ? vec3(0.78, 0.95, 0.35) : vec3(0.28, 0.27, 1.0);
    col += col * 0.8 * smoothstep(rise - 0.06, rise, v);  // brighter tip
    size = halo ? 12.0 : 1.35;
    soft = halo ? 1.0 : 0.0;
    a *= halo ? 0.09 : 0.7;
    a *= 1.0 - 0.75 * uHold;
    a *= 1.0 - smoothstep(0.0, 0.4, uScroll);
    if (mirror > 0.5) {
      float h = max(0.0, pos.y - uGround);
      pos.y = 2.0 * uGround - pos.y;
      pos.x += sin(pos.y * 5.0 + t * 1.1 * uMotion + r1 * 6.0) * 0.012 * h;
      a *= 0.3 * exp(-h / 2.5);
    }
  }

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  vec4 clip = projectionMatrix * mv;

  // ---- 3. pointer: particles near the cursor are pushed apart and glow a little
  if (kind < 4.5 && mirror < 0.5 && uPointer > 0.001) {
    vec2 ndc = clip.xy / clip.w;
    vec2 dv = ndc - uMouse; dv.x *= uAspect;
    float d2 = dot(dv, dv);
    float f = uPointer * exp(-d2 / 0.02) * (1.0 - 0.7 * leave);
    vec2 dir = dv / (sqrt(d2) + 1e-4);
    float push = f * (0.032 + 0.025 * r1);
    clip.xy += vec2(dir.x / uAspect, dir.y) * push * clip.w;
    a *= 1.0 + f * 0.7;
    col += vec3(0.1, 0.1, 0.32) * f;
  }

  gl_Position = clip;
  gl_PointSize = max(1.0, uSize * size * uPR * uCamDist / max(0.5, -mv.z));
  vColor = col * a;
  vSoft = soft;
  // building particles also cover the CSS sky (alpha accumulates), bars are pure light
  vOcc = kind < 4.5 ? a * (mirror > 0.5 ? 0.5 : 0.75) : 0.0;
}
`,d=`
varying vec3 vColor;
varying float vSoft;
varying float vOcc;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c) * 2.0;
  float hard = 1.0 - smoothstep(0.6, 1.0, d);
  float sft = exp(-d * d * 3.5) * (1.0 - smoothstep(0.75, 1.0, d));
  float m = mix(hard, sft, vSoft);
  if (m < 0.01) discard;
  // additive light; accumulated alpha hides the CSS sky behind dense facade (premultiplied compositing)
  gl_FragColor = vec4(vColor * m, min(1.0, vOcc * m));
}
`,f=1536,p={x0:200,x1:1335,y0:30,y1:835},m=10/864,h=(p.x0+p.x1)/2,g=(p.y0+p.y1)/2,_=-(p.y1-g)*m,v=(p.x1-p.x0)*m,ee=(p.y1-p.y0)*m,y=e=>(e-h)*m,te=e=>-(e-g)*m,b={FACADE:0,WARM:1,END:2,SIDE:3,RAIL:4,BAR:5,BAR_LIME:6,HALO:7,HALO_LIME:8},x=[.34,.52,.45,.76,1];function S(e){return function(){e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function C(e){return new Promise((t,n)=>{let r=new Image;r.decoding=`async`,r.onload=()=>t(r),r.onerror=()=>n(Error(`image failed: `+e)),r.src=e})}function w(e,t){if(typeof OffscreenCanvas<`u`)return new OffscreenCanvas(e,t);let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function T(e){let t=w(f,864).getContext(`2d`,{willReadFrequently:!0});return t.drawImage(e,0,0,f,864),t.getImageData(0,0,f,864).data}async function E(e){if(typeof createImageBitmap==`function`&&typeof OffscreenCanvas<`u`){let t=await fetch(e);if(!t.ok)throw Error(`image failed: `+e);return createImageBitmap(await t.blob())}return C(e)}function D(e){let t=1537,n=new Int32Array(t*865);for(let r=0;r<864;r++){let i=0,a=r*f,o=r*t,s=(r+1)*t;for(let t=0;t<f;t++)i+=e[a+t],n[s+t+1]=n[o+t+1]+i}return n}function O(e,t,n,r){let i=1537,a=Math.max(0,t-r),o=Math.min(f,t+r+1),s=Math.max(0,n-r),c=Math.min(864,n+r+1);return e[c*i+o]-e[s*i+o]-e[c*i+a]+e[s*i+a]}async function k(e=`/saii-preview/assets/`){let[t,n,r]=await Promise.all([E(e+`lc-mask-clean.jpg`),E(e+`lc-depth-clean.jpg`),E(e+`lc-dither-clean.jpg`)]);return{mask:T(t),depth:T(n),dither:T(r)}}function A(e,t){return e>628&&t<512+(e-640)*.06}function j(e,t,n=7){let r=S(n),i=f*864,a=new Uint8Array(i),o=new Uint8Array(i),s=new Uint8Array(i),c=new Uint8Array(i),l=new Uint8Array(i),u=new Uint8Array(i),d=new Float32Array(i),m=0,h=0;for(let t=0;t<i;t++){let n=e.mask[t*4];d[t]=n/255;let r=+(n>52);a[t]=r,o[t]=+(n>184);let i=e.dither[t*4],f=e.dither[t*4+1],p=e.dither[t*4+2];s[t]=255-(i*77+f*150+p*29>>8),c[t]=Math.max(0,Math.min(255,p-(i+f>>1)));let g=e.depth[t*4];r&&(h++,g<20?(m++,l[t]=0):(l[t]=1,u[t]=g))}D(a);let g=D(o),_=D(s),x=D(c),C=D(l),w=D(u),T=new Float32Array(i);for(let e=1;e<863;e++)for(let t=1;t<1535;t++){let n=e*f+t;if(!a[n])continue;let r=d[n-f+1]+2*d[n+1]+d[n+f+1]-d[n-f-1]-2*d[n-1]-d[n+f-1],i=d[n+f-1]+2*d[n+f]+d[n+f+1]-d[n-f-1]-2*d[n-f]-d[n-f+1];T[n]=Math.min(1,Math.sqrt(r*r+i*i)*.55)}for(let e=60;e<470;e++)for(let t=870;t<1310;t++){let n=e*f+t;o[n]&&A(t,e)&&O(x,t,e,1)/9<70&&(T[n]=Math.max(T[n],.45))}let E=(e,t,n)=>{let r=O(C,e,t,n);return r>0?O(w,e,t,n)/r/255:-1},k=[],j=Math.round(t*.74),M=Math.sqrt(h/j);for(let e=p.y0-2;e<p.y1+2;e+=M)for(let t=p.x0-2;t<p.x1+2;t+=M){let n=t+r()*M,i=e+r()*M,o=n|0,s=i|0;o<0||s<0||o>=1536||s>=864||a[s*1536+o]&&k.push(n,i)}let N=Math.max(0,t-k.length/2),ne=[],re=[],P=0;for(let e=0;e<i;e++){let t=T[e];t>.06&&(P+=t,ne.push(e),re.push(P))}for(let e=0;e<N;e++){let e=r()*P,t=0,n=re.length-1;for(;t<n;){let r=t+n>>1;re[r]<e?t=r+1:n=r}let i=ne[t];k.push(i%f+r(),(i/f|0)+r())}let F=k.length/2,I=new Float32Array(F*3),ie=new Float32Array(F*3),L=new Float32Array(F*4),R=new Float32Array(F*4),z=new Float32Array(F*3),B=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};for(let t=0;t<F;t++){let n=k[t*2],i=k[t*2+1],a=Math.min(1535,n|0),s=Math.min(863,i|0),c=s*f+a,l=+!!A(n,i),u=E(a,s,36);u<0&&(u=.6);let d=E(a,s,2);d<0&&(d=u);let p=5.2*(u-.6)+7*(d-u);l&&(p+=.55*Math.min(1,Math.max(0,(d-.55)/.4)));let m=O(g,a,s,6)/169,h=O(_,a,s,2)/25/255,S=o[c]===1,C=b.FACADE,w=0,D=0,j=0,M=T[c];if(S&&l){if(n<872)C=b.SIDE,w=.3,D=.36,j=.95;else if(O(x,a,s,1)/9<70)C=b.FACADE,w=.1,D=.09,j=.12;else{C=b.END;let t=1.15+(e.dither[c*4]>200?.35:0)+.12*(B(Math.floor(n/34),Math.floor(i/52))-.5);w=+t,D=.7*t,j=.38*t}}else if(S){if(m<.42)C=b.RAIL,w=.7,D=.76,j=.95;else{C=b.WARM;let e=B(Math.floor(n/31),Math.floor(i/40)),t=(i>752?.66:.8)+.24*e;w=+t,D=(.6+.12*e)*t,j=(.3+.1*e)*t}}else{let e=Math.min(1,Math.max(0,(h-.1)/.7)),t=.9+.12*(1-i/864);w=(.84*(1-e)+.15*e)*t,D=(.86*(1-e)+.16*e)*t,j=(.98*(1-e)+.25*e)*t}I[t*3]=y(n),I[t*3+1]=te(i),I[t*3+2]=p+(r()-.5)*.03,ie[t*3]=w,ie[t*3+1]=D,ie[t*3+2]=j,L[t*4]=C,L[t*4+1]=l,L[t*4+2]=M,L[t*4+3]=0,R[t*4]=r(),R[t*4+1]=r(),R[t*4+2]=r(),R[t*4+3]=B(Math.floor(n/31)+.5,Math.floor(i/40)+.5),z[t*3]=I[t*3]*.35+(r()+r()-.95)*v*.6,z[t*3+1]=I[t*3+1]*.25+(r()+r()-1)*ee*.75,z[t*3+2]=(r()+r()-1)*7}let V=new Int16Array(f).fill(-1);for(let e=0;e<f;e++)for(let t=0;t<864;t++)if(a[t*1536+e]){V[e]=t;break}return{n:F,home:I,color:ie,info:L,rnd:R,scatter:z,silTop:V,missingDepth:m/h,maskPx:h}}async function M(){try{await Promise.race([document.fonts.load(`700 200px "Geist"`),new Promise(e=>setTimeout(e,2500))])}catch{}let e=document.createElement(`canvas`);e.width=1400,e.height=420;let t=e.getContext(`2d`,{willReadFrequently:!0});t.font=`700 320px "Geist", system-ui, "Segoe UI", Arial, sans-serif`,`letterSpacing`in t&&(t.letterSpacing=`-12.8px`),t.textBaseline=`alphabetic`;let n=t.measureText(`I`).actualBoundingBoxAscent||224,r=t.measureText(`SAI`).width,i=.09*320,a=r+i+64,o=(e.width-a)/2,s=e.height/2+n/2;t.fillStyle=`#f00`,t.fillText(`SAI`,o,s),t.fillStyle=`#0f0`;let c=s-+n,l=s;t.fillRect(o+r+i,c,64,l-c);let u=t.getImageData(0,0,e.width,e.height).data,d=0;for(let e=0;e<u.length;e+=4)(u[e]>128||u[e+1]>128)&&d++;let f=new Float32Array(d*3),p=0;for(let t=0;t<e.height;t++)for(let n=0;n<e.width;n++){let r=(t*e.width+n)*4;u[r]>128?(f[p++]=n,f[p++]=t,f[p++]=0):u[r+1]>128&&(f[p++]=n,f[p++]=t,f[p++]=1)}let m=v*.72/a;return{px:f,w:e.width,h:e.height,k:m,offX:v*.07,textArea:d*m*m}}function N(e,t,n,r=11){let i=S(r),{px:a,w:o,h:s,k:c,offX:l}=n,u=a.length/3,d=new Float32Array(e*4),f=new Float32Array(e);for(let t=0;t<e;t++){let e=Math.floor(i()*u),n=a[e*3]+i(),r=a[e*3+1]+i();f[t]=n+(i()-.5)*40,d[t*4]=(n-o/2)*c+l,d[t*4+1]=-(r-s/2)*c-.2,d[t*4+2]=(i()-.5)*.25,d[t*4+3]=a[e*3+2]}let p=new Uint32Array(e).map((e,t)=>t).sort((e,t)=>f[e]-f[t]),m=new Float32Array(e);for(let n=0;n<e;n++)m[n]=t[n*3]+(i()-.5)*1.2;let h=new Uint32Array(e).map((e,t)=>t).sort((e,t)=>m[e]-m[t]),g=new Float32Array(e*4);for(let t=0;t<e;t++){let e=h[t],n=p[t];g[e*4]=d[n*4],g[e*4+1]=d[n*4+1],g[e*4+2]=d[n*4+2],g[e*4+3]=d[n*4+3]}return g}function ne(e,t,n=13){let r=S(n),i=new Float32Array(e*4),a=Array.from({length:e},(e,t)=>t),o=new Float32Array(e);for(let n=0;n<e;n++)o[n]=t[n*3]+(r()-.5)*2;a.sort((e,t)=>o[e]-o[t]);let s=x.reduce((e,t)=>e+t,0),c=0;for(let n=0;n<x.length;n++){let o=n===x.length-1?e-c:Math.round(e*x[n]/s),l=a.slice(c,c+o);l.sort((e,n)=>t[e*3+1]-t[n*3+1]);for(let e=0;e<l.length;e++){let t=l[e];i[t*4]=n,i[t*4+1]=(e+r())/l.length,i[t*4+2]=r()*2-1,i[t*4+3]=r()}c+=o}return i}var re=[[292,398],[338,384],[384,368],[430,352],[476,334],[522,314],[568,290],[614,262],[660,228],[706,186],[752,112,`lime`],[798,92],[842,-6],[1010,40],[1120,96],[1225,160],[1372,262],[1418,312],[1462,352],[1506,392]],P=document.getElementById(`stage`),F=document.documentElement,I=document.querySelector(`.hero`),ie=document.querySelector(`.next h2`),L=document.querySelector(`.hero .cta`),R=document.querySelector(`.hold-meter b`),z=new URLSearchParams(location.search),B=(e,t)=>z.has(e)&&z.get(e)!==``&&isFinite(+z.get(e))?+z.get(e):t,V=[`t`,`mx`,`my`,`hold`,`scroll`].some(e=>z.has(e)),ae=matchMedia(`(prefers-reduced-motion: reduce)`).matches,oe=V||ae,H={t:B(`t`,6),mx:B(`mx`,null),my:B(`my`,null),hold:Math.min(1,Math.max(0,B(`hold`,0))),scroll:Math.min(1,Math.max(0,B(`scroll`,0)))},se=30,ce=Math.tan(se/2*Math.PI/180),le=(p.x1-p.x0)/(p.y1-p.y0),ue=8*Math.PI/180,de=4*Math.PI/180,fe=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},U=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r));function pe(){F.classList.add(`no-webgl`)}function me(e){let t=M();return V||z.has(`noworker`)?he(e,t):new Promise(n=>{let r,i=!1,a,o=new Promise(e=>{a=e}),s=()=>{r&&r.terminate(),i||(i=!0,n(he(e,t)))};try{r=new Worker(new URL(`/saii-preview/assets/sampler.worker-DDehY4t_.js`,``+import.meta.url),{type:`module`})}catch{s();return}r.onmessage=e=>{let t=e.data;t.type===`cloud`?(i=!0,n({cloud:t.cloud,bars:t.bars,ms:t.ms,textReady:o})):t.type===`text`?(a({tgt:t.tgt,textArea:t.textArea}),r.terminate()):t.type===`error`&&(console.warn(`[campus] worker:`,t.message),s())},r.onerror=e=>{console.warn(`[campus] worker failed, sampling in-thread`,e.message),e.preventDefault(),s()},r.postMessage({type:`cloud`,base:new URL(`/saii-preview/assets/`,location.href).href,count:e}),t.then(e=>r.postMessage({type:`text`,text:e}))})}async function he(e,t){let n=performance.now(),r=j(await k(`/saii-preview/assets/`),e);return{cloud:r,bars:ne(r.n,r.home),ms:performance.now()-n,textReady:t.then(e=>({tgt:N(r.n,r.home,e),textArea:e.textArea}))}}var W;try{W=new s({antialias:!1,alpha:!0,premultipliedAlpha:!0,powerPreference:`high-performance`,preserveDrawingBuffer:V})}catch(e){console.warn(`[campus] WebGL unavailable, static fallback`,e),pe()}W&&ge().catch(e=>{console.error(`[campus]`,e),pe()});async function ge(){let s=Math.min(window.devicePixelRatio||1,2);W.setPixelRatio(s),W.setClearColor(0,0),P.appendChild(W.domElement);let h=Math.min(innerWidth,innerHeight*1.2)<760||innerWidth<760,g=navigator.hardwareConcurrency||4,C=h?85e3:g<=4?15e4:21e4,w=performance.now(),{cloud:T,bars:E,ms:D,textReady:O}=await me(C);console.info(`[campus] ${T.n} building particles, depth repaired on ${(T.missingDepth*100).toFixed(2)}% of mask px, sampled in ${D|0} ms (ready after ${performance.now()-w|0} ms)`);let k=null;V&&(k=await O);let A=S(99),j=T.n,M=[];for(let e=0;e<j;e++)T.home[e*3+1]<_+3.4&&A()<.5&&M.push(e);let N=[];for(let[e,t,n]of re){let r=n===`lime`,i=Math.max(0,Math.min(f-1,e)),a=T.silTop[i],o=a<0,s=o?p.y1:a+4,c=s-t;if(c<12)continue;let l=A(),u=-2-.9*l,d=(r?1:.72+.28*A())*(1-.35*l),m=2.3+Math.abs(e-770)/760*.6,h=Math.min(.6,(o?160:40)/c),g=Math.round(c*1.3),_=Math.round(c/4);for(let t=0;t<(o?2:1);t++){for(let n=0;n<g;n++){let i=(n+A())/g;N.push(y(e+(A()-.5)*.9),te(s-i*c),u,r?b.BAR_LIME:b.BAR,m,i,h,d,t)}for(let n=0;n<_;n++){let i=(n+A())/_;N.push(y(e+(A()-.5)*2.5),te(s-i*c),u,r?b.HALO_LIME:b.HALO,m,i,h,d,t)}}}let ne=N.length/9,F=j+M.length+ne,B=new Float32Array(F*3),pe=new Float32Array(F*3),he=new Float32Array(F*3),ge=new Float32Array(F*4),G=new Float32Array(F*4),_e=new Float32Array(F*4),K=new Float32Array(F*4),q=(e,t,n,r,i)=>{for(let a=0;a<i;a++)e[n*i+a]=t[r*i+a]},ve=(e,t,n)=>{q(B,T.home,e,t,3),q(pe,T.scatter,e,t,3),q(he,T.color,e,t,3),k&&q(ge,k.tgt,e,t,4),q(G,E,e,t,4),q(_e,T.info,e,t,4),q(K,T.rnd,e,t,4),_e[e*4+3]=n};for(let e=0;e<j;e++)ve(e,e,0);for(let e=0;e<M.length;e++)ve(j+e,M[e],1);for(let e=0;e<ne;e++){let t=j+M.length+e,n=e*9;B[t*3]=N[n],B[t*3+1]=N[n+1],B[t*3+2]=N[n+2],_e[t*4]=N[n+3],_e[t*4+3]=N[n+8],G[t*4]=N[n+4],G[t*4+1]=N[n+5],G[t*4+2]=N[n+6],G[t*4+3]=N[n+7],K[t*4]=A(),K[t*4+1]=A(),K[t*4+2]=A(),K[t*4+3]=A()}let J=new i;J.setAttribute(`position`,new o(B,3)),J.setAttribute(`aScatter`,new o(pe,3)),J.setAttribute(`aColor`,new o(he,3)),J.setAttribute(`aText`,new o(ge,4)),J.setAttribute(`aBar`,new o(G,4)),J.setAttribute(`aInfo`,new o(_e,4)),J.setAttribute(`aRnd`,new o(K,4));let ye=new e(y(690),te(520)),Y={uTime:{value:0},uMotion:{value:+!ae},uHold:{value:0},uScroll:{value:0},uMouse:{value:new e(0,0)},uPointer:{value:0},uPR:{value:s},uSize:{value:h?1.8:2.3},uCamDist:{value:30},uGround:{value:_},uAspect:{value:1},uGain:{value:1},uTextGain:{value:1},uBarGain:{value:1},uPivot:{value:ye},uIgnite:{value:new e(y(800),te(800))},uBox:{value:new e(v/2,ee/2)},uBars:{value:new c},uBarH:{value:[,,,,,].fill(1)},uLime:{value:3}},be=new t({uniforms:Y,vertexShader:u,fragmentShader:d,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:201,blendSrcAlpha:201,blendDstAlpha:201}),xe=new n(J,be);xe.frustumCulled=!1;let Se=new a;Se.add(xe);let X=new r(se,1,.1,400),Ce=T.maskPx*m*m,we=null;function Te(){let e=innerWidth,t=innerHeight;W.setSize(e,t,!0);let n=e/t<.9,r,i,a,o;if(!n)r=Math.min(t*.74,e*.6/le),i=r*le,a=e-Math.max(e*.05,24)-i/2,o=t*.86-r/2;else{let n=L.offsetTop+L.offsetHeight;i=e*.94,r=i/le;let s=n+Math.max(28,t*.05),c=t*.88;s+r>c&&(r=Math.max(t*.18,c-s),i=r*le),a=e/2,o=s+r/2}let s=ee*t/(r*2*ce);X.aspect=e/t,X.setViewOffset(e,t,e/2-a,t/2-o,e,t),X.updateProjectionMatrix();let c=2*s*ce/t,l=e=>(e-a)*c,u=e=>-(e-o)*c,d,f,p,m,h;n?(d=e*.1,f=e*.9,p=t*.9,m=t*.32,h=e*.08):(d=e*.64,f=e*.93,p=t*.84,m=t*.62,h=Math.min(e*.026,56)),Y.uBars.value.set(l(d),l(f),u(p),h*c),Y.uBarH.value=x.map(e=>e*m*c);let g=x.reduce((e,t)=>e+t*m*c*h*c,0),_=r/ee,v=j/(Ce*_*_),y=Y.uSize.value;Y.uGain.value=Math.min(1.6,Math.max(.2,1/(v*.8*y*y))),k&&(Y.uTextGain.value=Math.min(1,k.textArea/Ce*1.5)),Y.uBarGain.value=Math.min(1,g/Ce*1.3),Y.uCamDist.value=s,Y.uAspect.value=e/t,P.style.setProperty(`--horizon`,`${((o+r/2)/t*100).toFixed(2)}%`),we={vw:e,vh:t,dist:s}}Te();let Ee=!!k;k||O.then(e=>{k=e;let t=J.getAttribute(`aText`);for(let n=0;n<j;n++)q(t.array,e.tgt,n,n,4);for(let n=0;n<M.length;n++)q(t.array,e.tgt,j+n,M[n],4);t.needsUpdate=!0,Ee=!0,Te()});let De=0;addEventListener(`resize`,()=>{we&&innerWidth===we.vw&&Math.abs(innerHeight-we.vh)<140&&matchMedia(`(pointer: coarse)`).matches||(cancelAnimationFrame(De),De=requestAnimationFrame(()=>{Te(),oe&&Le()}))});let Z={mx:.5,my:.5,omx:.5,omy:.5,pmx:.5,pmy:.5,pointer:0,pointerTarget:0,holding:!1,hold:0,scroll:0,lastMove:-1e9};if(V&&((H.mx!==null||H.my!==null)&&(Z.mx=Z.omx=Z.pmx=H.mx??.5,Z.my=Z.omy=Z.pmy=H.my??.5,Z.pointer=1),Z.hold=H.hold,Z.scroll=H.scroll),!oe){addEventListener(`pointermove`,e=>{Z.mx=e.clientX/innerWidth,Z.my=e.clientY/innerHeight,Z.lastMove=performance.now(),Z.pointerTarget=1},{passive:!0}),document.addEventListener(`mouseout`,e=>{e.relatedTarget||(Z.pointerTarget=0)}),addEventListener(`blur`,()=>{Z.pointerTarget=0,Z.holding=!1}),addEventListener(`pointerdown`,e=>{e.button!==0||e.target.closest(`a, button, input, textarea, select`)||(Z.holding=!0,Z.mx=e.clientX/innerWidth,Z.my=e.clientY/innerHeight,Z.pointerTarget=1,Z.lastMove=performance.now())});let e=e=>{Z.holding=!1,e.pointerType!==`mouse`&&(Z.pointerTarget=0)};addEventListener(`pointerup`,e),addEventListener(`pointercancel`,e),P.addEventListener(`contextmenu`,e=>e.preventDefault())}let Oe=null;oe||(Oe=new l({autoRaf:!1,lerp:.1,smoothWheel:!0}));let ke=``;function Ae(e,t){let n=e.toFixed(3)+t.toFixed(3);n!==ke&&(ke=n,I.style.opacity=(1-fe(.06,.42,e)).toFixed(3),ie.style.opacity=fe(.45,.85,e).toFixed(3),R&&(R.style.transform=`scaleX(${t.toFixed(3)})`))}V&&H.scroll>0&&(document.querySelector(`main.ui`).style.transform=`translateY(${-H.scroll*innerHeight}px)`);let Q=0,je=performance.now(),Me=0,Ne=!1,Pe=0,Fe=z.has(`perf`),$=[];function Ie(e){if(Q>3.5&&(Z.mx=.5+.3*Math.sin(Q),Z.my=.5+.2*Math.cos(Q*.7),Z.pointerTarget=1,Z.lastMove=e),Q>4&&Q<8&&$.push(e),Q>=8&&$.length>2){let e=[];for(let t=1;t<$.length;t++)e.push($[t]-$[t-1]);e.sort((e,t)=>e-t);let t=e.reduce((e,t)=>e+t,0)/e.length,n=`[campus perf] particles=${F} dpr=${s} frames=${e.length} avg=${t.toFixed(2)}ms fps=${(1e3/t).toFixed(1)} p95=${e[Math.floor(e.length*.95)].toFixed(2)}ms gpu=${W.getContext().getParameter(W.getContext().RENDERER)}`;console.info(n),document.title=n,$.length=0}}function Le(){let e=Y,t=(Z.omx-.5)*2*ue,n=-(Z.omy-.5)*2*de,r=we.dist;X.position.set(r*Math.sin(t)*Math.cos(n),r*Math.sin(n),r*Math.cos(t)*Math.cos(n)),X.lookAt(0,0,0),e.uMouse.value.set(Z.pmx*2-1,-(Z.pmy*2-1)),e.uPointer.value=Z.pointer,e.uHold.value=Z.hold,e.uScroll.value=Z.scroll,Ae(Z.scroll,Z.hold),W.render(Se,X)}function Re(e){Me=requestAnimationFrame(Re);let t=Math.min(.05,Math.max(0,(e-je)/1e3));if(je=e,oe)Y.uTime.value=ae&&!V?6:H.t;else{Q+=t,Y.uTime.value=Q,Oe.raf(e);let n=Math.min(1,Math.max(0,Oe.scroll/innerHeight));Z.scroll=U(Z.scroll,n,10,t),e-Z.lastMove>4e3&&!Z.holding&&(Z.pointerTarget=0),Z.pointer=U(Z.pointer,Z.pointerTarget,Z.pointerTarget>Z.pointer?6:1.5,t),Z.pmx=U(Z.pmx,Z.mx,9,t),Z.pmy=U(Z.pmy,Z.my,9,t),Z.omx=U(Z.omx,Z.mx,2.6,t),Z.omy=U(Z.omy,Z.my,2.6,t);let r=Q>2.6&&Ee;Z.hold=Z.holding&&r?Math.min(1,Z.hold+t/1.5):Math.max(0,Z.hold-t/1.1)}Le(),Pe++,Fe&&Ie(e),(ae&&!V||V&&Pe>40)&&(cancelAnimationFrame(Me),Ne=!1)}function ze(){Ne||(Ne=!0,je=performance.now(),Me=requestAnimationFrame(Re))}function Be(){Ne=!1,cancelAnimationFrame(Me)}document.addEventListener(`visibilitychange`,()=>document.hidden?Be():ze()),V&&(W.domElement.style.transition=`none`),ze(),requestAnimationFrame(()=>P.classList.add(`ready`)),window.__campus={uniforms:Y,state:Z,count:F}}