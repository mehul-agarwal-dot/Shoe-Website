/**
 * HASTE shop: configurator, bag, checkout, limited drop, sticky buy bar,
 * exit-intent offer, reviews. Needs js/config.js and js/scene.js.
 * SECURITY: this file never collects card numbers. See README.
 */
(function(){
var SH=window.HASTE.SH||[];if(!SH.length)return;
var SHOP=window.HASTE.SHOP;
var $=function(s){return document.querySelector(s)},esc=function(t){return String(t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var price=function(i){return parseFloat(SH[i].pr.replace(/[^0-9.]/g,''))},money=function(n){return SHOP.cur+n.toFixed(2)};
var S={i:0,v:0,sz:null,cart:[],view:'bag',promo:null,ship:{},busy:false,done:null,err:{}};
try{var sv=JSON.parse(localStorage.getItem('haste_cart')||'[]');if(Array.isArray(sv))S.cart=sv.filter(function(l){return l&&SH[l.i]&&SH[l.i].v[l.v]&&SHOP.sizes.indexOf(l.s)>-1&&l.q>=1&&l.q<=10})}catch(e){}
function save(){try{localStorage.setItem('haste_cart',JSON.stringify(S.cart))}catch(e){}badge()}
function count(){return S.cart.reduce(function(a,l){return a+l.q},0)}
function badge(){var c=$('#cc');c.textContent=count();c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')}
function toast(t){var e=$('#ts');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove('on')},2400)}
function dl(a,b){var f=function(n){var d=new Date(Date.now()+n*864e5);return d.toLocaleDateString(undefined,{month:'short',day:'numeric'})};return f(a)+' – '+f(b)}
/* ---- product configurator ---- */
function draw(){
 var d=SH[S.i],v=d.v[S.v],st=SHOP.stock[S.i];
 var bv=$('#bv');bv.style.setProperty('--pc',v[1]);var sv2=$('#bs');sv2.style.setProperty('--shoe',v[1]);sv2.style.setProperty('--acc',v[2]);$('#bn').textContent=d.n.toUpperCase();
 $('#th').innerHTML=SH.map(function(x,j){return '<button data-m="'+j+'" aria-pressed="'+(j===S.i)+'">'+esc(x.n)+'</button>'}).join('');
 var sizes=SHOP.sizes.map(function(z,k){var out=st[k]<=0;return '<button class="sz" data-z="'+z+'" aria-pressed="'+(S.sz===z)+'"'+(out?' disabled':'')+' aria-label="Size '+z+(out?' sold out':'')+'">'+z+'</button>'}).join('');
 var low=S.sz!==null&&st[SHOP.sizes.indexOf(S.sz)]<=3?'Only '+st[SHOP.sizes.indexOf(S.sz)]+' left in this size.':'';
 $('#bp').innerHTML='<h3>'+esc(d.n)+'<small>'+esc(d.pr)+'</small></h3><p>'+esc(d.tg)+'</p>'+rating(S.i)+
 '<h4>Colour <span>'+esc(v[0])+'</span></h4><div class="vs">'+d.v.map(function(x,j){return '<button class="vb" data-c="'+j+'" aria-label="'+esc(x[0])+'" aria-pressed="'+(j===S.v)+'" style="--a:'+x[1]+';--b:'+x[2]+'"></button>'}).join('')+'</div>'+
 '<h4>Size (US) <span>Fits true to size</span></h4><div class="szs">'+sizes+'</div>'+
 '<div class="fnd"><label for="fl">Not sure? Foot length (cm)</label><input id="fl" type="number" min="20" max="34" step="0.1" inputmode="decimal"></div><div class="msg" id="mg" aria-live="polite">'+low+'</div>'+
 '<button class="cta" data-act="add">Add to bag — '+money(price(S.i))+'</button>'+
 '<div class="trust"><div>Free shipping over '+money(SHOP.freeShip)+'</div><div>60-day free returns</div><div>Arrives '+dl(3,6)+'</div><div>2-year warranty</div></div>';sbUpdate()}
$('#bp').addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;
 if(t.dataset.c!==undefined){S.v=+t.dataset.c;draw()}
 else if(t.dataset.z){S.sz=+t.dataset.z;draw()}
 else if(t.dataset.act==='add')add()});
$('#bp').addEventListener('input',function(e){if(e.target.id!=='fl')return;var cm=parseFloat(e.target.value);if(!(cm>=20&&cm<=34)){$('#mg').textContent='';return}
 var us=Math.round(3*(cm/2.54)-22),k=SHOP.sizes.indexOf(Math.max(6,Math.min(12,us)));
 if(k>-1&&SHOP.stock[S.i][k]>0){S.sz=SHOP.sizes[k];var fl=e.target.value;draw();$('#fl').value=fl;$('#fl').focus();$('#mg').textContent='We suggest US '+S.sz+' for a '+fl+' cm foot.'}else $('#mg').textContent='Your size looks sold out in this model. Try another.'});
$('#th').addEventListener('click',function(e){var b=e.target.closest('button');if(b){S.i=+b.dataset.m;S.v=0;S.sz=null;draw()}});
$('#bv').addEventListener('pointermove',function(e){var r=this.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;var s=$('#bs');s.style.setProperty('--ry',(x*22)+'deg');s.style.setProperty('--rx',(-y*14)+'deg')});
$('#bv').addEventListener('pointerleave',function(){var s=$('#bs');s.style.setProperty('--ry','0deg');s.style.setProperty('--rx','0deg')});
window.HASTE_BUY=function(i,v){S.i=i;S.v=v;S.sz=null;draw()};
function add(){
 if(S.i===SHOP.drop.model&&dropEnded()){toast('This drop has closed');return}
 if(S.sz===null){toast('Pick a size first');return}
 var k=SHOP.sizes.indexOf(S.sz),cap=Math.min(SHOP.stock[S.i][k],10),l=S.cart.filter(function(x){return x.i===S.i&&x.v===S.v&&x.s===S.sz})[0];
 if((l?l.q:0)+1>cap){toast('That is all we have in this size');return}
 if(l)l.q++;else S.cart.push({i:S.i,v:S.v,s:S.sz,q:1});
 save();track('add_to_bag',{item:SH[S.i].n,size:S.sz,value:price(S.i)});toast(SH[S.i].n+' added to your bag');S.view='bag';open();render()}
/* ---- bag drawer ---- */
var cart=$('#cart'),ov=$('#ov'),body=$('#cb2'),lastF=null;
function open(){lastF=document.activeElement;cart.classList.add('open');ov.classList.add('open');document.body.style.overflow='hidden';render();setTimeout(function(){cart.querySelector('button').focus()},50)}
function close(){cart.classList.remove('open');ov.classList.remove('open');document.body.style.overflow='';if(lastF&&lastF.focus)lastF.focus()}
$('#cb').addEventListener('click',function(){S.view=S.done&&!S.cart.length?'done':'bag';open()});
ov.addEventListener('click',close);
addEventListener('keydown',function(e){if(!cart.classList.contains('open'))return;if(e.key==='Escape')close();
 if(e.key==='Tab'){var f=[].slice.call(cart.querySelectorAll('button,input,select,a[href]')).filter(function(x){return !x.disabled&&x.offsetParent});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
function totals(){var sub=S.cart.reduce(function(a,l){return a+price(l.i)*l.q},0),disc=S.promo?sub*SHOP.promos[S.promo]:0,af=sub-disc,sh=af===0?0:(af>=SHOP.freeShip?0:SHOP.ship);return{sub:sub,disc:disc,ship:sh,total:af+sh,af:af}}
function tbl(t){return '<div class="row"><span>Subtotal</span><span>'+money(t.sub)+'</span></div>'+(t.disc?'<div class="row"><span>Promo '+esc(S.promo)+'</span><span>−'+money(t.disc)+'</span></div>':'')+'<div class="row"><span>Shipping</span><span>'+(t.ship?money(t.ship):'Free')+'</span></div><div class="row t"><span>Total</span><span>'+money(t.total)+'</span></div>'}
function steps(n){return '<div class="steps"><i class="on"></i><i class="'+(n>1?'on':'')+'"></i><i class="'+(n>2?'on':'')+'"></i></div>'}
function render(){
 var t=totals(),h='';$('#ct').textContent=S.view==='bag'?'Bag ('+count()+')':S.view==='ship'?'Delivery':S.view==='review'?'Review':'Done';
 if(S.view==='bag'){
  if(!S.cart.length){h='<p style="padding:30px 0">Your bag is empty. Pick a pair you will not want to take off.</p><button class="go" data-act="close">Keep browsing</button>'}
  else{h=S.cart.map(function(l,k){var d=SH[l.i],v=d.v[l.v];return '<div class="li"><i class="dot" style="--a:'+v[1]+';--b:'+v[2]+'"></i><div><b>'+esc(d.n)+'</b><small>'+esc(v[0])+' · US '+l.s+'</small><div class="qt"><button data-act="dec" data-k="'+k+'" aria-label="Fewer">−</button><span>'+l.q+'</span><button data-act="inc" data-k="'+k+'" aria-label="More">+</button><button class="lk" data-act="rm" data-k="'+k+'">Remove</button></div></div><span>'+money(price(l.i)*l.q)+'</span></div>'}).join('')+
  '<div class="fs"><i style="width:'+Math.min(100,t.af/SHOP.freeShip*100)+'%"></i></div><small>'+(t.af>=SHOP.freeShip?'You unlocked free shipping.':money(SHOP.freeShip-t.af)+' away from free shipping')+'</small>'+
  '<div class="pr"><input id="pcode" placeholder="Promo code" aria-label="Promo code" autocomplete="off" maxlength="20"><button class="sm" data-act="promo">Apply</button></div>'+tbl(t)+'<button class="go" data-act="toship">Checkout</button>'}
 }else if(S.view==='ship'){
  var f=S.ship,er=S.err,F=function(id,lb,ty,ac,w,req){return '<div class="'+(w?'w':'')+'"><label for="f_'+id+'">'+lb+'</label><input id="f_'+id+'" name="'+id+'" type="'+(ty||'text')+'" autocomplete="'+ac+'" value="'+esc(f[id]||'')+'" maxlength="80"'+(req===false?'':' required')+(er[id]?' aria-invalid="true"':'')+'>'+(er[id]?'<span class="er">'+er[id]+'</span>':'')+'</div>'};
  h=steps(1)+'<form class="fm" id="shipf" novalidate>'+F('name','Full name','text','name',1)+F('email','Email','email','email',1)+F('phone','Phone (optional)','tel','tel',0,false)+F('addr','Address','text','address-line1',1)+F('city','City','text','address-level2')+F('state','State / region','text','address-level1')+F('zip','Postal code','text','postal-code')+
  '<div><label for="f_ctry">Country</label><select id="f_ctry" name="ctry" autocomplete="country-name">'+['India','United States','United Kingdom','Canada','Australia','Germany','UAE'].map(function(c){return '<option'+((f.ctry||'India')===c?' selected':'')+'>'+c+'</option>'}).join('')+'</select></div>'+
  '<input class="hp2" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><div class="w"><button class="go" type="submit">Continue to review</button><button type="button" class="sm" data-act="tobag" style="margin-top:10px">← Back to bag</button></div></form>'
 }else if(S.view==='review'){
  var f2=S.ship;h=steps(2)+S.cart.map(function(l){var d=SH[l.i];return '<div class="row"><span>'+l.q+' × '+esc(d.n)+' · '+esc(d.v[l.v][0])+' · US '+l.s+'</span><span>'+money(price(l.i)*l.q)+'</span></div>'}).join('')+'<p style="margin:14px 0"><b>Ship to</b><br>'+esc(f2.name)+'<br>'+esc(f2.addr)+', '+esc(f2.city)+', '+esc(f2.state)+' '+esc(f2.zip)+'<br>'+esc(f2.ctry)+'<br>'+esc(f2.email)+'</p>'+tbl(t)+
  (SHOP.pay.url?'<p><small>You will be sent to our secure payment partner to pay. We never see or store your card details.</small></p>':'<div class="demo"><b>Demo checkout.</b> No payment is taken. Connect Stripe, Shopify or Razorpay to go live.</div>')+
  '<label style="display:flex;gap:10px;align-items:flex-start;font-size:16px;margin-top:10px"><input type="checkbox" id="agree" style="margin-top:5px"> I agree to the terms, privacy policy and 60-day return policy.</label><button class="go" data-act="pay" id="paybtn" disabled>'+(SHOP.pay.url?'Pay '+money(t.total)+' securely':'Place demo order — '+money(t.total))+'</button><button class="sm" data-act="toship" style="margin-top:10px">← Edit delivery</button>'
 }else{
  var o=S.done;h=steps(3)+'<p class="ok" style="margin:18px 0 8px">Order confirmed.</p><p>Order <b>'+esc(o.id)+'</b> · arriving '+esc(dl(3,6))+'</p><p><small>'+(SHOP.pay.url?'':'Demo order, no payment was taken. ')+'A receipt would be sent to '+esc(o.email)+'.</small></p>'+o.lines.map(function(l){var d=SH[l.i];return '<div class="row"><span>'+l.q+' × '+esc(d.n)+' · US '+l.s+'</span><span>'+money(price(l.i)*l.q)+'</span></div>'}).join('')+tbl(o.t)+'<button class="go" data-act="close">Keep shopping</button>'}
 body.innerHTML=h;var a=$('#agree');if(a)a.addEventListener('change',function(){$('#paybtn').disabled=!a.checked})}
function validate(fd){var e={},n=function(k){return (fd.get(k)||'').toString().trim()};
 if(n('website'))return null;
 if(n('name').length<2)e.name='Enter your full name.';
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(n('email')))e.email='Enter a valid email.';
 if(n('phone')&&!/^[+\d][\d\s()-]{6,17}$/.test(n('phone')))e.phone='Enter a valid phone.';
 if(n('addr').length<5)e.addr='Enter your street address.';
 if(n('city').length<2)e.city='Required.';if(n('state').length<2)e.state='Required.';
 if(!/^[A-Za-z0-9][A-Za-z0-9 -]{2,9}$/.test(n('zip')))e.zip='Invalid code.';
 return{e:e,v:{name:n('name'),email:n('email'),phone:n('phone'),addr:n('addr'),city:n('city'),state:n('state'),zip:n('zip'),ctry:n('ctry')}}}
cart.addEventListener('submit',function(e){e.preventDefault();var r=validate(new FormData(e.target));if(!r)return;S.ship=r.v;S.err=r.e;
 if(Object.keys(r.e).length){render();var x=cart.querySelector('[aria-invalid=true]');if(x)x.focus()}else{S.view='review';render()}});
cart.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b)return;var a=b.dataset.act,k=+b.dataset.k,l=S.cart[k];
 if(a==='close')close();
 else if(a==='inc'&&l){if(l.q<Math.min(SHOP.stock[l.i][SHOP.sizes.indexOf(l.s)],10))l.q++;else toast('That is all we have in this size');save();render()}
 else if(a==='dec'&&l){l.q--;if(l.q<1)S.cart.splice(k,1);save();render()}
 else if(a==='rm'&&l){S.cart.splice(k,1);save();render()}
 else if(a==='promo'){var c=($('#pcode').value||'').trim().toUpperCase();if(SHOP.promos[c]!==undefined){S.promo=c;toast('Promo applied')}else toast('That code is not valid');render()}
 else if(a==='toship'){if(S.view==='bag')track('begin_checkout',{value:totals().total});S.view='ship';S.err={};render()}
 else if(a==='tobag'){S.view='bag';render()}
 else if(a==='pay')pay()});
