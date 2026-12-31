// Desenho em WebGL2: noite gravada, 78 cartas instanciadas e a cena em relevo de O Louco.
const Cena=(()=>{
const cv=document.getElementById('cena'),gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});
if(!gl){document.body.classList.add('semgl');return null}
const V='#version 300 es\nprecision highp float;',TAN=Math.tan(18*Math.PI/180);
const QUAD=V+`out vec2 u;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;u=p;gl_Position=vec4(p,0,1);}`;
const fonte={
fundo:[QUAD,V+`in vec2 u;out vec4 o;uniform sampler2D uR;uniform vec2 uA,uSol;uniform float uT,uDia;
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return textureLod(uR,(i+f+.5)/256.,0.).r;}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.;a*=.5;}return s;}
void main(){vec2 p=u*vec2(uA.x,1.);vec2 d=p-uSol;float r=length(d),an=atan(d.y,d.x);
 vec3 c=mix(vec3(.026,.062,.118),vec3(.04,.145,.2),smoothstep(-1.1,.9,-u.y+.35*uDia));
 c+=vec3(.95,.62,.2)*(.5+.3*uDia)*exp(-r*2.1);c+=vec3(.06,.2,.22)*exp(-r*.75);
 float w=fb(p*1.1+vec2(uT*.012,3.)),f=fb(p*1.25+vec2(w*1.7-uT*.02,w*1.2));
 float bord=smoothstep(.5,1.5,length(p*vec2(.72,1.)-uSol*.4))*.2+smoothstep(.1,-1.1,u.y)*.1;
 float m=smoothstep(.54,.68,f+bord),h=f*44.,aa=fwidth(h)*1.2,luz=exp(-r*.8);
 float g=abs(fract(h)-.5),l=smoothstep(.07+aa,.07-aa,g-.06*luz)*clamp(1.4-aa*2.2,0.,1.);
 c=mix(c,vec3(.045,.17,.215)+vec3(.35,.24,.09)*luz,m*.62);c+=m*l*.34*mix(vec3(.1,.27,.3),vec3(.95,.68,.28),luz)*(.5+.3*uDia);
 float k=an*22.,ra=smoothstep(.09,.0,abs(fract(k/6.2832*3.)-.5)-.02)*smoothstep(.75,.9,r+.12*sin(k*3.))*exp(-r*1.5)*step(.5,fract(r*26.)+.35);
 c+=vec3(.95,.66,.25)*ra*.3*(1.-m);
 vec2 g2=p*9.,id=floor(g2);vec4 h4=textureLod(uR,(id+.5)/256.,0.);vec2 e=fract(g2)-.5-(h4.rg-.5)*.7;
 float st=step(.8,h4.b)*(max(0.,.013/(abs(e.x*e.y)*60.+.02+dot(e,e)*3.))-.02)*(.6+.4*sin(uT*1.3+h4.a*40.));
 c+=vec3(1.,.86,.6)*clamp(st,0.,1.)*(1.-m);
 o=vec4(c+(h4.a-.5)/255.,1);}`],
carta:[V+`layout(location=0)in vec2 g;layout(location=1)in vec4 P;layout(location=2)in vec4 Q;layout(location=3)in vec4 E;
uniform mat4 uM;uniform float uAbre;out vec2 l;out vec3 N,W;out vec4 e;flat out float ab;
vec3 rot(vec3 v){return v+2.*cross(Q.xyz,cross(Q.xyz,v)+Q.w*v);}
void main(){ab=E.x<.5?uAbre:0.;vec2 p=(g-.5)*vec2(1.1,1.6375);p.x+=sign(p.x)*ab*1.5;l=p;e=E;float b=E.w;
 vec3 v=vec3(p,b*(p.x*p.x*1.3+p.x*p.y*.5));vec3 n=normalize(vec3(-b*(p.x*2.6+p.y*.5),-b*p.x*.5,1.));
 W=P.xyz+rot(v*P.w);N=rot(n);gl_Position=uM*vec4(W,1);}`,V+`in vec2 l;in vec3 N,W;in vec4 e;flat in float ab;out vec4 o;
uniform sampler2D uF,uB;uniform vec3 uE,uL;uniform float uRel,uT;uniform vec4 uC;
void main(){vec2 H=vec2(.55+ab*1.5,.81875),q=abs(l)-H+.065;float s=length(max(q,0.))+min(max(q.x,q.y),0.)-.065,aa=fwidth(s);
 float al=clamp(.5-s/aa,0.,1.);if(al<.02)discard;
 vec3 n=normalize(N),v=normalize(uE-W);bool fr=gl_FrontFacing;if(!fr)n=-n;
 vec2 t=vec2(l.x+.5,.5-l.y/1.5375);bool art=abs(l.x)<.5+ab*1.5&&abs(l.y)<.76875;vec3 c;float ouro=0.;
 if(fr){float bo=max(abs(l.x)-.5-ab*1.5,abs(l.y)-.76875);
  if(art){if(e.x<.5&&uRel>.5){vec2 z=vec2(t.x-.491,(t.y-.916)*1.5375);if(ab>0.||(t.y<.935&&length(z)>.071))discard;}
   vec2 k=vec2(mod(e.x,12.),floor(e.x/12.+.001));c=texture(uF,(k+clamp(t,.006,.994))/vec2(12.,7.),-.6).rgb;}
  else{c=vec3(.965,.915,.8);ouro=smoothstep(.013,.009,abs(bo-.024));c=mix(c,vec3(.8,.55,.18),ouro);}
 }else{vec4 b=texture(uB,vec2(.5-l.x/1.1,.5-l.y/1.6375));c=b.rgb;ouro=smoothstep(.25,.6,b.r-b.b);}
 vec3 L=normalize(uL-W);float df=.72+.34*abs(dot(n,L));vec3 h=normalize(v+normalize(vec3(.3,.8,1.)));
 float sp=pow(max(dot(n,h),0.),34.);c=c*df+vec3(1.,.8,.45)*sp*(.1+ouro*.9);
 c+=vec3(1.,.72,.3)*e.y*(.1+.6*smoothstep(.05,.0,-s));
 float fo=clamp(1.-exp(-max(0.,length(uE-W)-uC.w)*.09)+e.z,0.,.93);c=mix(c,uC.rgb,fo);
 o=vec4(c,al);}`],
relevo:[V+`layout(location=0)in vec2 g;uniform mat4 uM;uniform vec3 uO,uE0;uniform float uS,uFg;uniform sampler2D uZ;out vec2 t;out vec3 W;
void main(){t=g;vec2 z=textureLod(uZ,g,0.).rg;float d=uFg>.5?z.r:z.g,k=1.+1.6*(1.-d);
 vec3 A=uO+vec3((g.x-.5)*2.772,.029+(.5-g.y)*1.559,0.)*uS;A.xy+=(step(.9999,g)-step(g,vec2(.0001)))*vec2(1.,-1.)*uS;W=uE0+(A-uE0)*k;gl_Position=uM*vec4(W,1);}`,V+`in vec2 t;in vec3 W;out vec4 o;
uniform sampler2D uI,uP,uD;uniform vec3 uE,uO,uE0;uniform float uS,uFg,uAbre;uniform mat4 uM;
void main(){gl_FragDepth=.5;if(uE.z>uO.z){vec3 q=uE+(W-uE)*((uO.z-uE.z)/(W.z-uE.z));vec2 p=(q-uO).xy/uS;if(W.z<uO.z+.001&&(abs(p.x)>.5+uAbre*1.5||abs(p.y)>.769))discard;vec4 k=uM*vec4(q,1);gl_FragDepth=k.z/k.w*.5+.5-uFg*.0001;}
 float a=1.;vec3 c;if(uFg>.5){a=smoothstep(.62,.72,texture(uD,t).r)*(1.-smoothstep(.54,.66,(uE0.z-uE.z)/(2.05*uS)));if(a<.04)discard;c=texture(uI,t,-.4).rgb;}else c=texture(uP,t,-.4).rgb;o=vec4(c,a);}`],
po:[V+`uniform mat4 uM;uniform float uT,uH;out float a;float h(float n){return fract(sin(n*91.7)*4375.5);}
void main(){float i=float(gl_VertexID);vec3 p=vec3(h(i)-.5,fract(h(i+.3)+uT*.006*(1.+h(i+.9)))-.5,h(i+.6))*vec3(17.,10.,14.)-vec3(0,0,6.);p.x+=sin(uT*.2+i)*.3;
 gl_Position=uM*vec4(p,1);gl_PointSize=clamp(uH*.03*(.4+h(i+.5))/gl_Position.w,1.,16.);a=.25+.55*abs(sin(uT*.6+i));}`,V+`in float a;out vec4 o;void main(){float r=length(gl_PointCoord-.5)*2.;o=vec4(vec3(1.,.74,.34)*a*exp(-r*r*4.)*step(r,1.),1);}`],
luz:[QUAD,V+`in vec2 u;out vec4 o;uniform float uF;void main(){o=vec4(1.,.95,.82,uF);}`]};
const ext=gl.getExtension('KHR_parallel_shader_compile'),pr={};
for(const k in fonte){const p=gl.createProgram();fonte[k].forEach((s,i)=>{const h=gl.createShader(i?gl.FRAGMENT_SHADER:gl.VERTEX_SHADER);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h);p['s'+i]=h});gl.linkProgram(p);pr[k]={p}}
const pronto=()=>Object.values(pr).every(o=>!ext||gl.getProgramParameter(o.p,ext.COMPLETION_STATUS_KHR));
let ligado=false;
function liga(){for(const k in pr){const o=pr[k],p=o.p;if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(k+': '+gl.getProgramInfoLog(p)+gl.getShaderInfoLog(p.s0)+gl.getShaderInfoLog(p.s1));
 for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i);o[a.name]=gl.getUniformLocation(p,a.name)}}ligado=true}
