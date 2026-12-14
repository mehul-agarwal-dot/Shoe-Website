/**
 * HASTE scene: loader, hero, 3D shoe (three.js), shoe rack, scroll effects.
 * Needs js/config.js and three.js (loaded before this file).
 */
(function(){
/* ===== EDIT HERE: brand name and colours ===== */
var BRAND=window.HASTE.BRAND;
var R0=document.documentElement.style;['bg','ink','bone','acc','shoe'].forEach(function(k){R0.setProperty('--'+k,BRAND[k])});
document.title=BRAND.name+' — Shoes built for the next step';
document.querySelectorAll('[data-brand]').forEach(function(e){e.textContent=BRAND.name});
var gi=document.querySelector('.giant'),nl=BRAND.name.length;gi.setAttribute('aria-label',BRAND.name);gi.style.fontSize='min('+(170/nl)+'vw,34rem)';
gi.innerHTML=BRAND.name.split('').map(function(c,i){return '<span style="transition-delay:'+(i*.06)+'s">'+c+'</span>'}).join('');
var $=function(s){return document.querySelector(s)},rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var pc=$('#pc'),n=0,t=setInterval(function(){n+=Math.ceil(Math.random()*9);if(n>=100){n=100;clearInterval(t);setTimeout(function(){document.body.classList.add('in')},250)}pc.textContent=n},rm?1:40);
var cur=$('#cur'),cx=0,cy=0,tx=0,ty=0,mx=0,my=0,sx=0,sy=0;
addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
document.querySelectorAll('a,button,.stage,.card').forEach(function(el){el.addEventListener('mouseenter',function(){cur.classList.add('big')});el.addEventListener('mouseleave',function(){cur.classList.remove('big')})});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.r').forEach(function(el){io.observe(el)});

/* colorway */
var tS,tA;
document.querySelectorAll('.sw button').forEach(function(b){b.addEventListener('click',function(){
 document.querySelectorAll('.sw button').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');
 var r=document.documentElement.style;r.setProperty('--bg',b.dataset.bg);r.setProperty('--shoe',b.dataset.s);r.setProperty('--acc',b.dataset.a);
 $('#cn').textContent=b.dataset.n;if(tS){tS.set(b.dataset.s);tA.set(b.dataset.a)}
})});

var SH=window.HASTE.SH;
if(!window.THREE){return}
tS=new THREE.Color(BRAND.shoe);tA=new THREE.Color(BRAND.acc);
var L=6,PI=Math.PI;
var HP=[[0,1.2],[.05,2.0],[.2,2.25],[.38,2.0],[.5,2.2],[.65,1.55],[.82,1.0],[1,.6]];
function H(u){for(var i=1;i<HP.length;i++)if(u<=HP[i][0]){var a=HP[i-1],b=HP[i],k=(u-a[0])/(b[0]-a[0]);k=(1-Math.cos(k*PI))/2;return a[1]+(b[1]-a[1])*k}return .6}
function W(u){return .98*Math.pow(Math.sin(PI*u),.5)*(.8+.2*Math.min(1,u*2.2))}
function VM(u){return u>.07&&u<.42?Math.pow(Math.sin(PI*(u-.07)/.35),.6):0}
function P(u,a,o){o=o||0;return [(u-.5)*L,.38+(H(u)+o)*Math.pow(Math.sin(a),.7),(W(u)+o)*Math.cos(a)]}
function surf(u0,u1,off,clip){var nu=64,nv=28,pos=[],uv=[],idx=[],i,j;
 for(i=0;i<=nu;i++){var u=u0+(u1-u0)*i/nu,vm=clip?VM(u):0;for(j=0;j<=nv;j++){var a=.03+vm+(PI-.06-2*vm)*j/nv,p=P(u,a,off);pos.push(p[0],p[1],p[2]);uv.push(u*30,a*9)}}
 for(i=0;i<nu;i++)for(j=0;j<nv;j++){var q=i*(nv+1)+j,r=q+nv+1;idx.push(q,r,q+1,r,r+1,q+1)}
 var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
function plan(k,d){var s=new THREE.Shape(),N=48,i,u;
 for(i=0;i<=N;i++){u=i/N;var x=(u-.5)*L*1.03,z=(W(u)*1.07+.05*Math.sin(PI*u))*k;i?s.lineTo(x,z):s.moveTo(x,z)}
 for(i=N;i>=0;i--){u=i/N;s.lineTo((u-.5)*L*1.03,-(W(u)*1.07+.05*Math.sin(PI*u))*k)}
 var g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:.06,bevelSize:.05,bevelSegments:3,curveSegments:1});g.rotateX(-PI/2);return g}
function tube(pts,r){return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(function(p){return new THREE.Vector3(p[0],p[1],p[2])})),24,r,6)}
var kc=document.createElement('canvas');kc.width=kc.height=32;var kx=kc.getContext('2d');kx.fillStyle='#777';kx.fillRect(0,0,32,32);kx.lineWidth=3;
for(var q=-32;q<64;q+=8){kx.strokeStyle='#fff';kx.beginPath();kx.moveTo(q,0);kx.lineTo(q+32,32);kx.stroke();kx.strokeStyle='#222';kx.beginPath();kx.moveTo(q+4,32);kx.lineTo(q+36,0);kx.stroke()}
var knit=new THREE.CanvasTexture(kc);knit.wrapS=knit.wrapT=THREE.RepeatWrapping;
var sh=document.createElement('canvas');sh.width=sh.height=128;var sg=sh.getContext('2d'),gr=sg.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(0,0,0,.5)');gr.addColorStop(1,'rgba(0,0,0,0)');sg.fillStyle=gr;sg.fillRect(0,0,128,128);
var shTex=new THREE.CanvasTexture(sh);
function makeShoe(){
 var root=new THREE.Group(),pv=new THREE.Group();pv.position.y=-1.15;root.add(pv);
 var D=THREE.DoubleSide;
 var m={up:new THREE.MeshStandardMaterial({color:0xffffff,roughness:.9,bumpMap:knit,bumpScale:2,side:D}),
  ac:new THREE.MeshStandardMaterial({color:0xffffff,roughness:.5,side:D}),
  so:new THREE.MeshStandardMaterial({color:0xF2EFE8,roughness:.45}),
  ink:new THREE.MeshStandardMaterial({color:0x0D0F2B,roughness:.8}),
  lc:new THREE.MeshStandardMaterial({color:0xF2EFE8,roughness:.9}),
  col:new THREE.MeshStandardMaterial({color:0x0D0F2B,roughness:.8,side:D})};
 var G={};['out','mid','up','acc','lace'].forEach(function(n){G[n]=new THREE.Group();pv.add(G[n])});
 function add(g,mt,gr){var o=new THREE.Mesh(g,mt);G[gr].add(o);return o}
 add(surf(0,1,0,1),m.up,'up');add(surf(.8,1,.045,0),m.ac,'acc');add(surf(0,.26,.04,1),m.ac,'acc');
 var s1=add(plan(1,.38),m.so,'mid');s1.position.y=.06;var s2=add(plan(.97,.06),m.ink,'out');s2.position.y=-.1;
 for(var k=0;k<6;k++){var u=.44+k*.055,pts=[];for(var j=0;j<=10;j++)pts.push(P(u,.5+(PI-1)*j/10,.06));add(tube(pts,.045),m.lc,'lace')}
 [1,-1].forEach(function(sgn){var pts=[],t;for(t=0;t<=1.001;t+=.1){var p=P(.16+.66*t,.3+.9*Math.pow(1-t,1.6),.05);pts.push([p[0],p[1],sgn*p[2]])}add(tube(pts,.07),m.ac,'acc');
  var e=[];for(t=0;t<=1.001;t+=.1){var p2=P(.07+.35*t,VM(.07+.35*t)+.05+(t>0?0:.4),.05);e.push([p2[0],p2[1],sgn*p2[2]])}add(tube(e,.09),m.col,'acc')});
 var hb=add(new THREE.BoxGeometry(.14,.55,.32),m.ac,'acc');var hp=P(.04,PI/2,0);hb.position.set(hp[0]-.04,hp[1]-.15,0);hb.rotation.z=.2;
 var sp=new THREE.Mesh(new THREE.PlaneGeometry(10,4.6),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));sp.rotation.x=-PI/2;sp.position.y=-1.32;sp.raycast=function(){};root.add(sp);
 return{root:root,pv:pv,m:m,G:G,sp:sp}}