function pay(){
 if(S.busy||!S.cart.length)return;S.busy=true;var btn=$('#paybtn');btn.disabled=true;btn.textContent='Processing…';
 var r=new Uint32Array(2);crypto.getRandomValues(r);var id='HST-'+r[0].toString(36).toUpperCase().slice(0,6),t=totals();
 if(SHOP.pay.url){var u=SHOP.pay.url+(SHOP.pay.url.indexOf('?')>-1?'&':'?')+'client_reference_id='+encodeURIComponent(id)+'&prefilled_email='+encodeURIComponent(S.ship.email);window.open(u,'_blank','noopener');S.busy=false;btn.disabled=false;btn.textContent='Pay '+money(t.total)+' securely';return}
 setTimeout(function(){S.cart.forEach(function(l){var k=SHOP.sizes.indexOf(l.s);SHOP.stock[l.i][k]=Math.max(0,SHOP.stock[l.i][k]-l.q);if(l.i===SHOP.drop.model)SHOP.drop.left=Math.max(0,SHOP.drop.left-l.q)});track('purchase',{id:id,value:t.total});
  S.done={id:id,lines:S.cart.slice(),t:t,email:S.ship.email};S.cart=[];S.promo=null;save();S.view='done';S.busy=false;render();draw();confetti()},1500)}