// texturas
const T={};
function tex(nome,src,{mip=true,rep=false,fmt}={}){const t=T[nome]||gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
 if(src.data)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,src.w,src.h,0,gl.RGBA,gl.UNSIGNED_BYTE,src.data);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
 const w=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);
 if(mip){gl.generateMipmap(gl.TEXTURE_2D);const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4)}
 T[nome]=t}
const img=async u=>{const i=new Image;i.src='novo/'+u;await i.decode();return i};
const lim=(i)=>{const m=gl.getParameter(gl.MAX_TEXTURE_SIZE);if(Math.max(i.width,i.height)<=m)return i;const c=document.createElement('canvas'),s=m/Math.max(i.width,i.height);c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);return c};
{const r=new Uint8Array(256*256*4);for(let i=0;i<r.length;i++)r[i]=Math.random()*256;tex('R',{data:r,w:256,h:256},{mip:false,rep:true})}
{// verso das cartas: sol gravado em ouro, como no material
 const c=document.createElement('canvas');c.width=512;c.height=762;const x=c.getContext('2d');x.fillStyle='#10294a';x.fillRect(0,0,512,762);x.strokeStyle=x.fillStyle='#d9a441';
 x.lineWidth=5;x.strokeRect(24,24,464,714);x.lineWidth=2;x.strokeRect(36,36,440,690);x.translate(256,381);
 for(let i=0;i<72;i++){x.save();x.rotate(i/72*6.2832);x.lineWidth=i%2?2:3.4;x.beginPath();x.moveTo(0,-76);x.lineTo(0,i%6==0?-206:i%2?-128:-166);x.stroke();x.restore()}
 x.beginPath();x.arc(0,0,62,0,7);x.fill();x.fillStyle='#10294a';x.beginPath();x.arc(17,-7,50,0,7);x.fill();x.fillStyle='#d9a441';
 const es=(a,b,r)=>{x.beginPath();for(let i=0;i<8;i++){const q=i*.7854,k=i%2?r*.22:r;x.lineTo(a+Math.sin(q)*k,b-Math.cos(q)*k)}x.fill()};
 for(const sx of[-1,1])for(const sy of[-1,1]){es(sx*170,sy*292,30);es(sx*88,sy*262,13);es(sx*188,sy*196,11)}es(0,-290,20);es(0,290,20);es(22,-6,15);tex('B',c)}