var vs=[];
function viewer(cv,upd,opt){opt=opt||{};
 var r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));
 var sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,.1,60);
 sc.add(new THREE.HemisphereLight(0xffffff,0x6677bb,.95));
 var k=new THREE.DirectionalLight(0xffffff,1.2);k.position.set(4,8,6);sc.add(k);
 var rl=new THREE.DirectionalLight(0xffffff,.7);rl.position.set(-6,3,-6);sc.add(rl);
 var s=opt.ns?null:makeShoe();if(s)sc.add(s.root);
 var o={cv:cv,r:r,sc:sc,cam:cam,s:s,vis:false,upd:upd};
 function size(){var w=cv.clientWidth||1,h=cv.clientHeight||1;r.setSize(w,h,false);cam.aspect=w/h;var d=opt.d?opt.d(cam.aspect):Math.max(12,13.4/cam.aspect);cam.position.set(0,opt.y!==undefined?opt.y:2,d);cam.lookAt(0,opt.ly||0,0);cam.updateProjectionMatrix();o.w=w;o.h=h}
 size();new ResizeObserver(size).observe(cv);
 new IntersectionObserver(function(e){o.vis=e[0].isIntersecting}).observe(cv);
 vs.push(o);return o}
document.querySelectorAll('.sp').forEach(function(el){el.innerHTML=el.innerHTML.split('<br>').map(function(l){return '<span class="ln">'+l.split('').map(function(c,i){return '<span class="ch" style="--i:'+i+'">'+(c===' '?'&nbsp;':c)+'</span>'}).join('')+'</span>'}).join('<br>');io.observe(el)});
var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);var el=e.target,n=+el.dataset.n,t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1600);k=1-Math.pow(1-k,3);el.textContent=Math.round(n*k)+(el.dataset.s||'');if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.6});
document.querySelectorAll('[data-n]').forEach(function(el){cio.observe(el)});
function prog(el){var r=el.getBoundingClientRect(),h=el.offsetHeight-innerHeight;return Math.min(1,Math.max(0,-r.top/h))}
var hero=$('.hero'),giant=$('.giant'),T=0,sv=0,ly0=0;
var v1=viewer($('#c1'),function(o){
 var p=prog(hero),ep=p*p*(3-2*p),g=o.s.root;
 g.rotation.y=rm?-.4:-.5+T*.2+sx*1.2+ep*PI*1.6;g.rotation.x=.08+sy*.3-ep*.35;
 var sc=1+ep*.3;g.scale.set(sc,sc,sc);g.position.set(ep*-1.2,ep*.4,0);
 giant.style.transform='translate(-50%,-56%) scale('+(1+ep*.5)+')';giant.style.opacity=1-ep*.9},{d:function(a){return Math.max(9.4,13.4/a)},y:1.6,ly:-.1});
