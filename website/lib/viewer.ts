/**
 * Live 3D molecule, drawn with the same lights, colours and framing as the studio pictures,
 * so the picture on a product page can come alive in place.
 *
 * Each frame has three steps:
 *   1. which ball or stick is seen at each point, at double size for clean edges
 *   2. the soft shadow on the paper behind, at low size because it is blurred anyway
 *   3. the final shading, once per pixel and four times along edges
 * It only draws when something moves.
 */
export interface Molecule {
  /** Element, x, y, z. */
  a: [string, number, number, number][]
  /** First atom, second atom, order, then for double and triple bonds the direction their sticks are spread in. */
  b: [number, number, number, number?, number?, number?][]
  /** Turn used in the studio picture. */
  r: number[][]
}

/** Ball size and colour per element. The product page shows these as a key. */
export const elements: Record<string, { name: string; size: number; color: string }> = {
  C: { name: "Carbon", size: 0.45, color: "#22282e" },
  H: { name: "Hydrogen", size: 0.3, color: "#f3f5f6" },
  N: { name: "Nitrogen", size: 0.45, color: "#2b7fe0" },
  O: { name: "Oxygen", size: 0.44, color: "#de3226" },
  S: { name: "Sulphur", size: 0.57, color: "#f4c014" },
  P: { name: "Phosphorus", size: 0.5, color: "#f08a1c" },
  Br: { name: "Bromine", size: 0.58, color: "#9a3b1e" },
  Cl: { name: "Chlorine", size: 0.52, color: "#3aa845" },
  I: { name: "Iodine", size: 0.66, color: "#6a3da6" },
  F: { name: "Fluorine", size: 0.36, color: "#9fdc46" },
  B: { name: "Boron", size: 0.42, color: "#f0a58a" },
  Na: { name: "Sodium", size: 0.6, color: "#8f7bd8" },
  K: { name: "Potassium", size: 0.66, color: "#8a63c9" },
  Ca: { name: "Calcium", size: 0.62, color: "#7fb069" },
}

const common = `#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
uniform sampler2D uPr;uniform vec4 uV;
vec4 pr(int i,int k){return texelFetch(uPr,ivec2(i,k),0);}
float hit(int i,vec3 ro,vec3 rd,out vec3 n){
  vec4 a=pr(i,0),z=pr(i,1);vec3 f=ro-a.xyz;n=vec3(0);
  if(z.w<.5){float b=dot(f,rd);vec3 w=f-b*rd;float q=a.w*a.w-dot(w,w);if(q<0.)return -1.;float t=-b-sqrt(q);n=(ro+rd*t-a.xyz)/a.w;return t;}
  vec3 ba=z.xyz-a.xyz;float t0=dot(a.xyz+.5*ba-ro,rd);f=ro+rd*t0-a.xyz;float aa=dot(ba,ba),ad=dot(ba,rd),ao=dot(ba,f);
  float k2=aa-ad*ad,k1=aa*dot(f,rd)-ao*ad,k0=aa*dot(f,f)-ao*ao-a.w*a.w*aa,q=k1*k1-k2*k0;if(q<0.)return -1.;
  float t=(-k1-sqrt(q))/k2,y=ao+t*ad;if(y<0.||y>aa)return -1.;n=(f+rd*t-ba*y/aa)/a.w;return t+t0;}
`
const idVs = common + `
flat out int vI;out vec2 vP;
void main(){vI=gl_InstanceID;vec4 a=pr(vI,0),z=pr(vI,1);vec3 B=z.w>.5?z.xyz:a.xyz;float za=uV.z-a.z,zb=uV.z-B.z;
  vec2 pa=a.xy/za,pb=B.xy/zb,d=pb-pa,q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;d=length(d)>1e-5?normalize(d):vec2(1,0);float ra=a.w*1.14/za,rb=a.w*1.14/zb;
  vec2 c=(q.x<0.?pa-d*ra:pb+d*rb)+vec2(-d.y,d.x)*q.y*max(ra,rb);vP=c;gl_Position=vec4(c*uV.xy,0,1);}`