function confetti(){var c=['#2338E8','#FFB3C7','#E8441F','#E4EE7A','#F2EFE8'];for(var i=0;i<46;i++){var d=document.createElement('i');d.className='cf';d.style.left=Math.random()*100+'vw';d.style.background=c[i%5];d.style.animationDelay=Math.random()*.6+'s';d.style.animationDuration=(2+Math.random()*1.6)+'s';document.body.appendChild(d);setTimeout(function(x){x.remove()},4200,d)}}
/* ---- marketing features ---- */
/* Analytics: pushes events to window.dataLayer (Google Tag Manager / GA4). Add your tag to read them. */
function track(n,d){try{(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:n},d||{}))}catch(e){}}
/* 1. Limited drop: countdown + live stock. Edit SHOP.drop with your REAL end date and stock. */
var DR=SHOP.drop;
function dropEnded(){return new Date(DR.endsAt)-Date.now()<=0||DR.left<=0}
function dropTick(){var ms=new Date(DR.endsAt)-Date.now(),p=[0,0,0,0];
 if(ms>0){var q=Math.floor(ms/1000);p=[Math.floor(q/86400),Math.floor(q%86400/3600),Math.floor(q%3600/60),q%60]}
 var lb=['days','hrs','min','sec'];$('#cd').innerHTML=p.map(function(v,k){return '<div><b class="d">'+String(v).padStart(2,'0')+'</b><small>'+lb[k]+'</small></div>'}).join('');
 $('#dn').textContent=SH[DR.model].n+' · limited drop';$('#dbf').style.width=((DR.total-DR.left)/DR.total*100)+'%';
 $('#dl').textContent=DR.left<=0?'Sold out':dropEnded()?'Drop closed':DR.left+' of '+DR.total+' pairs left'+(DR.left<=50?' · almost gone':'');
 var g=$('#dg');g.disabled=dropEnded();g.textContent='Get '+SH[DR.model].n}