/* examine */
var ry=-.35,rx=.15,vy=0,drag=false,lx=0,ly=0,idle=0,focus=null,fx=null;
var HS=[
 {p:P(.64,.6,.08),n:[0,.2,1],ry:.15,rx:.1,t:'One-piece knit',b:'No seams where your foot bends. Knit from 14 recycled bottles and shaped to hold after a thousand miles.'},
 {p:P(.5,1.2,.12),n:[0,1,.3],ry:-.2,rx:.55,t:'Flat laces, quick lock',b:'Wide, flat laces stay tied and spread pressure across the top of your foot.'},
 {p:P(.08,.9,.08),n:[-.6,.1,1],ry:1.0,rx:.1,t:'Heel lock',b:'A sculpted cup and pull tab hold your heel in place, so you can skip the double knot.'},
 {p:[.4,.25,W(.57)*1.07+.1],n:[0,0,1],ry:.1,rx:.05,t:'Rebound midsole',b:'Recycled foam that is soft on landing and quick on the push-off. It gives back most of the energy you put in.'},
 {p:P(.93,.7,.1),n:[.7,.1,1],ry:-.9,rx:.1,t:'Toe guard',b:'A bonded cap shrugs off scuffs from curbs, stairs and the occasional bike pedal.'}];
var btns=[].slice.call(document.querySelectorAll('.hp')),stg=$('#stg'),V=new THREE.Vector3(),N=new THREE.Vector3();
btns.forEach(function(b,i){b.addEventListener('click',function(e){e.stopPropagation();var h=HS[i];focus=i;fx=h.rx;idle=0;
 $('#info').innerHTML='<h3>'+h.t+'</h3><p>'+h.b+'</p>';btns.forEach(function(x,j){x.classList.toggle('on',j===i)})});
 b.addEventListener('pointerdown',function(e){e.stopPropagation()})});