const idFs = common + `
flat in int vI;in vec2 vP;out vec4 o;
void main(){vec3 n;float t=hit(vI,vec3(0,0,uV.z),normalize(vec3(vP,-1)),n);if(t<0.)discard;gl_FragDepth=t/80.;int i=vI+1;o=vec4(float(i&255)/255.,float(i>>8)/255.,0,1);}`
const fullVs = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`
/** Shared by steps 2 and 3: how much of the main light and of the surroundings reaches a point. */
const occlusion = common + `
uniform int uN,uA;
const vec3 KEY=vec3(14.);
vec4 ball(int j){vec4 a=pr(j,0);if(j<uA)return a;vec4 z=pr(j,1);return vec4(.5*(a.xyz+z.xyz),a.w*1.5);}
float cone(float c,float s,float l){float an=sqrt(max(2.-2.*c,0.));return (1.-smoothstep(abs(s-l),s+l,an))*min(1.,s*s/(l*l));}
`
const wallFs = occlusion + `
uniform vec2 uRes;uniform float uB;out vec4 o;
void main(){vec2 v=(gl_FragCoord.xy*2./uRes-1.)/uV.xy;vec3 p=vec3(v*(uV.z+uB),-uB);vec3 L=KEY-p;float ld=length(L);L/=ld;float sh=1.,ao=0.;
  for(int j=0;j<uN;j++){vec4 s=ball(j);vec3 d=s.xyz-p;float l=length(d);d/=l;sh*=1.-.97*cone(dot(L,d),min(s.w/l,1.),5.6/ld);ao+=max(d.z,0.)*s.w*s.w/(l*l);}
  o=vec4(sqrt(sh),sqrt(1./(1.+ao)),0,1);}`
const shadeFs = occlusion + `
uniform sampler2D uId,uSh;uniform vec2 uRes;uniform float uB,uLi;uniform vec3 uPaper;out vec4 o;
const vec3 LP[4]=vec3[](KEY,vec3(-16,5,13),vec3(5,-16,9),vec3(0,20,-1));
const vec3 LT[4]=vec3[](vec3(0,-1,-3),vec3(0),vec3(0),vec3(0));
const vec2 LS[4]=vec2[](vec2(5,5),vec2(2,9),vec2(9,2),vec2(8,3));
const vec3 LC[4]=vec3[](vec3(12.5,11.77,10.06),vec3(3.55,4.34,5.),vec3(1.45,2.0,2.4),vec3(3.02,3.25,3.4));
vec3 sky(vec3 d){return mix(vec3(.06,.08,.1),vec3(.3,.37,.43),smoothstep(-.4,1.,d.y));}
vec3 lit(vec3 p,vec3 n,float sh){vec3 e=vec3(0);for(int i=0;i<4;i++){vec3 L=LP[i]-p,m=normalize(LP[i]-LT[i]);float r2=dot(L,L);L/=sqrt(r2);float w=.16,c=(dot(n,L)+w)/(1.+w);c=c>0.?c*c/(c+w*.6):0.;
  e+=LC[i]*uLi*.9*c*max(dot(m,L),0.)*LS[i].x*LS[i].y*4./(3.14159*r2)*(i==0?sh:1.);}return e;}
vec3 lamps(vec3 p,vec3 r,out float a){vec3 e=vec3(0);a=0.;for(int i=0;i<4;i++){vec3 m=normalize(LT[i]-LP[i]);float d=dot(m,r);if(d<=0.)continue;float t=dot(LP[i]-p,m)/d;if(t<0.)continue;
  vec3 u=normalize(cross(vec3(0,1,0),m)),v=cross(m,u),q=p+r*t-LP[i];vec2 k=abs(vec2(dot(q,u),dot(q,v))/LS[i]);float f=.05+.28/min(LS[i].x,LS[i].y);vec2 s=smoothstep(1.+f,1.-f,k);float w=s.x*s.y;
  e+=LC[i]*uLi*mix(.55,1.,smoothstep(1.,.72,max(k.x,k.y)))*w;a=max(a,w);}return e;}