tex('F',{data:new Uint8Array([24,62,84,255]),w:1,h:1},{mip:false});
let rel=false;
(async()=>{tex('F',lim(await img('atlas-p.jpg')));const at=img('atlas.jpg');
 const[a,b,z]=await Promise.all(['louco.jpg','louco-fundo.jpg','louco-prof.jpg'].map(img));
 const w=320,h=180,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(z,0,0,w,h);const d=x.getImageData(0,0,w,h).data;
 // preenche a profundidade de cada camada onde ela não existe (pirâmide de médias)
 const enche=ok=>{let N=[{w,h,v:new Float32Array(w*h),p:new Float32Array(w*h)}];for(let i=0;i<w*h;i++){const q=d[i*4]/255;if(ok(q)){N[0].v[i]=q;N[0].p[i]=1}}
  while(N.at(-1).w>2){const A=N.at(-1),W=A.w+1>>1,H=Math.max(1,A.h+1>>1),B={w:W,h:H,v:new Float32Array(W*H),p:new Float32Array(W*H)};for(let y=0;y<A.h;y++)for(let X=0;X<A.w;X++){const j=(y>>1)*W+(X>>1),i=y*A.w+X;B.v[j]+=A.v[i]*A.p[i];B.p[j]+=A.p[i]}for(let j=0;j<W*H;j++)if(B.p[j]){B.v[j]/=B.p[j];B.p[j]=1}N.push(B)}
  for(let l=N.length-2;l>=0;l--){const A=N[l],B=N[l+1];for(let y=0;y<A.h;y++)for(let X=0;X<A.w;X++){const i=y*A.w+X;if(!A.p[i]){const fx=Math.max(0,X/2-.25),fy=Math.max(0,y/2-.25),x0=fx|0,y0=fy|0,x1=Math.min(B.w-1,x0+1),y1=Math.min(B.h-1,y0+1),u=fx-x0,v=fy-y0;A.v[i]=(B.v[y0*B.w+x0]*(1-u)+B.v[y0*B.w+x1]*u)*(1-v)+(B.v[y1*B.w+x0]*(1-u)+B.v[y1*B.w+x1]*u)*v}}if(l)A.p.fill(1)}
  let v=N[0].v;for(let r=0;r<3;r++){const o=new Float32Array(v);for(let y=1;y<h-1;y++)for(let X=1;X<w-1;X++){const i=y*w+X;o[i]=(v[i]*4+v[i-1]+v[i+1]+v[i-w]+v[i+w])/8}v=o}return v};
 const f=enche(q=>q>.73),g=enche(q=>q<.6),o=new Uint8Array(w*h*4);for(let i=0;i<w*h;i++){o[i*4]=f[i]*255;o[i*4+1]=g[i]*255;o[i*4+3]=255}
 tex('Z',{data:o,w,h},{mip:false});tex('I',lim(a));tex('P',lim(b));tex('D',z);rel=true;
 tex('F',lim(await at))})().catch(e=>console.error('imagens',e));