var v2=viewer($('#c2'),function(o,dt){
 if(drag){}else if(focus!==null){var d=HS[focus].ry-ry;d=Math.atan2(Math.sin(d),Math.cos(d));ry+=d*.08;rx+=(fx-rx)*.08;vy=0}
 else{ry+=vy+sv*.004;vy*=.94;if(++idle>150)ry+=.004;rx+=(.15-rx)*.02}
 o.s.root.rotation.y=ry;o.s.root.rotation.x=rx;o.s.root.updateMatrixWorld(true);
 HS.forEach(function(h,i){V.set(h.p[0],h.p[1],h.p[2]);o.s.pv.localToWorld(V);var w=V.clone();N.set(h.n[0],h.n[1],h.n[2]).transformDirection(o.s.pv.matrixWorld);
  var vis=N.dot(o.cam.position.clone().sub(w))>.2;V.project(o.cam);
  btns[i].style.transform='translate('+((V.x*.5+.5)*o.w)+'px,'+((-V.y*.5+.5)*o.h)+'px)';btns[i].classList.toggle('off',!vis)})});
var cv2=$('#c2');
cv2.addEventListener('pointerdown',function(e){drag=true;lx=e.clientX;ly=e.clientY;focus=null;btns.forEach(function(x){x.classList.remove('on')});cv2.setPointerCapture(e.pointerId)});
cv2.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;vy=dx*.012;ry+=dx*.012;rx=Math.max(-.4,Math.min(.8,rx+dy*.006));idle=0});
['pointerup','pointercancel'].forEach(function(ev){cv2.addEventListener(ev,function(){drag=false})});
/* rack */