vec3 wall(vec2 xy,float g){vec2 v=xy/(uV.z+uB)*uV.xy*.5+.5;vec2 s=texture(uSh,clamp(v,0.,1.)).rg;s*=s;s=mix(vec2(1),s,g);vec3 n=vec3(0,0,1);return uPaper*(lit(vec3(xy,-uB),n,s.x)*mix(1.,s.y,.25)+(sky(n)+.06)*s.y);}
vec3 shade(int id,vec2 v){
  vec3 ro=vec3(0,0,uV.z),rd=normalize(vec3(v,-1));if(id==0)return wall(v*(uV.z+uB),1.);int i=id-1;vec3 n;float t=hit(i,ro,rd,n);if(t<0.)return wall(v*(uV.z+uB),1.);
  vec3 p=ro+rd*t,c=pr(i,2).rgb,r=reflect(rd,n),L=KEY-p;float ld=length(L);L/=ld;float sh=1.,ao=0.,ro2=0.,near=1e9;vec3 rc=vec3(0);
  for(int j=0;j<uN;j++){if(j==i)continue;vec4 s=ball(j);vec3 d=s.xyz-p;float l=max(length(d),s.w*1.02);d=normalize(d);float q=min(s.w/l,1.);
    sh*=1.-cone(dot(L,d),q,5.6/ld);float nd=dot(n,d);ao+=smoothstep(-q,q+.2,nd)*max(nd*.75+.25,0.)*q*q;
    float w=1.-smoothstep(q-.07,q+.07,sqrt(max(2.-2.*dot(r,d),0.)));if(w>0.&&l<near){near=l;ro2=max(ro2,w);rc=pr(j,2).rgb;}}
  ao=exp(-1.15*ao);vec3 E=lit(p,n,sh)*mix(1.,ao,.3);float back=.5-.5*n.z;
  vec3 amb=(sky(n)*mix(1.,.35,back)+uPaper*.95*back*back+.05)*ao;
  float cv=clamp(-dot(n,rd),0.,1.),F=.045+.9*pow(1.-cv,5.);float la;vec3 le=lamps(p,r,la);
  vec3 env;if(r.z<-.02){float h=(-uB-p.z)/r.z;env=uPaper*mix(.75,1.,ao);vec2 q=(p+r*h).xy;if(h<40.)env=wall(q,.6);}else env=sky(r);
  env=mix(env,le,la);env=mix(env,rc*(.28+.5*max(n.y,0.)),ro2*.92);
  return c*(1.-F)*(E+amb)+F*env*mix(.55,1.,ao);}