// geometria
const grade=(nx,ny)=>{const v=[],ix=[];for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++)v.push(x/nx,y/ny);for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const a=y*(nx+1)+x;ix.push(a,a+1,a+nx+1,a+1,a+nx+2,a+nx+1)}
 const o=gl.createVertexArray();gl.bindVertexArray(o);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(ix),gl.STATIC_DRAW);return{o,n:ix.length}};
const gR=grade(200,112),gC=grade(6,8),inst=new Float32Array(78*12),bI=gl.createBuffer(),vz=gl.createVertexArray();
gl.bindVertexArray(gC.o);gl.bindBuffer(gl.ARRAY_BUFFER,bI);gl.bufferData(gl.ARRAY_BUFFER,inst.byteLength,gl.DYNAMIC_DRAW);for(let i=0;i<3;i++){gl.enableVertexAttribArray(i+1);gl.vertexAttribPointer(i+1,4,gl.FLOAT,false,48,i*16);gl.vertexAttribDivisor(i+1,1)}
let esc=1,W=1,H=1;
const mede=()=>{const d=Math.min(devicePixelRatio||1,1.75)*esc,w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(w!=cv.width||h!=cv.height){cv.width=w;cv.height=h}W=w;H=h;return cv.clientWidth/cv.clientHeight};
function matriz(e,l,a){let z=[e[0]-l[0],e[1]-l[1],e[2]-l[2]],n=Math.hypot(...z);z=z.map(v=>v/n);let x=[z[2],0,-z[0]];n=Math.hypot(...x);x=x.map(v=>v/n);const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];
 const f=1/TAN,N=.04,F=90,A=(F+N)/(N-F),B=2*F*N/(N-F),t=v=>-(v[0]*e[0]+v[1]*e[1]+v[2]*e[2]),m=new Float32Array(16),tx=t(x),ty=t(y),tz=t(z);
 for(let i=0;i<3;i++){m[i*4]=x[i]*f/a;m[i*4+1]=y[i]*f;m[i*4+2]=z[i]*A;m[i*4+3]=-z[i]}m[12]=tx*f/a;m[13]=ty*f;m[14]=tz*A+B;m[15]=-tz;return{m,x,y,z}}