var LY=[['out','Outsole','Thin grip rubber, only 2 mm. It wears slowly and weighs almost nothing.'],['mid','Midsole','A recycled foam core that rebounds on every step.'],['up','Knit upper','One seamless piece, knit from 14 recycled bottles.'],['acc','Overlays','Toe guard, heel cup, side stripe and pull tab, all bonded on.'],['lace','Laces','Flat, wide and made to stay tied.']];
var EX={out:-1,mid:-.45,up:.25,acc:1,lace:1.6},LM={out:['ink'],mid:['so'],up:['up'],acc:['ac','col'],lace:['lc']};
var POS=[[-1.8,1.6],[1.8,1.6],[-1.8,-1.4],[1.8,-1.4]];
var rv=viewer($('#c3'),function(o){rackUpd(o)},{ns:1,d:function(a){return Math.max(10.5,12.4/a)},y:.9,ly:.8});
var RK=[],sel=-1,hov=-1,hl=null,rry=0,rdrag=false,lx2=0,mv=0,tags=[].slice.call(document.querySelectorAll('.tg')),bk=$('#bk'),pn=$('#pn');
var wood=new THREE.MeshStandardMaterial({color:0x232770,roughness:.7});
function box(w,h,d,x,y,z,mt){var b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt||wood);b.position.set(x,y,z);rv.sc.add(b)}
[1.6,-1.4].forEach(function(y){box(7.4,.16,2.4,0,y-.08,0)});box(7.4,.16,2.4,0,3.3,0);
[-3.6,3.6].forEach(function(x){box(.16,4.9,2.4,x,.9,0)});
box(7.4,5,.1,0,.85,-1.2,new THREE.MeshStandardMaterial({color:0x0f1138,roughness:1}));
SH.forEach(function(d,i){var s=makeShoe();s.pv.scale.y=d.hy;s.root.userData.i=i;s.root.rotation.y=-.55;s.root.scale.setScalar(.38);s.root.position.set(POS[i][0],POS[i][1]+.52,0);rv.sc.add(s.root);
 var k={s:s,sc:.38,ry:-.55,a:1,ex:0,exT:0,vi:0,tS:new THREE.Color(d.v[0][1]),tA:new THREE.Color(d.v[0][2])};s.m.up.color.copy(k.tS);s.m.ac.color.copy(k.tA);RK.push(k)});
function panel(){
 if(sel<0){pn.innerHTML='<h3>Pick a pair.</h3><p>Four pairs on the rack. Click one to take it down. You will see its details, every color it comes in, and each layer it is built from.</p>';return}
 var d=SH[sel],k=RK[sel];
 pn.innerHTML='<h3>'+d.n+'<small>'+d.pr+'</small></h3><p>'+d.tg+' <em>('+d.v[k.vi][0]+')</em></p><div class="spec">'+d.sp.map(function(x){return '<div><b>'+x[0]+'</b>'+x[1]+'</div>'}).join('')+'</div><h4>Variations</h4><div class="vs">'+d.v.map(function(v,j){return '<button class="vb" data-j="'+j+'" aria-label="'+v[0]+'" aria-pressed="'+(j===k.vi)+'" style="--a:'+v[1]+';--b:'+v[2]+'"></button>'}).join('')+'</div><h4>Layers</h4><label class="ex">Pull apart <input type="range" id="exr" min="0" max="100" value="'+Math.round(k.exT*100)+'"></label><div class="ly">'+LY.map(function(l){return '<button data-n="'+l[0]+'">'+l[1]+'</button>'}).join('')+'</div><p id="lt">Slide to pull the shoe apart, then point at a layer.</p><a class="btn" href="#buy" id="gb">Get this pair</a>'}
function pick(i){if(sel>=0)return;var k=RK[i];sel=i;k.ry=Math.atan2(Math.sin(k.ry),Math.cos(k.ry));rry=k.ry;k.exT=0;hl=null;panel();bk.classList.remove('off')}
function back(){if(sel<0)return;var k=RK[sel];k.ry=Math.atan2(Math.sin(k.ry),Math.cos(k.ry));k.exT=0;sel=-1;hl=null;panel();bk.classList.add('off')}
panel();bk.addEventListener('click',back);addEventListener('keydown',function(e){if(e.key==='Escape')back()});
tags.forEach(function(b,i){b.addEventListener('click',function(){pick(i)})});
pn.addEventListener('click',function(e){var b=e.target.closest('.vb'),l=e.target.closest('.ly button');if(sel<0)return;
 if(e.target.closest('#gb')){window.HASTE_BUY&&window.HASTE_BUY(sel,RK[sel].vi);return}
 if(b){var k=RK[sel],v=SH[sel].v[+b.dataset.j];k.vi=+b.dataset.j;k.tS.set(v[1]);k.tA.set(v[2]);panel()}
 if(l){RK[sel].exT=1;$('#exr').value=100}});