vec3 neutral(vec3 c){float x=min(c.r,min(c.g,c.b)),f=x<.08?x-6.25*x*x:.04;c-=f;float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float d=.24,n=1.-d*d/(p+d-.76);c*=n/p;float g=1.-1./(.15*(p-n)+1.);return mix(c,vec3(n),g);}
float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
int idAt(ivec2 p){vec4 t=texelFetch(uId,p,0);return int(t.r*255.+.5)+int(t.g*255.+.5)*256;}
void main(){ivec2 P=ivec2(gl_FragCoord.xy)*2;int a=idAt(P),b=idAt(P+ivec2(1,0)),c=idAt(P+ivec2(0,1)),d=idAt(P+ivec2(1));vec3 s;
  #define AT(x,y) ((gl_FragCoord.xy+vec2(x,y))*2./uRes-1.)/uV.xy
  if(a==b&&b==c&&c==d)s=shade(a,AT(0,0));else s=.25*(shade(a,AT(-.25,-.25))+shade(b,AT(.25,-.25))+shade(c,AT(-.25,.25))+shade(d,AT(.25,.25)));
  s=neutral(s*1.04);s=mix(s*12.92,1.055*pow(max(s,0.),vec3(1./2.4))-.055,step(.0031308,s));
  s+=(rnd(gl_FragCoord.xy)+rnd(gl_FragCoord.xy+7.1)-1.)/255.;o=vec4(s,1);}`

type V3 = [number, number, number]
const linear = (hex: string): V3 => [1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16) / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }) as V3
const turn = (m: number[][], v: number[]): V3 => m.map((r) => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]) as V3
const times = (a: number[][], b: number[][]) => a.map((r) => [0, 1, 2].map((j) => r[0] * b[0][j] + r[1] * b[1][j] + r[2] * b[2][j]))
const spinY = (t: number) => [[Math.cos(t), 0, Math.sin(t)], [0, 1, 0], [-Math.sin(t), 0, Math.cos(t)]]
const spinX = (t: number) => [[1, 0, 0], [0, Math.cos(t), -Math.sin(t)], [0, Math.sin(t), Math.cos(t)]]

/** Half the height the camera sees at the molecule: tan(12.8°). */
const VIEW = Math.tan((25.6 * Math.PI) / 360)
const CAM = 30

export interface Viewer { destroy: () => void; /** One full turn that ends where it began. */ show: () => void; nudge: (x: number, y: number) => void }

export function createViewer(canvas: HTMLCanvasElement, mol: Molecule, paper: string, light: number, onTouch: () => void): Viewer | null {
  const ctx = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, powerPreference: "high-performance" })
  if (!ctx) return null
  const gl = ctx
  const program = (vs: string, fs: string) => {
    const p = gl.createProgram()!
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      gl.attachShader(p, s)
    }
    gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? "shader")
    const at = new Map<string, WebGLUniformLocation | null>()
    return { p, u: (n: string) => { if (!at.has(n)) at.set(n, gl.getUniformLocation(p, n)); return at.get(n)! } }
  }
  let ids: ReturnType<typeof program>, wall: ReturnType<typeof program>, final: ReturnType<typeof program>
  try { ids = program(idVs, idFs); wall = program(fullVs, wallFs); final = program(fullVs, shadeFs) } catch { return null }

  // Framing: the same sums as the studio picture, which is 4:3.
  const at0 = mol.a.map(([, ...x]) => turn(mol.r, x))
  const size = mol.a.map(([e]) => elements[e]?.size ?? 0.45)
  const edge = (i: number, s: number) => at0.map((p, j) => p[i] + s * size[j])
  const lo = [0, 1].map((i) => Math.min(...edge(i, -1))), hi = [0, 1].map((i) => Math.max(...edge(i, 1)))
  const zs = at0.map((p) => p[2]), mid = (Math.min(...zs) + Math.max(...zs)) / 2
  const k = Math.min((13.6 * (4 / 3) * 0.73) / (hi[0] - lo[0]), (13.6 * 0.75) / (hi[1] - lo[1]), 2)
  const home: V3 = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, mid]
  const back = Math.max(4.6, -Math.min(...at0.map((p, i) => (p[2] - mid - size[i]) * k)) + 2)

  const sticks = mol.b.flatMap(([i, j, order, ...n]) => {
    const spread = turn(mol.r, n.length === 3 ? (n as number[]) : [0, 0, 0])
    const one = (d: number, r: number) => ({ i, j, d: spread.map((v) => v * d) as V3, r })
    return order === 1 ? [one(0, 0.125)] : [one(order === 3 ? 0.2 : 0.125, 0.09), one(order === 3 ? -0.2 : -0.125, 0.09), ...(order === 3 ? [one(0, 0.09)] : [])]
  })
  const count = at0.length + sticks.length
  const data = new Float32Array(count * 3 * 4)
  const colors = mol.a.map(([e]) => linear(elements[e]?.color ?? "#22282e")), stick = linear("#d5dade")
  const put = (i: number, row: number, v: number[]) => data.set(v, (row * count + i) * 4)
  colors.forEach((c, i) => put(i, 2, [...c, 0]))
  sticks.forEach((_, i) => put(at0.length + i, 2, [...stick, 0]))

  const texture = (filter: number) => {
    const t = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, t)
    for (const [key, v] of [[gl.TEXTURE_MIN_FILTER, filter], [gl.TEXTURE_MAG_FILTER, filter], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, key, v)
    return t
  }
  const prims = texture(gl.NEAREST), idTex = texture(gl.NEAREST), wallTex = texture(gl.LINEAR)
  const depth = gl.createRenderbuffer(), idFb = gl.createFramebuffer(), wallFb = gl.createFramebuffer()
  gl.bindVertexArray(gl.createVertexArray())
  let w = 0, h = 0, sw = 0, sh = 0

  let view: number[][] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
  let vx = 0, vy = 0, fit = 1, held = false, raf = 0, last = 0, intro = -1, gone = false, aimX = 0, aimY = 0

  const resize = () => {
    const box = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2)
    const shrink = Math.min(1, Math.sqrt(2.2e6 / Math.max(1, box.width * box.height * dpr * dpr)))
    const nw = Math.max(2, Math.round(box.width * dpr * shrink)), nh = Math.max(2, Math.round(box.height * dpr * shrink))
    if (nw === w && nh === h) return
    w = canvas.width = nw
    h = canvas.height = nh
    sw = Math.max(32, Math.round(w / 7))
    sh = Math.max(32, Math.round(h / 7))
    gl.bindTexture(gl.TEXTURE_2D, idTex)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w * 2, h * 2, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
    gl.bindRenderbuffer(gl.RENDERBUFFER, depth)
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w * 2, h * 2)
    gl.bindFramebuffer(gl.FRAMEBUFFER, idFb)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, idTex, 0)
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depth)
    gl.bindTexture(gl.TEXTURE_2D, wallTex)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, sw, sh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
    gl.bindFramebuffer(gl.FRAMEBUFFER, wallFb)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, wallTex, 0)
    wake()
  }

  const draw = (dt: number) => {
    const asp = w / h
    // "object-fit: cover" for a camera: the 4:3 picture always fills the frame.
    const ty = asp > 4 / 3 ? (VIEW * (4 / 3)) / asp : VIEW, tx = ty * asp
    const m = intro >= 0 ? times(spinY(Math.PI * 2 * (1 - (1 - intro) ** 3)), view) : view
    const rel = at0.map((p) => turn(m, [p[0] - home[0], p[1] - home[1], p[2] - home[2]]))
    // Keep clear of the paper, and inside the frame, whichever way it is turned.
    const low = Math.min(...rel.map((p, i) => (p[2] - size[i]) * k)), dz = Math.max(0, -low + 1.7 - back)
    let over = 0
    rel.forEach((p, i) => { const f = CAM / (CAM - p[2] * k - dz), r = size[i] * k; over = Math.max(over, ((Math.abs(p[0] * k) + r) * f) / (CAM * tx * 0.95), ((Math.abs(p[1] * k) + r) * f) / (CAM * ty * 0.93)) })
    const goal = Math.min(1, 1 / over)
    fit = dt ? fit + (goal - fit) * Math.min(1, dt * 9) : goal
    const s = k * fit, pos = rel.map((p) => [p[0] * s, p[1] * s, p[2] * s + dz] as V3)
    pos.forEach((p, i) => { put(i, 0, [...p, size[i] * s]); put(i, 1, [0, 0, 0, 0]) })
    sticks.forEach((q, n) => {
      const d = turn(m, q.d), i = at0.length + n, A = pos[q.i], B = pos[q.j]
      put(i, 0, [A[0] + d[0] * s, A[1] + d[1] * s, A[2] + d[2] * s, q.r * s])
      put(i, 1, [B[0] + d[0] * s, B[1] + d[1] * s, B[2] + d[2] * s, 1])
    })
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, prims)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, count, 3, 0, gl.RGBA, gl.FLOAT, data)

    gl.bindFramebuffer(gl.FRAMEBUFFER, idFb)
    gl.viewport(0, 0, w * 2, h * 2)
    gl.clearColor(0, 0, 0, 0)
    gl.clearDepth(1)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.enable(gl.DEPTH_TEST)
    gl.useProgram(ids.p)
    gl.uniform1i(ids.u("uPr"), 0)
    gl.uniform4f(ids.u("uV"), 1 / tx, 1 / ty, CAM, 0)
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count)
    gl.disable(gl.DEPTH_TEST)

    const common = (q: typeof wall) => {
      gl.useProgram(q.p)
      gl.uniform1i(q.u("uPr"), 0)
      gl.uniform4f(q.u("uV"), 1 / tx, 1 / ty, CAM, 0)
      gl.uniform1i(q.u("uN"), count)
      gl.uniform1i(q.u("uA"), at0.length)
      gl.uniform1f(q.u("uB"), back)
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, wallFb)
    gl.viewport(0, 0, sw, sh)
    common(wall)
    gl.uniform2f(wall.u("uRes"), sw, sh)
    gl.drawArrays(gl.TRIANGLES, 0, 3)

    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.viewport(0, 0, w, h)
    common(final)
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, idTex)
    gl.activeTexture(gl.TEXTURE2)
    gl.bindTexture(gl.TEXTURE_2D, wallTex)
    gl.uniform1i(final.u("uId"), 1)
    gl.uniform1i(final.u("uSh"), 2)
    gl.uniform2f(final.u("uRes"), w, h)
    gl.uniform1f(final.u("uLi"), light)
    gl.uniform3fv(final.u("uPaper"), linear(paper))
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    return Math.abs(goal - fit) > 0.002
  }

  const tick = (now: number) => {
    raf = 0
    if (gone) return
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0
    last = now
    let more = false
    if (intro >= 0) {
      intro += dt / 4.6
      more = true
      if (intro >= 1) intro = -1
    }
    // Arrow keys glide towards their goal, and a let-go drag slows down by itself.
    const gx = aimX * Math.min(1, dt * 8), gy = aimY * Math.min(1, dt * 8)
    aimX -= gx
    aimY -= gy
    if (!held) { vx *= Math.exp(-2.6 * dt); vy *= Math.exp(-2.6 * dt) }
    const ax = (held ? 0 : vx * dt) + gx, ay = (held ? 0 : vy * dt) + gy
    if (Math.abs(ax) + Math.abs(ay) > 1e-5) { view = times(spinX(ay), times(spinY(ax), view)); more = true }
    if (draw(dt) || more || Math.hypot(vx, vy) > 0.01 || Math.hypot(aimX, aimY) > 0.001) wake()
    else last = 0
  }
  const wake = () => { if (!raf && !gone) raf = requestAnimationFrame(tick) }

  let px = 0, py = 0, pt = 0
  const settle = () => { if (intro >= 0) { view = times(spinY(Math.PI * 2 * (1 - (1 - intro) ** 3)), view); intro = -1 } }
  const down = (e: PointerEvent) => {
    if (e.button) return
    settle()
    held = true
    vx = vy = aimX = aimY = 0
    px = e.clientX; py = e.clientY; pt = e.timeStamp
    canvas.setPointerCapture(e.pointerId)
    onTouch()
  }
  const dragged = (e: PointerEvent) => {
    if (!held) return
    const s = 5.2 / canvas.clientWidth, dx = (e.clientX - px) * s, dy = (e.clientY - py) * s, t = Math.max((e.timeStamp - pt) / 1000, 0.004)
    view = times(spinX(dy), times(spinY(dx), view))
    vx = vx * 0.6 + (dx / t) * 0.4
    vy = vy * 0.6 + (dy / t) * 0.4
    px = e.clientX; py = e.clientY; pt = e.timeStamp
    wake()
  }
  const up = (e: PointerEvent) => {
    if (!held) return
    held = false
    if (e.timeStamp - pt > 90) vx = vy = 0
    vx = Math.max(-7, Math.min(7, vx))
    vy = Math.max(-7, Math.min(7, vy))
    wake()
  }
  canvas.addEventListener("pointerdown", down)
  canvas.addEventListener("pointermove", dragged)
  canvas.addEventListener("pointerup", up)
  canvas.addEventListener("pointercancel", up)
  const sized = new ResizeObserver(resize)
  sized.observe(canvas)
  resize()
  draw(0)

  return {
    destroy() {
      gone = true
      cancelAnimationFrame(raf)
      sized.disconnect()
      canvas.removeEventListener("pointerdown", down)
      canvas.removeEventListener("pointermove", dragged)
      canvas.removeEventListener("pointerup", up)
      canvas.removeEventListener("pointercancel", up)
      gl.getExtension("WEBGL_lose_context")?.loseContext()
    },
    show() { intro = 0; wake() },
    nudge(x, y) { settle(); aimX += x; aimY += y; wake() },
  }
}
