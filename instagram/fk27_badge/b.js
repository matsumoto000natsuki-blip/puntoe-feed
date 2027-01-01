/* 福袋2027：在庫に合わせてサムネイルを差し替える（本人 2026-12-31 10:33）。Square の在庫＋カラーミーの在庫（振込・代引き）が 0＝SOLD OUT、1〜2＝残りわずか（1/1 15:30 から。本人 12/31 14:45「さいしょからのこりわずかはださないで。15:30からだして」）。
   1/1 15:00〜1/5 0:00 だけ動く（?fk=preview で先に見られる。&fkb=so／&fkb=few は見本）。数が読めなかったときは、もとの画像のまま。作り方 docs/fukubukuro-2027/pages/make_badge_1231.py */
/* X＝Square の実際の在庫の控え（商品ごとの合計。下の時刻に Square の inventory で数えた）。公開ページの読み取り口は、選択肢が0になったときしか数が変わらない（途中の減りは古いまま）ので、控えのほうが少なければ控えを使う。数え直したら X を入れ替える（減らすだけ） */
/* X 2027-01-01 16:08 */
(function(){
var X={"195262353":14,"195262364":4,"195262373":24,"195262380":17,"195262385":6,"195262388":1,"195449158":5,"195449180":6,"195449184":15,"195449192":3,"195449197":2,"195449201":0,"195449241":0,"195449265":1,"195449284":2,"195449313":1,"195449339":1,"195449362":0,"195449390":0,"195449430":2,"195498036":1};
var M={"195262353":"6RAX2Q54ZWHMFCWFMXKRXFMX","195262364":"PKBCYDEC5H4FPBTBEHQSNFG6","195262373":"4QKNUHR52MATGOLSC5NLWCOI","195262380":"NDW6XMYCL3RYKG4AU7CF22DS","195262385":"NG7OSP3CFPPLV4RCMADN6ZAY","195262388":"EOOF6DF4A2HTS7U5CHE7TI4R","195449158":"55PT65AYXBQAOYLCQKQGLJS3","195449180":"J6VMUNJO2M6HJYM73TKAVHCY","195449184":"VLKG4BTLZRDZBXSIWSSDIEQQ","195449192":"7IMHMH5L2C7XPBDDIGXMVITI","195449197":"YI5KEPLSOBLDARA74M4NA6VG","195449201":"72VHEHWJSHUWHEYP4M334XTM","195449241":"D6B2ZAODGVS3SBIGM5GNHX4I","195449265":"PCTHRUR65OD4A2RFE4ROBRX5","195449284":"5BPJKT5A2SJLFJQQOPOJHKDK","195449313":"LVWXNHTOH5GNT3DSE6YMFSWM","195449339":"CTCHDPNOA2PQ5ERNREXPLMAW","195449362":"5NNK6DL7IPHD36LCZXUQ4UW3","195449390":"5PZDVX6N4AJCQOOI4PHCN7CQ","195449430":"IN2XJN2C2WLBGJ53I6PO4AYS","195498036":"UX5OZ52PEQAZAZ52XFT4LOQR"},q=location.search,n=Date.now(),t=(q.match(/[?&]fkb=(so|few)/)||[])[1];
/* カラーミーの赤字の SOLD OUT（振込・代引きの分が0のとき出る）は、Square に在庫があるので福袋だけ隠す。売り切れは画像で見せる */
function lab(){[].forEach.call(document.querySelectorAll('[class*="__soldout"]'),function(e){var l=e.closest("li"),h=l&&l.querySelector('a[href*="pid="]'),m=h&&h.href.match(/pid=(\d+)/);if(m&&M[m[1]])e.style.setProperty("display","none","important")})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",lab);else lab();
if(!/[?&]fk=preview/.test(q)&&!t&&(n<Date.UTC(2027,0,1,6)||n>=Date.UTC(2027,0,4,15)))return;
var I="https://matsumoto000natsuki-blip.github.io/puntoe-feed/instagram/fk27_badge/",S="https://cdn5.editmysite.com/app/store/api/v28/editor/users/156255579/sites/145503950632757482/store-locations/EB9DGAZ11ZWWE/products/",done={};
function imgs(){return [].filter.call(document.images,function(i){var s=i.getAttribute("data-src")||i.getAttribute("src")||"",m=s.match(/\/product\/(\d+)(_th)?\.jpg/);if(!m||!M[m[1]])return false;i._fk=m[1];return true})}
function put(p,k){imgs().forEach(function(i){if(i._fk!==p)return;var u=I+k+"_"+p+".jpg?v=2";i.removeAttribute("srcset");if(i.hasAttribute("data-src"))i.setAttribute("data-src",u);i.src=u})}
function sq(p){return fetch(S+M[p]+"/skus?page=1&per_page=100").then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(!j.data||!j.data.length)throw 0;return j.data.reduce(function(a,s){if(typeof s.inventory!=="number")throw 0;return a+Math.max(0,s.inventory)},0)})}
function cm(p){return fetch("/?pid="+p).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){var m=new TextDecoder("euc-jp").decode(b).match(/var\s+Colorme\s*=\s*(\{[\s\S]*?\});/),o=JSON.parse(m[1]).product,v=o.variants||[];return v.length?v.reduce(function(a,x){if(typeof x.stock_num!=="number")throw 0;return a+Math.max(0,x.stock_num)},0):Math.max(0,o.stock_num||0)})}
function one(p){if(t){put(p,t);return}
sq(p).then(function(a){if(typeof X[p]==="number")a=Math.min(a,X[p]);return a>2?a:cm(p).then(function(b){return a+b})}).then(function(z){if(z<=2){var k=z?"few":"so";if(k==="few"&&n<Date.UTC(2027,0,1,6,30))return;put(p,k);setTimeout(function(){put(p,k)},1500)}}).catch(function(){})}
function go(){imgs().forEach(function(i){if(!done[i._fk]){done[i._fk]=1;one(i._fk)}})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
window.addEventListener("load",go);
})();