setInterval(dropTick,1000);dropTick();
$('#dg').addEventListener('click',function(){S.i=DR.model;S.v=0;S.sz=null;draw();$('#bv').scrollIntoView({behavior:'smooth',block:'center'})});
/* 2. Sticky buy bar */
function sbUpdate(){var d=SH[S.i],v=d.v[S.v],st=SHOP.stock[S.i],b=$('#sbd');b.style.setProperty('--a',v[1]);b.style.setProperty('--b',v[2]);
 $('#sbn').textContent=d.n+' · '+v[0];$('#sbp').textContent=d.pr;
 $('#sbs').innerHTML='<option value="">Size</option>'+SHOP.sizes.map(function(z,k){return '<option value="'+z+'"'+(st[k]<=0?' disabled':'')+(S.sz===z?' selected':'')+'>US '+z+(st[k]<=0?' (sold out)':'')+'</option>'}).join('')}
$('#sbs').addEventListener('change',function(){S.sz=this.value?+this.value:null;draw()});
$('#sbb').addEventListener('click',add);
function sbVis(){var r=$('#buy').getBoundingClientRect(),inBuy=r.top<innerHeight*.8&&r.bottom>innerHeight*.2;$('#sb').classList.toggle('on',scrollY>innerHeight*1.4&&!inBuy&&!cart.classList.contains('open'))}
addEventListener('scroll',sbVis,{passive:true});setInterval(sbVis,500);
/* 3. Exit-intent offer. In production send the email to your provider (Mailchimp, Klaviyo) from a server. */
var xm=$('#xm'),xs=false;try{xs=!!sessionStorage.getItem('haste_x')}catch(e){}
function xOpen(){if(xs||cart.classList.contains('open'))return;xs=true;try{sessionStorage.setItem('haste_x','1')}catch(e){}xm.classList.add('open');setTimeout(function(){$('#xe').focus()},300)}
function xClose(){xm.classList.remove('open')}
document.addEventListener('mouseout',function(e){if(!e.relatedTarget&&e.clientY<=0&&scrollY>innerHeight*.5)xOpen()});
setTimeout(function(){if(matchMedia('(hover:none)').matches&&scrollY>innerHeight)xOpen()},45000);
xm.addEventListener('click',function(e){if(e.target===xm||e.target.closest('[data-x]'))xClose()});
addEventListener('keydown',function(e){if(e.key==='Escape')xClose()});
$('#xf').addEventListener('submit',function(e){e.preventDefault();var v=$('#xe').value.trim();
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){$('#xr').textContent='Enter a valid email.';$('#xe').setAttribute('aria-invalid','true');return}
 S.promo=SHOP.offer.code;track('lead',{source:'exit_offer'});
 $('.xb').innerHTML='<p class="xk">You are in</p><h3 class="d">10% off is in your bag.</h3><p>Code <b>'+esc(SHOP.offer.code)+'</b> is applied at checkout.</p>';setTimeout(xClose,2600);toast('10% off applied')});
