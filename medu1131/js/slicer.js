// Cut a solid piece of tissue at any angle and see the slide it gives.
// One WebGL shader holds each tissue as a function of (x, y, z). The same function colors the solid and the slide, so they always agree.
import { seg } from '../../shared/js/explorables.js';

const FRAG = `
precision highp float;
uniform vec2 res; uniform vec3 N; uniform float D, slide, ghostOn; uniform int obj; uniform mat3 cam; uniform vec3 bg; uniform float zoom;
const vec3 PINK=vec3(.93,.60,.72), DEEP=vec3(.80,.36,.52), BLUE=vec3(.33,.27,.58), PALE=vec3(.985,.90,.925), GLASS=vec3(1.,.985,.985);
float h1(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 box(){return obj==0?vec3(1.5,1.,.5):obj==2?vec3(1.05,1.,1.05):vec3(1.5,1.,.85);}
// Coiled tube: x = distance from its center line, yz = direction around it, w = place along it
vec4 tube(vec3 p){
  float S=.6,H=.34; float i=floor(p.x/S+.5); vec2 q; float a;
  float k=floor(p.x/S), e=mod(k,2.);
  float up=p.y>0.?1.:-1.;
  bool arc=abs(p.y)>H;
  if(arc){ float kk=(up>0.)?(e<.5?k:(fract(p.x/S)<.5?k-1.:k+1.)):(e>.5?k:(fract(p.x/S)<.5?k-1.:k+1.));
    vec2 c=vec2((kk+.5)*S,H*up); vec2 v=p.xy-c; q=vec2(length(v)-S*.5,p.z); a=atan(v.y*up,v.x)*S*.5+10.*kk+up*5.; }
  else { q=vec2(p.x-i*S,p.z); a=p.y+i*3.; }
  return vec4(length(q),q,a);
}
vec2 hexc(vec2 p,float s){ vec2 r=vec2(1.,1.7320508)*s,h=r*.5; vec2 a=mod(p,r)-h,b=mod(p-h,r)-h; return dot(a,a)<dot(b,b)?p-a:p-b; }
float sd(vec3 p){
  if(obj==0) return tube(p).x-.2;
  if(obj==1){ vec2 c=hexc(p.xz,.42); return length(p.xz-c)-.185; }
  if(obj==2) return length(p)-.85;
  if(obj==3) return max(p.y-.45,-.9-p.y);
  return -1.;
}
float nuc(vec3 d,vec3 r){ return 1.-smoothstep(.8,1.15,length(d/r)); }
vec3 loose(vec3 p){ float f=noise(vec3(p.x*5.+noise(p*4.)*3.,p.y*16.,p.z*9.)); vec3 c=mix(PALE,PINK,.18+.5*smoothstep(.5,.85,f));
  vec3 g=floor(p/.34),q=(fract(p/.34)-.5)*.34; vec3 j=(vec3(h1(g),h1(g+3.1),h1(g+7.7))-.5)*.18; return mix(c,BLUE,.85*step(.45,h1(g+1.7))*nuc(q-j,vec3(.045,.016,.02))); }
vec3 hist(vec3 p){
  if(obj==0){ vec4 t=tube(p); if(t.x>.2) return loose(p); if(t.x<.085) return GLASS;
    float n=16.,an=(atan(t.z,t.y)/6.28318+.5)*n,ia=floor(an),L=.085,is=floor(t.w/L); float da=(fract(an)-.5)/n*6.28318*.155, ds=(fract(t.w/L)-.5)*L;
    vec3 c=mix(PINK,DEEP,.35*smoothstep(.175,.2,t.x)+.25*smoothstep(.44,.5,abs(fract(an)-.5)));
    return mix(c,BLUE,nuc(vec3(t.x-.15-.02*(h1(vec3(ia,is,1.))-.5),da,ds),vec3(.03,.021,.024))); }
  if(obj==1){ vec2 c=hexc(p.xz,.42),q=p.xz-c; float r=length(q); if(r>.185) return mix(GLASS,PINK,.25*noise(p*12.));
    float st=.5+.5*sin(p.y*88.); vec3 col=mix(PINK,DEEP,.15+.5*smoothstep(.35,.75,st)); col=mix(col,DEEP,.5*smoothstep(.172,.185,r));
    float L=.42,o=h1(vec3(c,2.))*L; float iy=floor((p.y+o)/L),dy=(fract((p.y+o)/L)-.5)*L; 
    for(int k=0;k<2;k++){ float a=6.283*h1(vec3(c*3.,iy+float(k)*9.)); vec2 m=vec2(cos(a),sin(a))*.165; vec2 e=q-m; float rd=dot(e,vec2(cos(a),sin(a))),tg=dot(e,vec2(-sin(a),cos(a))); col=mix(col,BLUE,nuc(vec3(rd,tg,dy+(float(k)-.5)*.16),vec3(.017,.036,.085))); }
    return col; }
  if(obj==2){ float r=length(p); if(r>.85) return loose(p); if(r<.63) return mix(vec3(.95,.70,.79),PINK,.3*noise(p*3.));
    float la=asin(clamp(p.y/r,-1.,1.)),n=14.,il=floor(la/3.14159*n),lc=(il+.5)/n*3.14159,m=2.*max(1.,floor(n*cos(lc)+.5)),lo=(atan(p.z,p.x)/6.28318+.5)*m+.5;
    float dl=(la-lc)*.74,dO=(fract(lo)-.5)/m*6.28318*.74*cos(lc); vec3 c=mix(PINK,DEEP,.3*max(smoothstep(.42,.5,abs(fract(lo)-.5)),smoothstep(.42,.5,abs(fract(la/3.14159*n)-.5)))+.35*smoothstep(.83,.85,r));
    return mix(c,BLUE,nuc(vec3(r-.73,dl,dO),vec3(.052,.05,.05))); }
  if(obj==3){ if(p.y>.45) return GLASS; if(p.y<-.3) return loose(p);
    vec2 c=hexc(p.xz,.15),q=p.xz-c; float e=1.; for(int k=0;k<3;k++){float a=float(k)*1.0472; e=min(e,.075-abs(dot(q,vec2(cos(a),sin(a)))));}
    vec3 col=mix(DEEP,PINK,smoothstep(0.,.012,e)); col=mix(col,DEEP,.6*(1.-smoothstep(.0,.03,p.y+.3))); col=mix(col,PALE,.35*smoothstep(.1,.35,p.y)*smoothstep(0.,.02,e));
    float y=-.12+.07*(h1(vec3(c*5.,3.))-.5); return mix(col,BLUE,nuc(vec3(q.x,q.y,p.y-y),vec3(.046,.046,.095))); }
  vec2 c=hexc(p.xz,1.02),q=p.xz-c; float r=length(q); vec3 B0=vec3(.96,.80,.84),B1=vec3(.88,.60,.70);
  if(r<.085) return r<.045?vec3(.86,.35,.42):GLASS;
  if(r>.5) { float s=.5+.5*sin((p.x+p.z*.4)*60.); return mix(B0,B1,.25+.3*s); }
  float w=.083,ir=floor((r-.085)/w),rc=.085+(ir+.5)*w; float s=abs(fract((r-.085)/w)-.5); vec3 col=mix(B0,B1,.9*smoothstep(.36,.5,s)+.12*mod(ir,2.)); col=mix(col,DEEP,.7*smoothstep(.485,.5,r));
  float n=floor(rc*24.),a=atan(q.y,q.x)/6.28318*n+ir*.37,ia=floor(a),L=.19,o=ir*.07+ia*.05,iy=floor((p.y+o)/L); vec3 d=vec3(r-rc,(fract(a)-.5)/n*6.28318*rc,(fract((p.y+o)/L)-.5)*L);
  return mix(col,BLUE*.8,step(.25,h1(vec3(ia,ir,iy)))*nuc(d,vec3(.013,.036,.05)));
}
vec2 hitBox(vec3 o,vec3 d,vec3 b){ vec3 m=1./d,n=m*o,k=abs(m)*b,a=-n-k,c=-n+k; return vec2(max(max(a.x,a.y),a.z),min(min(c.x,c.y),c.z)); }
vec3 norm(vec3 p){ vec2 e=vec2(.004,0); vec3 b=box(); vec3 a=abs(p)-b; if(max(a.x,max(a.y,a.z))>-.006){ return a.x>a.y&&a.x>a.z?vec3(sign(p.x),0,0):a.y>a.z?vec3(0,sign(p.y),0):vec3(0,0,sign(p.z)); }
  return normalize(vec3(sd(p+e.xyy)-sd(p-e.xyy),sd(p+e.yxy)-sd(p-e.yxy),sd(p+e.yyx)-sd(p-e.yyx))); }
// March the half where side * (p·N − D) < 0
vec4 solid(vec3 o,vec3 d,vec2 h,float side){
  float den=dot(d,N)*side,t0=(D-dot(o,N))*side/den; float a=h.x,b=h.y; bool cut=false;
  if(den<0.){ if(t0>a){a=t0;cut=true;} } else b=min(b,t0);
  if(a>=b) return vec4(0);
  vec3 p=o+d*a; if(cut&&sd(p)<0.) return vec4(hist(p),1.);
  float t=a; for(int i=0;i<90;i++){ p=o+d*t; float s=sd(p); if(s<.003){ vec3 n=norm(p); float l=.62+.38*max(0.,dot(n,normalize(vec3(.4,.8,.6)))); return vec4(hist(p-n*.016)*l,t==a&&cut?1.:.999); } t+=max(s*.8,.004); if(t>b) break; }
  return vec4(0);
}
vec3 view(vec2 fc){
  vec2 uv=(fc-.5*res)/res.y*2.;
  if(slide>.5){ vec3 v=vec3(0,N.z,-N.y); return hist(N*D+vec3(1,0,0)*uv.x*zoom+v*uv.y*zoom); }
  vec3 o=cam*vec3(0,0,7.2),d=cam*normalize(vec3(uv*.235,-1.)); vec2 h=hitBox(o,d,box()); if(h.x>h.y) return bg;
  vec3 col=bg; float t=(D-dot(o,N))/dot(d,N); vec3 p=o+d*t; vec3 b=box(); bool pane=all(lessThan(abs(p),b+.001));
  vec4 s=solid(o,d,h,1.);
  if(pane){ vec3 a=b-abs(p); float e=min(a.x,abs(N.y)>abs(N.z)?a.z:a.y); float front=step(dot(d,N),0.);
    if(s.a<.5) col=mix(col,vec3(.99,.88,.92),.2); else col=s.rgb; if(e<.018) col=mix(col,vec3(.10,.60,.70),.9); if(front<.5&&s.a>.5) col=s.rgb; }
  else if(s.a>.5) col=s.rgb;
  if(ghostOn>.5){ vec4 g=solid(o,d,h,-1.); if(g.a>.5) col=mix(col,g.rgb,.17); }
  return col;
}
void main(){ vec3 c=view(gl_FragCoord.xy+.25)*.5+view(gl_FragCoord.xy-.25)*.5; gl_FragColor=vec4(c,1.); }`;

