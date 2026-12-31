(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),suave=(a,b,v)=>{v=lim((v-a)/(b-a));return v*v*(3-2*v)},mix=(a,b,t)=>a+(b-a)*t;
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,C=Cena;
/* som, gerado na hora: papel e sino */
let ac=null,somOn=false,ruido;const saida=()=>{if(!ac){ac=new AudioContext;ruido=ac.createBuffer(1,ac.sampleRate*.5,ac.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return ac};
function papel(v=1){if(!somOn)return;const a=saida(),t=a.currentTime,s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=ruido;f.type='bandpass';f.frequency.setValueAtTime(1500,t);f.frequency.exponentialRampToValueAtTime(4200,t+.12);f.Q.value=.8;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16*v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.2);s.connect(f).connect(g).connect(a.destination);s.start(t,Math.random()*.2,.25)}
function sino(n=0){if(!somOn)return;const a=saida(),t=a.currentTime;[1,2.01,3.02].forEach((m,i)=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=[392,493.9,587.3,784][n%4]*m;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.07/(i+1),t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+1.9/(i+1));o.connect(g).connect(a.destination);o.start(t);o.stop(t+2)})}
$('#som').onclick=e=>{somOn=!somOn;if(somOn)saida().resume();e.target.setAttribute('aria-pressed',somOn);e.target.textContent=somOn?'Desligar som':'Ligar som';sino(2)};
/* fichas com lupa */
const AM=[['O Louco','01_o_louco'],['O Mago','02_o_mago'],['A Sacerdotisa','03_a_sacerdotisa'],['Ás de Paus','23_as_de_paus'],['Ás de Copas','37_as_de_copas'],['Ás de Espadas','51_as_de_espadas'],['Ás de Ouros','65_as_de_ouros']],lupa=$('#lupa'),li=lupa.querySelector('i'),fi=$('#fimg');
AM.forEach(([n,a],i)=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.setAttribute('aria-pressed',!i);b.onclick=()=>{$$('#amostras button').forEach(x=>x.setAttribute('aria-pressed',x==b));fi.src='novo/'+a+'.jpg';fi.alt='Ficha completa de '+n;lupa.classList.remove('on');papel()};$('#amostras').append(b)});
const lente=e=>{const r=lupa.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;if(x<0||y<0||x>1||y>1)return lupa.classList.remove('on');const d=li.offsetWidth-8,z=Math.max(1.75,1024/r.width*1.15);li.style.left=x*100+'%';li.style.top=y*100+'%';li.style.backgroundImage=`url(${fi.getAttribute('src')})`;li.style.backgroundSize=r.width*z+'px '+r.height*z+'px';li.style.backgroundPosition=d/2-x*r.width*z+'px '+(d/2-y*r.height*z)+'px';lupa.classList.add('on')};
lupa.addEventListener('pointermove',lente);lupa.addEventListener('pointerdown',lente);lupa.addEventListener('pointerleave',()=>lupa.classList.remove('on'));
$('#oferta').addEventListener('pointermove',e=>{const l=$('#livro').style;l.setProperty('--ry',(e.clientX/innerWidth-.5)*34-6+'deg');l.setProperty('--rx',(.5-e.clientY/innerHeight)*16+'deg')});
/* data de nascimento */
const MES='janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro'.split(' ');
const op=(s,a)=>s.innerHTML='<option value="">–</option>'+a.map((t,i)=>`<option value="${i+1}">${t}</option>`).join('');
op($('#dia'),Array.from({length:31},(_,i)=>i+1));op($('#mes'),MES);
$('#mes').onchange=$('#dia').onchange=()=>{const m=+$('#mes').value,d=+$('#dia').value;$('#dia').setCustomValidity(m&&d>[31,29,31,30,31,30,31,31,30,31,30,31][m-1]?'Esse mês não tem dia '+d+'.':'')};
let ano=-1,anoT=0;
$('#nasc').onsubmit=e=>{e.preventDefault();const c=cartaDoAno($('#dia').value,$('#mes').value);if(c==ano)return;ano=c;anoT=agora;$('#anoR').innerHTML='';papel();setTimeout(()=>{if(ano!=c)return;sino(3);papel();$('#anoT').textContent=CARTAS[c].n;$('#anoR').innerHTML=`<p class="chave">Sua carta de 2027 fala de <b>${CARTAS[c].k.toLowerCase()}</b>.</p><p class="perg">${CARTAS[c].q}</p><p class="dica">O guia Sua Carta de 2027 mostra o que aproveitar, o que cuidar e a pergunta do ano. Vem no acesso completo.</p><a class="bt" href="#oferta">Quero o guia e as 78 fichas</a>`},calmo?50:900)};
let agora=0;
if(!C)return;
/* estado de cada carta */
const N=78,S=Array.from({length:N},(_,i)=>({p:[0,0,-3+i*.02],q:[0,1,0,0],s:.7,b:0,h:0,f:0,r:(i*.618034)%1,ax:0}));
const alvo={p:[0,0,0],q:[0,0,0,1],s:1,b:0,f:0};
const qm=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];
const qe=(x,y,z)=>qm(qm([0,0,Math.sin(z/2),Math.cos(z/2)],[Math.sin(x/2),0,0,Math.cos(x/2)]),[0,Math.sin(y/2),0,Math.cos(y/2)]);
const rot=(q,v)=>{const c=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],t=c(q,v),u=c(q,[t[0]+q[3]*v[0],t[1]+q[3]*v[1],t[2]+q[3]*v[2]]);return[v[0]+2*u[0],v[1]+2*u[1],v[2]+2*u[2]]};
let a=1.7,modo='inicio',ant='',giro=0,giroV=0,leque=0,foco=-1,sobre=-1,grupo='Maiores',mx=0,my=0,sx=0,sy=0,px=-1,py=-1,mouse=false,t=0,scr=scrollY,flash=0;
let ordem=[],postas=[],embar=0;const embaralha=()=>{ordem=CARTAS.map((_,i)=>i);for(let i=77;i>0;i--){const j=Math.random()*(i+1)|0;[ordem[i],ordem[j]]=[ordem[j],ordem[i]]}postas=[]};embaralha();
const sec={};['inicio','dentro','baralho','tiragem','ano'].forEach(k=>sec[k]=document.getElementById(k));
const prog=k=>{const e=sec[k];return lim((scr-e.offsetTop)/(e.offsetHeight-innerHeight))};
const largo=()=>a>1,LS=()=>largo()?1.95:Math.min(1.75,1.55*a/.46*1),O=()=>largo()?[Math.min(2.75,3.57*a-2.9),.32,0]:[0,1.15,0];
const mesaP=j=>largo()?[(j-1)*Math.min(3.1,a*1.75),.02,.6]:[(j-1)*2.24*a,.42,.6],mesaS=()=>largo()?1.36:1.86*a;
const iG=g=>CARTAS.map((c,i)=>c.g==g?i:-1).filter(i=>i>=0);let G=iG(grupo);
const Q180=[0,1,0,0];
function posa(i){lugar(i);if(foco>=0&&i!=foco){alvo.p[2]-=5;alvo.f=.84}}
function lugar(i){const A=alvo,s=S[i];A.b=0;A.f=0;
 if(i==foco){const e=largo()?[-1.45,0,3.6]:[0,.86,3];A.p=[e[0],e[1]+Math.sin(t*.9)*.04,e[2]];A.q=qe(-sy*.22,sx*.38,0);A.s=largo()?2.1:Math.min(1.7,3.35*a);return}
 if(modo=='inicio'||modo=='dentro'){const o=O();if(i==0){A.p=o;A.q=[0,0,0,1];A.s=LS();return}
  const ab=modo=='dentro'?suave(0,.1,prog('dentro')):0,int=i<22,n=int?21:56,k=int?i-1:i-22,R=(int?3.05:4.4)*(largo()?1:.66)*(1+ab*2.6),th=k/n*6.2832+(int?-1:1)*giro+(int?0:.05),x=Math.cos(th)*R,z=Math.sin(th)*R,y=Math.sin(th*3+t*.5)*.12;
  const tx=.52,tz=largo()?.2:.3,y1=y*Math.cos(tx)-z*Math.sin(tx),z1=y*Math.sin(tx)+z*Math.cos(tx);
  A.p=[o[0]+x*Math.cos(tz)-y1*Math.sin(tz),o[1]+x*Math.sin(tz)+y1*Math.cos(tz)-(int?.1:0),z1+ab*4*Math.sign(z1)];A.q=qm([0,0,Math.sin(tz/2),Math.cos(tz/2)],qm([Math.sin(tx/2),0,0,Math.cos(tx/2)],[0,Math.sin((1.5708-th+.62)/2),0,Math.cos((1.5708-th+.62)/2)]));
  A.s=(largo()?.74:.52)*(1-ab*.999);A.b=.1;return}
 if(modo=='baralho'){const j=G.indexOf(i);if(j>=0){const s0=largo()?1.62:Math.min(1.5,3*a),R=9.5,st=1.2*s0/R,an=(j-(G.length-1)/2)*st+leque;A.p=[Math.sin(an)*R,Math.cos(an)*R-R-(largo()?.46:-.05),.9-an*an*2.2+(i==sobre?.5:0)];A.q=qe(0,-an*.35,-an);A.s=s0;if(i==sobre)A.p[1]+=.22;return}
  const k=(i+.5)/N*6.2832+t*.03,R=largo()?7.4:5;A.p=[Math.cos(k)*R*(largo()?1.25:.8),Math.sin(k)*R*.8,-6-Math.sin(k*5)*.6];A.q=qe(0,0,k-1.5708);A.s=.95;A.f=.35;return}
 if(modo=='tiragem'){const m=postas.indexOf(i);if(m>=0){A.p=mesaP(m);A.q=qe(-sy*.1,sx*.16,0);A.s=mesaS();return}
  const j=ordem.indexOf(i),e=embar>t;if(e){const k=j*.35+t*5;A.p=[Math.cos(k)*1.5,-.9+(j-39)*.028,Math.sin(k)*1.1];A.q=qe(-1.1,3.14+k,0);A.s=.9;return}
  const R=11,st=(largo()?Math.min(.98,.17*a*2.9):.3)/77,an=(j-38.5)*st+(largo()?0:leque*.4),ho=i==sobre?.42:0;A.p=[Math.sin(an)*(R+ho),Math.cos(an)*(R+ho)-R-(largo()?2.55:2.35),j*.013+.2];A.q=qm(qe(0,0,-an),Q180);A.s=largo()?1:.86;return}
 // ano
 const c=ano<0?0:ano;if(i==c){A.p=largo()?[Math.min(2.7,a*1.45),Math.sin(t*.9)*.05,1.2]:[0,1.56,1.2];A.s=largo()?2.15:Math.min(1.5,2.8*a);const v=ano>=0&&t-anoT>(calmo?0:.85);A.q=v?qe(-sy*.16,sx*.3,0):qm(qe(-sy*.16,sx*.3+Math.sin(t*.7)*.12,0),Q180);return}
 if(i<22){const o=largo()?Math.min(2.7,a*1.45):0,k=i/22*6.2832-t*.07,R=largo()?4.05:3.1;A.p=[o*1.42+Math.cos(k)*R,(largo()?0:1.9)+Math.sin(k)*R,-3.4];A.q=qe(0,0,k-1.5708);A.s=.98;A.f=.12;return}
 A.p=[Math.cos(i)*9,Math.sin(i)*7,-14];A.s=.001}
