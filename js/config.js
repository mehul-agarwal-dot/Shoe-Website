/**
 * HASTE storefront configuration.
 * Edit this file to rebrand the site: no other file needs to change.
 * Everything here is plain data: brand, shoes, shop rules, sample reviews.
 */
window.HASTE = (function () {

/* ---------- Brand name and colours ---------- */
var BRAND={name:'HASTE',bg:'#2338E8',ink:'#0D0F2B',bone:'#F2EFE8',acc:'#FFB3C7',shoe:'#F2EFE8'};

/* ---------- Shoes: name, price, specs and colourways ---------- */
/* ===== EDIT HERE: your shoes (name, price, specs, colorways) ===== */
var SH=[
 {n:'Tide 01',pr:'$148',tg:'The everyday original.',hy:1,sp:[['212 g','Weight'],['8 mm','Drop'],['City','Use']],v:[['Cobalt','#2F45FF','#FFB3C7'],['Bone','#F2EFE8','#2338E8'],['Sunrise','#FFB347','#0D0F2B']]},
 {n:'Ember 02',pr:'$172',tg:'A high-top with a low-key attitude.',hy:1.18,sp:[['248 g','Weight'],['6 mm','Drop'],['Street','Use']],v:[['Ember','#E8441F','#F2EFE8'],['Ink','#2E3170','#FF8A5C'],['Sand','#E7D9BD','#E8441F']]},
 {n:'Moss 03',pr:'$164',tg:'Built for wet pavement and wetter days.',hy:.92,sp:[['236 g','Weight'],['10 mm','Drop'],['Trail','Use']],v:[['Moss','#2E7B5B','#E4EE7A'],['Bark','#7A5238','#F2EFE8'],['Mist','#BFD0CC','#1F5A43']]},
 {n:'Petal 04',pr:'$190',tg:'500 pairs. Then it is gone.',hy:1.05,sp:[['204 g','Weight'],['8 mm','Drop'],['Limited','Use']],v:[['Petal','#F2B5C8','#2338E8'],['Lilac','#B9A3F5','#F2EFE8'],['Cloud','#FFFFFF','#FFB3C7']]}];

/* ---------- Shop: shipping, promos, stock, drop and payments ---------- */
/* ===== EDIT HERE: shop settings =====
 SECURITY: this page never collects card numbers. For real payments set pay.url to a hosted checkout
 (Stripe Payment Link / Shopify / Razorpay). Prices and stock must ALSO be verified on your server. */
var SHOP={cur:'$',freeShip:150,ship:9,promos:{HASTE10:.1},sizes:[6,7,8,9,10,11,12],
 stock:[[4,6,8,5,3,2,0],[3,5,6,4,2,1,0],[5,7,6,6,4,3,2],[1,2,2,1,1,0,0]],pay:{url:''},
 drop:{model:3,endsAt:'2026-12-31T23:59:00',total:500,left:37},offer:{code:'HASTE10'}};

/* ---------- Sample reviews and photo wall (replace with real, verified ones) ---------- */
var REV=[{m:0,n:'Aarav S.',r:5,t:'Wore them for a 12 hour travel day. My feet still felt fresh at the end.',s:9,d:'2 weeks ago'},
{m:1,n:'Meera K.',r:5,t:'The high-top fit is spot on. The heel stays locked without lacing tight.',s:7,d:'1 month ago'},
{m:2,n:'Rohan P.',r:4,t:'Great grip on wet roads. Runs half a size small, so go up if you are in between.',s:10,d:'3 weeks ago'},
{m:3,n:'Ishita D.',r:5,t:'Got a pair before they sold out. The colour is even better in person.',s:7,d:'5 days ago'},
{m:0,n:'Kabir M.',r:5,t:'The lightest shoes I own. The knit breathes well in summer.',s:10,d:'2 months ago'},
{m:1,n:'Sana R.',r:4,t:'Love the look. The foam is firm at first and softens after a week.',s:8,d:'1 month ago'},
{m:2,n:'Dev A.',r:5,t:'Took them on a muddy trail weekend and a quick wash fixed everything.',s:11,d:'6 weeks ago'},
{m:3,n:'Tara N.',r:5,t:'Packaging, delivery and fit were all perfect.',s:6,d:'1 week ago'}];
var PH=[['#2F45FF','#F2EFE8','#FFB3C7','@aarav.runs'],['#E8441F','#0D0F2B','#F2EFE8','@meera.walks'],['#2E7B5B','#E4EE7A','#FFB3C7','@trail.rohan'],['#F2B5C8','#FFFFFF','#2338E8','@ishita.d'],['#1F2250','#B9A3F5','#F2EFE8','@kabir.m'],['#E7D9BD','#E8441F','#0D0F2B','@sana.r']];

return { BRAND: BRAND, SH: SH, SHOP: SHOP, REV: REV, PH: PH };
})();