const AX = [['Across', 0, 0], ['Slanted', 45, 0], ['Lengthwise', 90, 0]];
const OBJ = {
  tube: { no: 0, name: 'Coiled tube', eg: 'seminiferous tubule', cuts: AX, zoom: 1.0, depth: 0.55, say: (t, d) => t < 25 ? (Math.abs(d) < 0.34 ? 'Five separate <strong>circles</strong>, and they all belong to <strong>one tube</strong>.' : Math.abs(d) < 0.5 ? 'You are in the bends now, so the circles stretch into <strong>ovals and arches</strong>.' : 'Only the tips of the bends are left.') : t > 65 ? (Math.abs(d) < 0.085 ? 'Lengthwise through the middle, you see the tube <strong>winding</strong> with an open channel.' : Math.abs(d) < 0.2 ? 'Cut beside the middle, the channel is gone and the tube looks <strong>solid</strong>.' : 'The cut missed the tube.') : 'A slanted cut turns circles into <strong>long ovals</strong>.' },
  fiber: { no: 1, name: 'Long fibers', eg: 'skeletal muscle', cuts: AX, zoom: 0.75, depth: 0.6, say: t => t < 25 ? '<strong>Round profiles</strong>, with nuclei at the rim. The stripes cannot be seen from this side.' : t > 65 ? '<strong>Long bands with stripes</strong>. Only this cut shows the cross-stripes.' : '<strong>Ovals</strong>. The more slanted the cut, the longer they get.' },
  ball: { no: 2, name: 'Hollow ball', eg: 'thyroid follicle', cuts: [['Middle', 90, 0], ['Off center', 90, 0.55], ['Just the edge', 90, 0.74]], zoom: 1.05, depth: 0.84, noTilt: true, say: (t, d) => Math.abs(d) < 0.3 ? 'Through the middle: a <strong>ring</strong>, one cell thick.' : Math.abs(d) < 0.63 ? 'Off center, the ring is smaller and its wall looks <strong>thicker than it really is</strong>.' : 'Only the wall was cut, so a hollow ball looks like a <strong>solid patch of cells</strong>.' },
  sheet: { no: 3, name: 'Sheet of cells', eg: 'simple columnar lining', cuts: [['Straight down', 90, 0], ['Slanted', 24, 0], ['Flat-on', 0, -0.1]], zoom: 0.72, depth: 0.5, say: t => t > 65 ? '<strong>One row of nuclei.</strong> This is the honest cut, so count layers here.' : t > 12 ? 'Nuclei seem to sit in <strong>several rows</strong>. It is still one layer: a false “stratified” look.' : 'From above, the cells make a <strong>honeycomb</strong>. You cannot count layers at all.' },
  bone: { no: 4, name: 'Compact bone', eg: 'osteons', cuts: AX, zoom: 1.0, depth: 0.6, say: t => t < 25 ? '<strong>Tree rings</strong> around a central canal, with cells sitting between the rings.' : t > 65 ? 'The same rings are now <strong>parallel lines</strong> beside a long canal.' : 'The rings become <strong>ovals</strong>.' }
};
const KEYS = Object.keys(OBJ);