/* câmera */
const PASSOS=$$('#simbolos li'),UV=PASSOS.map(l=>l.dataset.uv?l.dataset.uv.split(' ').map(Number):null),mira=$('#mira');
const FOR=[0,.5,.5,.5,.72,.42,1.25],PROF=[1,1.03,1.03,1.03,2,1.12,2.6],N0=PASSOS.length;
const pontoArte=(uv,o,s)=>[o[0]+(uv[0]-.5)*2.772*s,o[1]+(.029+(.5-uv[1])*1.559)*s,o[2]];
function camera(){const o=O(),s=LS(),base=[sx*.55,sy*.35,11],r={E:base,L:[sx*.12,sy*.06,0],abre:0,passo:-1};
 const E0=[o[0],o[1],o[2]+2.05*s];r.E0=[0,0,11];if(modo!='dentro')return r;
 const p=prog('dentro'),q=suave(0,.1,p);r.abre=suave(.05,.13,p);
 // passo contínuo: fica parado em cada símbolo e desliza até o próximo
 const x=lim((p-.06)/.94)*N0,k=Math.min(N0-1,x|0),fr=x-k,u=k<N0-1?suave(.55,1,fr):0;r.passo=p<.06?-1:(fr>.72&&k<N0-1?-1:k);
 const pose=j=>{const uv=UV[j];if(!uv)return{e:[0,0,0],l:[0,0]};const A=pontoArte(uv,E0.map((v,i)=>i==2?0:v),s),L=2.05*s,d=[(A[0]-E0[0]),(A[1]-E0[1])],f=FOR[j],end=j==N0-1&&k==j?suave(0,1,fr)*.75:0;return{e:[d[0]*(f+end),d[1]*(f+end),-L*(f+end)],l:[d[0]/L,d[1]/L]}};
 const P=pose(k),Z=pose(Math.min(N0-1,k+1)),m=i=>mix(P.e[i],Z.e[i],u),L=2.05*s,ez=m(2),ex=m(0),ey=m(1);
 const gira=(meio,e,f)=>{let v=1;for(let q=1.2;q<2.65;q+=.2){const z=L*q+ez;if(z>.2)v=Math.min(v,Math.atan((meio*s*q-Math.abs(e)-.09*s)/z)-Math.atan(f))}return Math.tan(Math.max(0,v))},lx=mix(P.l[0],Z.l[0],u),ly=mix(P.l[1],Z.l[1],u),mxx=gira(1.34,ex,C.TAN*a),myy=gira(.74,ey,C.TAN);
 const D=[lim(lx*.8,-mxx,mxx),lim(ly*.8,-myy,myy)];
 const e=[E0[0]+ex+sx*.07*s*q,E0[1]+ey+sy*.05*s*q,E0[2]+ez];
 r.E=base.map((v,i)=>mix(v,e[i],q));r.E0=[0,0,11].map((v,i)=>mix(v,E0[i],q));const al=[e[0]+D[0]*4,e[1]+D[1]*4,e[2]-4];r.L=r.L.map((v,i)=>mix(v,al[i],q));
 r.foc=UV[k]&&r.passo>=0?(()=>{const A=pontoArte(UV[k],o,s),kk=PROF[k];return E0.map((v,i)=>v+(A[i]-v)*kk)})():null;return r}