pn.addEventListener('input',function(e){if(e.target.id==='exr'&&sel>=0)RK[sel].exT=e.target.value/100});
function lay(e,on){var b=e.target.closest&&e.target.closest('.ly button');if(!b)return;hl=on?b.dataset.n:null;if(on){$('#lt').textContent=LY.filter(function(x){return x[0]===b.dataset.n})[0][2]}}
['mouseover','focusin'].forEach(function(ev){pn.addEventListener(ev,function(e){lay(e,1)})});['mouseout','focusout'].forEach(function(ev){pn.addEventListener(ev,function(e){lay(e,0)})});
function rackUpd(o){
 RK.forEach(function(k,i){
  var S=sel===i,ot=sel>=0&&!S,r=k.s.root,m=k.s.m,tp,ts,H2=hov===i&&sel<0;
  if(S){tp=[0,.3,1.4];ts=.7;if(!rdrag)rry+=.004;k.ry+=(rry-k.ry)*.15}
  else{tp=[POS[i][0],POS[i][1]+.52+(H2?.2:0),0];ts=.38;k.ry+=((H2?-.1:-.55)+Math.sin(T+i*2)*.04+Math.max(-1,Math.min(1,sv*.02))-k.ry)*.08}
  r.position.x+=(tp[0]-r.position.x)*.09;r.position.y+=(tp[1]-r.position.y)*.09;r.position.z+=(tp[2]-r.position.z)*.09;
  k.sc+=(ts-k.sc)*.09;r.scale.setScalar(k.sc);r.rotation.y=k.ry;
  k.ex+=((S?k.exT:0)-k.ex)*.08;for(var n in EX)k.s.G[n].position.y=EX[n]*k.ex;
  k.a+=((ot?.12:1)-k.a)*.1;m.up.color.lerp(k.tS,.1);m.ac.color.lerp(k.tA,.1);
  Object.keys(m).forEach(function(c){var mt=m[c];if(mt.opacity!==k.a){mt.opacity=k.a;var tr=k.a<.99;if(mt.transparent!==tr){mt.transparent=tr;mt.needsUpdate=true}}});
  k.s.sp.material.opacity=k.a;
  for(var n2 in LM)LM[n2].forEach(function(c){m[c].emissive.setHex(0xffffff);m[c].emissiveIntensity=(S&&hl===n2)?.35:0});
  V.set(POS[i][0],POS[i][1]-.5,1.3).project(o.cam);tags[i].style.transform='translate('+((V.x*.5+.5)*o.w)+'px,'+((-V.y*.5+.5)*o.h)+'px)';tags[i].classList.toggle('off',sel>=0)})}