const usa=k=>{gl.useProgram(pr[k].p);return pr[k]},bind=(n,u,l)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,T[n]);gl.uniform1i(l,u)};
function desenha(s){if(!ligado){if(!pronto())return false;liga()}
 gl.viewport(0,0,W,H);const M=s.M.m;let p;gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.bindVertexArray(vz);
 if(!s.dentro){p=usa('fundo');bind('R',0,p.uR);gl.uniform2f(p.uA,W/H,1);gl.uniform2fv(p.uSol,s.sol);gl.uniform1f(p.uT,s.t);gl.uniform1f(p.uDia,s.dia);gl.drawArrays(gl.TRIANGLES,0,3)}else{gl.clearColor(.62,.76,.8,1);gl.clear(gl.COLOR_BUFFER_BIT)}
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clear(gl.DEPTH_BUFFER_BIT);
 if(s.rel&&rel){p=usa('relevo');gl.uniformMatrix4fv(p.uM,false,M);gl.uniform3fv(p.uO,s.O);gl.uniform3fv(p.uE0,s.E0);gl.uniform3fv(p.uE,s.E);gl.uniform1f(p.uS,s.S);gl.uniform1f(p.uAbre,s.abre);bind('Z',0,p.uZ);bind('I',1,p.uI);bind('P',2,p.uP);bind('D',3,p.uD);
  gl.bindVertexArray(gR.o);gl.uniform1f(p.uFg,0);gl.drawElements(gl.TRIANGLES,gR.n,gl.UNSIGNED_INT,0);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1f(p.uFg,1);gl.drawElements(gl.TRIANGLES,gR.n,gl.UNSIGNED_INT,0);gl.disable(gl.BLEND)}
 p=usa('carta');gl.bindBuffer(gl.ARRAY_BUFFER,bI);gl.bufferSubData(gl.ARRAY_BUFFER,0,inst);gl.bindVertexArray(gC.o);gl.uniformMatrix4fv(p.uM,false,M);gl.uniform1f(p.uAbre,s.abre);gl.uniform1f(p.uRel,s.rel&&rel?1:0);gl.uniform3fv(p.uE,s.E);gl.uniform3fv(p.uL,s.luz);gl.uniform1f(p.uT,s.t);gl.uniform4f(p.uC,.045,.15,.2,s.nev);bind('F',0,p.uF);bind('B',1,p.uB);
 gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);gl.drawElementsInstanced(gl.TRIANGLES,gC.n,gl.UNSIGNED_INT,0,78);gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
 gl.enable(gl.BLEND);gl.bindVertexArray(vz);if(!s.dentro){gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);p=usa('po');gl.uniformMatrix4fv(p.uM,false,M);gl.uniform1f(p.uT,s.t);gl.uniform1f(p.uH,H);gl.drawArrays(gl.POINTS,0,260);gl.depthMask(true)}
 if(s.flash>.002){gl.disable(gl.DEPTH_TEST);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);p=usa('luz');gl.uniform1f(p.uF,s.flash);gl.drawArrays(gl.TRIANGLES,0,3)}return true}
return{gl,cv,TAN,inst,mede,matriz,desenha,temRelevo:()=>rel,escala:v=>v?esc=v:esc}})();