const proj=(M,p)=>{const m=M.m,w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];return[((m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12])/w*.5+.5)*C.cv.clientWidth,(.5-(m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13])/w*.5)*C.cv.clientHeight,w]};
/* escolher carta com o ponteiro */
let ult=null;
function acha(x,y){if(!ult)return-1;const{M,E}=ult,u=(x/C.cv.clientWidth*2-1)*C.TAN*a,v=(1-y/C.cv.clientHeight*2)*C.TAN,d=[0,1,2].map(i=>M.x[i]*u+M.y[i]*v-M.z[i]);let best=1e9,b=-1;
 for(let i=0;i<N;i++){const s=S[i];if(s.s<.1)continue;const q=[-s.q[0],-s.q[1],-s.q[2],s.q[3]],o=rot(q,E.map((v,j)=>v-s.p[j])),r=rot(q,d),k=-o[2]/r[2];if(k>0&&k<best&&Math.abs(o[0]+r[0]*k)<.55*s.s&&Math.abs(o[1]+r[1]*k)<.82*s.s){best=k;b=i}}return b}
const pux=$('#puxada'),nome=$('#nome');
function puxa(i){foco=i;document.body.classList.toggle('foco',i>=0);pux.hidden=i<0;if(i>=0){const c=CARTAS[i];pux.querySelector('h2').textContent=c.n;pux.querySelector('.chave').innerHTML='Palavra da carta: <b>'+c.k.toLowerCase()+'</b>';pux.querySelector('.perg').textContent=c.q;papel();sino(i)}else papel(.7)}
$('#devolver').onclick=()=>puxa(-1);addEventListener('keydown',e=>{if(e.key=='Escape'&&foco>=0)puxa(-1)});pux.querySelector('a').addEventListener('click',()=>puxa(-1));
function tira(i){if(postas.length>2||postas.includes(i)||embar>t)return;postas.push(i);const m=postas.length-1,c=CARTAS[i];papel();setTimeout(()=>{if(postas[m]!=i)return;$$('#mesa li span')[m].innerHTML=`<strong>${c.n}</strong>${c.q}`;sino(m)},calmo?0:650);
 $('#passo').textContent=['Mais duas.','Falta uma.','Leia as três como uma história só, da esquerda para a direita.'][m];if(m==2){$('#sorte').hidden=true;$('#denovo').hidden=$('#ler').hidden=false}}