var c3=$('#c3'),rc=new THREE.Raycaster(),pt=new THREE.Vector2();
function hit(e){var b=c3.getBoundingClientRect();pt.set((e.clientX-b.left)/b.width*2-1,-((e.clientY-b.top)/b.height)*2+1);rc.setFromCamera(pt,rv.cam);var h=rc.intersectObjects(RK.map(function(k){return k.s.root}),true)[0];if(!h)return -1;var q=h.object;while(q&&q.userData.i===undefined)q=q.parent;return q?q.userData.i:-1}
c3.addEventListener('pointerdown',function(e){rdrag=true;lx2=e.clientX;mv=0;c3.setPointerCapture(e.pointerId)});
c3.addEventListener('pointermove',function(e){if(rdrag){var dx=e.clientX-lx2;lx2=e.clientX;mv+=Math.abs(dx);if(sel>=0)rry+=dx*.012}else if(sel<0&&e.pointerType==='mouse'){hov=hit(e);c3.style.cursor=hov>=0?'pointer':'default'}});
c3.addEventListener('pointerup',function(e){rdrag=false;if(mv<6&&sel<0){var i=hit(e);if(i>=0)pick(i)}});
c3.addEventListener('pointercancel',function(){rdrag=false});c3.addEventListener('pointerleave',function(){hov=-1});
var as=$('#assemble'),AC=[['01','Start with the sole.','Thin grip rubber, only 2 mm.'],['02','Press in the foam.','A recycled rebound midsole.'],['03','Knit the upper.','One seamless piece from 14 bottles.'],['04','Bond the details.','Toe guard, heel cup and side stripe.'],['05','Lace up.','212 grams, ready to run late.']],AO=['out','mid','up','acc','lace'],astep=-1,adots=[].slice.call(document.querySelectorAll('#ad i'));
viewer($('#c4'),function(o){var p=rm?1:prog(as),g=o.s.G;
 AO.forEach(function(n,i){var t=cl((p-i*.16)/.2),e=1-Math.pow(1-t,3);g[n].position.y=(1-e)*(i%2?10:-10);g[n].position.x=(1-e)*(i%2?-3:3);g[n].rotation.y=(1-e)*(i%2?2:-2)});
 o.s.root.rotation.y=-.6+p*PI*1.4;o.s.root.rotation.x=.12;var sc=.95+Math.sin(p*PI)*.1;o.s.root.scale.set(sc,sc,sc);
 var k=Math.min(4,Math.floor(p/.17));if(k!==astep){astep=k;var c=AC[k];$('#an').textContent=c[0];$('#at').textContent=c[1];$('#ap').textContent=c[2];var ac=$('.acap');ac.classList.remove('sw');void ac.offsetWidth;ac.classList.add('sw');adots.forEach(function(d,j){d.classList.toggle('on',j===k)})}
},{d:function(a){return Math.max(11,14/a)},y:1.6,ly:0});
var st=$('#story'),chs=[].slice.call(document.querySelectorAll('.chp')),bgs=[].slice.call(document.querySelectorAll('.bgc')),pgl=$('.pgl i'),pb=$('#pb'),mq=$('.mq div'),mxp=0;
function cl(v){return Math.max(0,Math.min(1,v))}
function scrollFx(){
 var yy=scrollY;sv+=((yy-ly0)-sv)*.12;ly0=yy;
 pb.style.transform='scaleX('+cl(yy/(document.documentElement.scrollHeight-innerHeight))+')';
 var hf=mq.scrollWidth/2;mxp-=1.2+Math.abs(sv)*.5;if(mxp<-hf)mxp+=hf;mq.style.transform='translateX('+mxp+'px) skewX('+Math.max(-14,Math.min(14,-sv*.3))+'deg)';
 var p=prog(st);
 chs.forEach(function(c,i){var t=p*3-i,o=1,y=0;
  if(i>0&&t<.2){o=cl(t/.2);y=(1-o)*60}
  if(i<2&&t>.55){var e=cl((t-.55)/.2);o=1-e;y=-e*60}
  c.style.opacity=o;c.style.transform='translateY('+y+'px)';c.firstElementChild.style.transform='translateX('+((t-.5)*-8)+'vw)'});
 bgs.forEach(function(b,i){if(i)b.style.clipPath='inset('+((1-cl((p*3-i+.35)/.35))*100)+'% 0 0 0)'});
 pgl.style.transform='scaleY('+p+')'}
function frame(){
 scrollFx();T+=.016;cx+=(tx-cx)*.18;cy+=(ty-cy)*.18;cur.style.transform='translate('+cx+'px,'+cy+'px)';sx+=(mx-sx)*.06;sy+=(my-sy)*.06;
 vs.forEach(function(o){if(!o.vis)return;if(o.s){var m=o.s.m;m.up.color.lerp(tS,.08);m.ac.color.lerp(tA,.08);m.lc.color.lerp(tS,.08)}o.upd(o);o.r.render(o.sc,o.cam)});
 requestAnimationFrame(frame)}
frame();
})();