/* 4. Reviews + photo wall (sample content: replace with real verified reviews) */
var REV=window.HASTE.REV,PH=window.HASTE.PH;
var rf=-1;
function stars(n){return '★★★★★'.slice(0,n)+'☆☆☆☆☆'.slice(0,5-n)}
function rating(i){var l=REV.filter(function(x){return x.m===i});if(!l.length)return '';var a=l.reduce(function(q,x){return q+x.r},0)/l.length;return '<a class="rt" href="#reviews">'+stars(Math.round(a))+' '+a.toFixed(1)+' · '+l.length+' reviews</a>'}
function revDraw(){var tot=REV.length,avg=REV.reduce(function(q,x){return q+x.r},0)/tot;
 $('#ra').textContent=avg.toFixed(1);$('#rs').textContent=stars(Math.round(avg));$('#rn').textContent='Based on '+tot+' reviews';
 $('#rb').innerHTML=[5,4,3,2,1].map(function(n){var c=REV.filter(function(x){return x.r===n}).length;return '<div class="bl"><span>'+n+'★</span><div><i style="--w:'+(c/tot*100)+'%"></i></div><span>'+c+'</span></div>'}).join('');
 $('#rf').innerHTML=['All'].concat(SH.map(function(x){return x.n})).map(function(n,k){return '<button data-f="'+(k-1)+'" aria-pressed="'+((k-1)===rf)+'">'+esc(n)+'</button>'}).join('');
 $('#rg').innerHTML=REV.filter(function(x){return rf<0||x.m===rf}).map(function(x,k){return '<article class="rc" style="animation-delay:'+k*70+'ms"><div class="rs" aria-label="'+x.r+' out of 5 stars">'+stars(x.r)+'</div><p>'+esc(x.t)+'</p><div><b>'+esc(x.n)+'</b> <span class="vf">✓ Verified buyer</span></div><small>'+esc(SH[x.m].n)+' · US '+x.s+' · '+esc(x.d)+'</small></article>'}).join('')}
$('#rf').addEventListener('click',function(e){var b=e.target.closest('button');if(b){rf=+b.dataset.f;revDraw()}});
$('#wl').innerHTML=PH.map(function(p){return '<div class="ph" style="--c:'+p[0]+'"><svg viewBox="0 0 620 300" style="--shoe:'+p[1]+';--acc:'+p[2]+'" aria-hidden="true"><use href="#shoe"/></svg><span>'+esc(p[3])+'</span></div>'}).join('');
revDraw();
draw();badge();
})();