$('#sorte').onclick=()=>{for(let n=postas.length,k=0;n<3;n++,k++)setTimeout(()=>{const l=ordem.filter(i=>!postas.includes(i));tira(l[Math.random()*l.length|0])},k*420)};
$('#denovo').onclick=()=>{embaralha();embar=t+(calmo?0:1.5);[0,.15,.3,.45,.6].forEach(d=>setTimeout(papel,d*1000));$$('#mesa span').forEach(s=>s.textContent='');$('#sorte').hidden=false;$('#denovo').hidden=$('#ler').hidden=true;$('#passo').textContent='Toque em uma carta do leque.'};
const TXT={Maiores:'22 cartas, de O Louco a O Mundo: os grandes temas de cada arcano.',Paus:'14 cartas sobre iniciativa, criação, movimento e vontade.',Copas:'14 cartas sobre emoções, vínculos e relações.',Espadas:'14 cartas sobre ideias, decisões e conflitos.',Ouros:'14 cartas sobre trabalho, recursos e vida concreta.'};
const mostraG=()=>$('#grupo').textContent=TXT[grupo]+' Arraste para passar, toque para puxar.';mostraG();
$$('#baralho .chips button').forEach(b=>b.onclick=()=>{$$('#baralho .chips button').forEach(x=>x.setAttribute('aria-pressed',x==b));grupo=b.textContent;G=iG(grupo);leque=0;mostraG();papel();b.scrollIntoView({block:'nearest',inline:'center'})});
/* ponteiro */
let ap=null;const livre=e=>!e.target.closest('a,button,select,label,aside,form,.papel,#oferta,#duvidas,footer,header');
addEventListener('pointermove',e=>{mouse=e.pointerType=='mouse';px=e.clientX;py=e.clientY;mx=px/innerWidth*2-1;my=1-py/innerHeight*2;if(!livre(e)&&!ap)px=-1;
 if(ap){const d=(e.clientX-ap.x)/innerWidth;ap.d+=Math.abs(e.clientX-ap.x)+Math.abs(e.clientY-ap.y);ap.x=e.clientX;ap.y=e.clientY;if(modo=='inicio'){giroV=-d*60;giro-=d*3}else{leque+=d*(largo()?1.25:.75);giroV=0}}},{passive:true});