export function mountSlicer(el) {
  const s = { o: 'tube', t: 0, d: 0, yaw: 0.55, pitch: 0.5, quiz: null };
  const slide = (id, label, min, max) => `<label class="xp-range" data-row="${id}"><span><span class="xp-label">${label}</span></span><input type="range" min="${min}" max="${max}" step="1" data-in="${id}"></label>`;
  el.innerHTML = `
    <figure class="xp slicer">
      <h4 class="xp-title">Cut it yourself: from solid to slide</h4>
      <div class="slicer-views">
        <div><p class="xp-label">The solid. Drag to turn it</p><div class="slicer-box"><canvas role="img" aria-label="Solid tissue with a cutting plane"></canvas><span data-mask hidden>Hidden. Guess from the slide.</span></div></div>
        <div><p class="xp-label">The slide this cut gives</p><div class="slicer-box"><canvas role="img" aria-label="The slide made by this cut"></canvas></div></div>
      </div>
      <div class="slicer-side">
        ${seg('o', 'Tissue', KEYS.map(k => [k, OBJ[k].name]))}
        <div class="xp-seg" role="group" aria-label="Cut" data-row="cut"><span class="xp-label">Cut</span><div data-cuts></div></div>
        ${slide('t', 'Tilt the cut', 0, 90)}${slide('d', 'Move the cut', -100, 100)}
        <div class="xp-read" aria-live="polite" data-read></div>
        <button type="button" class="xp-play" data-quiz></button>
      </div>
    </figure>`;
  const q = (x) => el.querySelector(x), read = q('[data-read]');
  const cv = [...el.querySelectorAll('canvas')], cx = cv.map(c => c.getContext('2d'));
  const glc = document.createElement('canvas');
  let gl, U, raf = 0, dead = false;

  function start() {
    gl = glc.getContext('webgl', { preserveDrawingBuffer: true, antialias: false });
    if (!gl) throw new Error('no webgl');
    const sh = (t, src) => { const x = gl.createShader(t); gl.shaderSource(x, src); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}')); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(p); gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(p, 'a'), 2, gl.FLOAT, false, 0, 0);
    U = (n) => gl.getUniformLocation(p, n);
  }
  function paint() {
    raf = 0;
    if (dead || !el.isConnected) return;
    const O = OBJ[s.o], a = s.t * Math.PI / 180;
    const [cy, sy, cp, sp] = [Math.cos(s.yaw), Math.sin(s.yaw), Math.cos(s.pitch), Math.sin(s.pitch)];
    const dark = document.documentElement.classList.contains('dark');
    cv.forEach((c, i) => {
      const r = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(c.clientWidth * r), h = Math.round(c.clientHeight * r);
      if (!w) return;
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      glc.width = w; glc.height = h; gl.viewport(0, 0, w, h);
      gl.uniform2f(U('res'), w, h); gl.uniform3f(U('N'), 0, Math.cos(a), Math.sin(a)); gl.uniform1f(U('D'), s.d); gl.uniform1i(U('obj'), O.no);
      gl.uniform1f(U('slide'), i); gl.uniform1f(U('ghostOn'), O.no > 2 ? 0 : 1); gl.uniform1f(U('zoom'), O.zoom);
      gl.uniform3fv(U('bg'), dark ? [0.043, 0.067, 0.094] : [0.94, 0.955, 0.965]);
      gl.uniformMatrix3fv(U('cam'), false, [cy, 0, -sy, -sy * sp, cp, -cy * sp, sy * cp, sp, cy * cp]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      cx[i].drawImage(glc, 0, 0);
    });
  }
  const draw = () => { if (!raf && gl) raf = requestAnimationFrame(paint); };
  function sync() {
    const O = OBJ[s.o], quiz = s.quiz;
    el.querySelectorAll('[data-o]').forEach(b => b.setAttribute('aria-pressed', !quiz && b.dataset.o === s.o));
    q('[data-cuts]').innerHTML = O.cuts.map(([n, t, d], i) => `<button type="button" data-cut="${i}" aria-pressed="${Math.abs(s.t - t) < 1 && Math.abs(s.d - d) < 0.02}">${n}</button>`).join('');
    const row = (id, off) => { q(`[data-row="${id}"]`).hidden = off; };
    row('cut', !!quiz); row('t', !!quiz || !!O.noTilt); row('d', !!quiz);
    q('[data-in="t"]').value = s.t; q('[data-in="d"]').value = s.d / O.depth * 100;
    q('[data-mask]').hidden = !quiz; q('[data-quiz]').textContent = quiz ? 'Stop the quiz' : 'Quiz me from the slide';
    read.innerHTML = quiz ? `<strong>Which solid was cut?</strong> Pick one from the buttons.${quiz.miss ? ` Not ${quiz.miss}. Look at where the nuclei sit.` : ''}` : `${s.won ? `<strong>Right: ${O.name.toLowerCase()}, ${s.won}.</strong> ` : ''}${O.say(s.t, s.d)} <span class="slicer-eg">Example: ${O.eg}.</span>`;
    draw();
  }
  const ask = () => { const rest = KEYS.filter(k => k !== s.o), k = rest[Math.floor(Math.random() * rest.length)], c = OBJ[k].cuts[Math.floor(Math.random() * 3)]; Object.assign(s, { o: k, t: c[1], d: c[2], quiz: { cut: c[0].toLowerCase() }, won: '' }); sync(); };

  el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.o) {
      if (s.quiz) { if (b.dataset.o === s.o) { s.won = `cut ${s.quiz.cut}`; s.quiz = null; } else s.quiz.miss = OBJ[b.dataset.o].name.toLowerCase(); return sync(); }
      const c = OBJ[b.dataset.o].cuts[0]; Object.assign(s, { o: b.dataset.o, t: c[1], d: c[2], won: '' }); return sync();
    }
    if (b.dataset.cut) { const c = OBJ[s.o].cuts[b.dataset.cut]; return glideTo(c[1], c[2]); }
    if ('quiz' in b.dataset) { if (s.quiz) { s.quiz = null; sync(); } else ask(); }
  });
  let anim = 0;
  function glideTo(t, d) {
    cancelAnimationFrame(anim); s.won = '';
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { s.t = t; s.d = d; return sync(); }
    const a = { t: s.t, d: s.d }, t0 = performance.now();
    (function f(n) { const k = Math.min(1, (n - t0) / 700), e = k * k * (3 - 2 * k); s.t = a.t + (t - a.t) * e; s.d = a.d + (d - a.d) * e; sync(); if (k < 1 && el.isConnected) anim = requestAnimationFrame(f); })(t0);
  }
  el.addEventListener('input', e => { const k = e.target.dataset.in; if (!k) return; cancelAnimationFrame(anim); s.won = ''; s[k] = k === 't' ? +e.target.value : +e.target.value / 100 * OBJ[s.o].depth; sync(); });
  let drag = null;
  cv[0].addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; cv[0].setPointerCapture(e.pointerId); });
  cv[0].addEventListener('pointermove', e => { if (!drag) return; s.yaw -= (e.clientX - drag[0]) * 0.01; s.pitch = Math.max(-0.2, Math.min(1.45, s.pitch + (e.clientY - drag[1]) * 0.01)); drag = [e.clientX, e.clientY]; draw(); });
  ['pointerup', 'pointercancel'].forEach(n => cv[0].addEventListener(n, () => { drag = null; }));

  // Start only when it comes near the screen
  const io = new IntersectionObserver(([x]) => {
    if (!x.isIntersecting) return; io.disconnect();
    try { start(); sync(); } catch { el.querySelector('.slicer-views').innerHTML = '<p>This device cannot draw the 3D cut. The bullets above describe each shape.</p>'; }
  }, { rootMargin: '300px' });
  io.observe(el);
  const ro = new ResizeObserver(draw); ro.observe(cv[1]);
  const mo = new MutationObserver(draw); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  sync();
  return () => { dead = true; io.disconnect(); ro.disconnect(); mo.disconnect(); cancelAnimationFrame(raf); cancelAnimationFrame(anim); gl?.getExtension('WEBGL_lose_context')?.loseContext(); };
}