addEventListener('pointerdown',e=>{if(e.button||!livre(e))return;ap={x:e.clientX,y:e.clientY,d:0};if(modo!='dentro'&&mouse)e.preventDefault()});
addEventListener('pointerup',e=>{const p=ap;ap=null;if(!p||p.d>9)return;const i=acha(e.clientX,e.clientY);if(foco>=0){puxa(-1);return}
 if(modo=='tiragem'){if(i>=0)tira(i)}else if(modo=='inicio'&&i==0)scrollTo({top:sec.dentro.offsetTop+innerHeight*.75,behavior:calmo?'auto':'smooth'});else if(i>=0&&(modo=='inicio'||modo=='baralho'&&G.includes(i)))puxa(i)});
addEventListener('pointercancel',()=>ap=null);document.addEventListener('pointerleave',()=>{px=-1});
/* laço */
const cab=$('header'),papelE=$('.papel');let ti=performance.now(),soma=0,cont=0,parado=false,prim=true;
const quat=(s,q,k)=>{let d=s[0]*q[0]+s[1]*q[1]+s[2]*q[2]+s[3]*q[3],g=d<0?-1:1,n=0;for(let i=0;i<4;i++){s[i]+=(q[i]*g-s[i])*k;n+=s[i]*s[i]}n=Math.sqrt(n);for(let i=0;i<4;i++)s[i]/=n};
let solA=[.5,.1],diaA=0;
function passo(){requestAnimationFrame(passo);const n=performance.now(),dr=n-ti;ti=n;const dt=Math.min(.05,dr/1000);
 const topo=papelE.getBoundingClientRect(),claro=topo.top<34&&topo.bottom>34;
 if(topo.top<0||document.hidden){cab.classList.toggle('claro',claro);if(!parado){parado=true;C.cv.style.visibility='hidden'}scr=scrollY;return}if(parado){parado=false;C.cv.style.visibility=''}
 t+=dt;agora=t;scr+=(scrollY-scr)*(calmo?1:1-Math.exp(-dt*9));if(Math.abs(scrollY-scr)>innerHeight*2.5)scr=scrollY;
 a=C.mede();sx+=(mx-sx)*(1-Math.exp(-dt*4));sy+=(my-sy)*(1-Math.exp(-dt*4));
 const meio=scr+innerHeight/2;ant=modo;modo='inicio';for(const k in sec)if(meio>=sec[k].offsetTop)modo=k;
 if(ant!=modo){if(foco>=0)puxa(-1);leque=0;if(modo=='baralho'||ant=='baralho'&&modo=='dentro')mira.classList.remove('v')}
 if(!calmo&&!(modo=='inicio'&&ap))giro+=(giroV+.045)*dt;giroV*=Math.exp(-dt*1.8);
 if(modo=='baralho'){const s0=largo()?1.62:Math.min(1.5,3*a),m=(G.length-1)/2*1.2*s0/9.5;leque=lim(leque,-m,m)}else if(modo=='tiragem')leque=lim(leque,-.3,.3);
 const pd=(scr-sec.dentro.offsetTop)/(sec.dentro.offsetHeight-innerHeight),ps=(scr-sec.baralho.offsetTop+innerHeight)/innerHeight;flash=pd<=1?suave(.94,.995,pd):1-suave(.55,1.02,ps);if(modo=='inicio')flash=0;
 sobre=(mouse||ap)&&px>=0&&foco<0&&modo!='dentro'&&!(ap&&ap.d>9)?acha(px,py):-1;if(modo=='tiragem'&&(postas.length>2||postas.includes(sobre)))sobre=-1;
 for(let i=0;i<N;i++){const s=S[i];posa(i);const A=alvo,troca=prim?1:0,k=calmo||troca&&0?1:1-Math.exp(-dt*(3.4+s.r*2.6)*(i==foco||i==sobre?1.6:1)),dx=A.p[0]-s.p[0],dy=A.p[1]-s.p[1],dz=A.p[2]-s.p[2];
  s.p[0]+=dx*k;s.p[1]+=dy*k;s.p[2]+=dz*k;quat(s.q,A.q,k);s.s+=(A.s-s.s)*k;s.b+=(A.b+lim(Math.hypot(dx,dy)*.07,0,.34)-s.b)*Math.min(1,k*1.6);s.f+=(A.f-s.f)*k;s.h+=((i==sobre&&!(modo=='inicio'&&i==0&&0)?1:0)-s.h)*(1-Math.exp(-dt*10));s.d=Math.hypot(dx,dy,dz)+Math.abs(1-Math.abs(s.q[3]))*2;
  const o=i*12;C.inst.set(s.p,o);C.inst[o+3]=s.s;C.inst.set(s.q,o+4);C.inst[o+8]=i;C.inst[o+9]=s.h;C.inst[o+10]=s.f;C.inst[o+11]=s.b}
 const c=camera(),M=C.matriz(c.E,c.L,a),lv=S[0],rel=(modo=='inicio'||modo=='dentro')&&foco<0&&lv.d<.02;ult={M,E:c.E};
 const alvS=modo=='inicio'||modo=='dentro'?[O()[0]/3.57,O()[1]/3.57]:modo=='baralho'?[0,-.1]:modo=='tiragem'?[0,.2]:[largo()?a*.42:0,largo()?0:.35],kd=1-Math.exp(-dt*2);solA[0]+=(alvS[0]-solA[0])*kd;solA[1]+=(alvS[1]-solA[1])*kd;diaA+=((modo=='ano'?.9:modo=='baralho'?.45:.25)-diaA)*kd;
 const foi=C.desenha({M,E:c.E,E0:c.E0,O:lv.p,S:lv.s,abre:c.abre,rel,dentro:c.abre>.98&&rel&&C.temRelevo(),flash,sol:solA,dia:diaA,t,luz:[solA[0]*3.57,solA[1]*3.57,2.5],nev:modo=='baralho'||modo=='ano'?12:11.5});
 if(foi)prim=false;
 // textos presos à cena
 if(modo=='dentro'){PASSOS.forEach((l,i)=>l.classList.toggle('v',i==c.passo&&pd<.97));if(c.foc){const q=proj(M,c.foc);mira.style.transform=`translate(${q[0]}px,${q[1]}px)`;mira.classList.toggle('v',c.passo<N0-1)}else mira.classList.remove('v')}else PASSOS.forEach(l=>l.classList.remove('v'));
 if(modo=='tiragem')$$('#mesa li').forEach((l,j)=>{const p=mesaP(j),s=mesaS(),q=proj(M,[p[0],p[1]-.87*s,p[2]]);l.style.left=q[0]+'px';l.style.top=q[1]+'px'});
 cab.classList.toggle("claro",claro||flash>.45||modo=="dentro"&&c.abre>.6);
 const vn=sobre>=0&&mouse&&modo!='tiragem'&&modo!='ano';nome.style.opacity=vn?1:0;if(vn){nome.textContent=CARTAS[sobre].n;nome.style.transform=`translate(${Math.min(px+16,innerWidth-190)}px,${py+18}px)`}
 document.body.style.cursor=sobre>=0&&modo!='ano'?'pointer':ap?'grabbing':'';
 if(dr<150&&foi){soma+=dr;if(++cont>70){const m=soma/cont;if(m>24&&C.escala()>.55)C.escala(C.escala()*.86);soma=cont=0}}}
passo();
})();
