/* 福袋2027 の商品ページ：写真・福引きの画像・ほかの福袋・一覧のバナー（作り方 docs/fukubukuro-2027/pages/build_sq_photo_1230.py） */
(function(){
  var F='https://matsumoto000natsuki-blip.github.io/puntoe-feed/instagram/', G='https://shop.puntoe.jp/?mode=grp&gid=3240041', C='https://img17.shop-pro.jp/PA01100/835/';
  var P=["skin_18~*ハチミツ|skin_00~*プレーン|skin_11~*ミッドナイト|skin_14~*ローピンク|skin_01~*プレーン|skin_22~*エッグイエロー","pad_13~*オレンジ|pad_00~*プレーン|pad_20~*プラム|pad_10~*クリーム|pad_02~*プレーン|pad_11~*ミッドナイト","hw_00~*プレーン|hw_26~*パープル|hw_13~*オレンジ|hw_01~*プレーン|hw_10~*クリーム|hw_11~*ミッドナイト","sk_00~*プレーン|sk_18~*オレンジ|sk_12~*コニャック|sk_23~*ハチミツ","bk_10~*プレーン|bk_13~*サファリ|bk_01~*プレーン|bk_15~*ミッドナイト|bk_11~*コニャック|bk_23~*カーキブラウン|bk_09~両サイドのカン","pad_13~*オレンジ|pad_20~*プラム|pad_07~*コニャック|pad_10~*クリーム|pad_21~*スミレ","skin_18~*ハチミツ|skin_11~*ミッドナイト|skin_14~*ローピンク|skin_22~*エッグイエロー","pxn_01~*ペールイエロー|pxn_16~*ラベンダー|pxn_18~*瑠璃色|pxn_17~*ラベンダー","frb_03~中央のリボンで調節|frb_04~カラーいろいろ|frb_02~リボンを引っ張ると、カップがぴったりと","lm_17~*辰（たつ）|lm_07~*辰（たつ）|lm_11~*海老朱（えびしゅ）|lm_01~内側","nd_05~カラーいろいろ|nd_03~内側|nd_06~*グリーンティ|nd_07~*ホワイト","cami_11~*ブラッドオレンジ|cami_02~*サックスブルー|cami_13~リバティ柄のパイピング|cami_08~*ブラッドオレンジ","bic_01|bic_03|bic_02c~後ろ","lwm_14~*スモーキーレッド|cami_15~*みかん|lwm_11~デザインは同じ・別のカラー（モカノワール）","lwl_21~*スモーキーレッド|lwl_20~*モカノワール|lwl_22~*ナイトフォグ","tap_06~アメシスト|tap_01~アメシスト|tap_03~デザインは同じ・別のカラー（アップルグリーン）","lm_17~辰（たつ）|lm_07~辰（たつ）|lm_11~海老朱（えびしゅ）|lm_01~内側","S_blouse_3035_w~アイスグリーン|bl_02~アイスグリーン|S_blouse_2975_w~シェルボタン","jf_03~カンクン|jf_11~カンクン|jf_10~パリ","fl_13~フューシャローズ|fl_14~フューシャローズ|fl_39~デザインは同じ・別のカラー（ミルキーピンク）","adj_02~カンで調節|adj_01~フューシャローズ|adj_04~ミルキーピンク","himo_20~デザインは同じ・別のカラー（ミルキーピンク）|himo_02~シルクのひものリボン|himo_03~デザインは同じ・別のカラー（ピンクムスク）|himo_10~デザインは同じ・別のカラー（ミルキーピンク）","S_e_DSC09701~みかん（ストラップを付けたところ）|S_e_IMG_9826~みかん（右）","nr_02~デザインは同じ・別のカラー（グレージュ）|nr_14~デザインは同じ・別のカラー（ピュアレッド）","hm_00~*みかん|hm_08~*くるみ|hm_03~*みかん|hm_07~*みかん","cami_00~デザインは同じ・別のカラー（サックスブルー）|cami_05~デザインは同じ・別のカラー（サックスブルー）|cami_13~パイピング（サックスブルー）","S_frb_mint~ミントグリーン|frb_03~中央のリボンで調節|frb_02~リボンを引っ張ると、カップがぴったりと","mk_00|mk_01|mk_03|mk_04","cami_02~サックスブルー|cami_05~サックスブルー|cami_13~リバティ柄のパイピング|cami_14~サックスブルー","tk_12~デザインは同じ・別のカラー（ミスティブルー）|tk_02~デザインは同じ・別のカラー（ミスティブルー）|tk_03~デザインは同じ・別のカラー（アプリコット）","S_db_sha1~シャンパン|db_06~フロントホック（ミルキーピンク）|db_07~カップの内側（ミルキーピンク）","adj_02~カンで調節（ミスティブルー）|adj_01~デザインは同じ・別のカラー（フューシャローズ）|adj_08~デザインは同じ・別のカラー（ミルキーピンク）","skin_20~チャコール（福袋のブラは、これより薄いグレーです）|skin_01~プレーン|skin_11~ミッドナイト","S_p_frb_champagne_p~シャンパン|frb_03~中央のリボンで調節|frb_02~リボンを引っ張ると、カップがぴったりと","adj_01~フューシャローズ|adj_07~フューシャローズ|adj_02~カンで調節（ミスティブルー）|adj_04~デザインは同じ・別のカラー（ミルキーピンク）","S_pl_pu~プントゥちゃん|pl_06~ホワイト×シャンパン（ホワイトの面）|pl_07~ホワイト×シャンパン（シャンパンの面）|pl_01~ホワイト×シャンパン","mk_01|mk_03|mk_04","W_6380~着用写真|W_m529~着用写真|W_m573~着用写真|W_m131~着用写真","W_m766~着用写真|W_m724~着用写真|W_6380~着用写真|W_m573~着用写真","W_m766~着用写真|W_m131~着用写真","W_m573~着用写真|W_m529~着用写真","W_m573~着用写真|W_6380~着用写真|W_m766~着用写真|W_m529~着用写真","pxn_03~*ミントブルー|pxn_12~*サーモンピンク","frb_27~*|frb_01~*","lm_10~*海老朱（えびしゅ）|nd_02~*グリーンティ","cami_00~*サックスブルー|bic_00","lwm_12~デザインは同じ・別のカラー（モカノワール）|lwl_19~*モカノワール","tap_00~アメシスト|lm_10~海老朱（えびしゅ）","bl_00~アイスグリーン|lm_10~海老朱（えびしゅ）","jf_06~カンクン|jf_07~パリ","S_fl_dd~デイドリームブルー|adj_11~ミスティブルー","S_e_DSC09682_2~みかん（ストラップを付けたところ）|S_e_DSC09653_2~みかん（ストラップを付けたところ）","nr_12~デザインは同じ・別のカラー（ピュアレッド）|hm_01~*みかん|nr_15~はらまきとしても","S_p_outletcami_p~デザインは同じ・別のカラー（シェルピンク）|frb_01~デザインは同じ・別のカラー","cami_00~サックスブルー|tk_06~ライラック（福袋のタンクトップは、写真よりも赤みが少しあります）","S_db_sha2~シャンパン|adj_04~デザインは同じ・別のカラー（ミルキーピンク）","skin_00~プレーン|frb_01~デザインは同じ・別のカラー","pl_00~ホワイト×シャンパン|mk_00"];
  var D={"6RAX2Q54ZWHMFCWFMXKRXFMX":[0,1,2,3,4],"PKBCYDEC5H4FPBTBEHQSNFG6":[0,1],"55PT65AYXBQAOYLCQKQGLJS3":[4],"J6VMUNJO2M6HJYM73TKAVHCY":[2],"VLKG4BTLZRDZBXSIWSSDIEQQ":[5,6],"7IMHMH5L2C7XPBDDIGXMVITI":[7],"4QKNUHR52MATGOLSC5NLWCOI":[8],"NDW6XMYCL3RYKG4AU7CF22DS":[9,10],"NG7OSP3CFPPLV4RCMADN6ZAY":[11,12],"YI5KEPLSOBLDARA74M4NA6VG":[13,14],"72VHEHWJSHUWHEYP4M334XTM":[15,16],"UX5OZ52PEQAZAZ52XFT4LOQR":[17,16],"D6B2ZAODGVS3SBIGM5GNHX4I":[18],"PCTHRUR65OD4A2RFE4ROBRX5":[19,20,21],"5BPJKT5A2SJLFJQQOPOJHKDK":[22],"LVWXNHTOH5GNT3DSE6YMFSWM":[23,24],"EOOF6DF4A2HTS7U5CHE7TI4R":[25,26,27],"CTCHDPNOA2PQ5ERNREXPLMAW":[28,29,27],"5NNK6DL7IPHD36LCZXUQ4UW3":[30,31,27],"5PZDVX6N4AJCQOOI4PHCN7CQ":[32,33,34],"IN2XJN2C2WLBGJ53I6PO4AYS":[35,36]};
  var L={"195262353":"6RAX2Q54ZWHMFCWFMXKRXFMX","195262364":"PKBCYDEC5H4FPBTBEHQSNFG6","195449158":"55PT65AYXBQAOYLCQKQGLJS3","195449180":"J6VMUNJO2M6HJYM73TKAVHCY","195449184":"VLKG4BTLZRDZBXSIWSSDIEQQ","195449192":"7IMHMH5L2C7XPBDDIGXMVITI","195262373":"4QKNUHR52MATGOLSC5NLWCOI","195262380":"NDW6XMYCL3RYKG4AU7CF22DS","195262385":"NG7OSP3CFPPLV4RCMADN6ZAY","195449197":"YI5KEPLSOBLDARA74M4NA6VG","195449201":"72VHEHWJSHUWHEYP4M334XTM","195498036":"UX5OZ52PEQAZAZ52XFT4LOQR","195449241":"D6B2ZAODGVS3SBIGM5GNHX4I","195449265":"PCTHRUR65OD4A2RFE4ROBRX5","195449284":"5BPJKT5A2SJLFJQQOPOJHKDK","195449313":"LVWXNHTOH5GNT3DSE6YMFSWM","195262388":"EOOF6DF4A2HTS7U5CHE7TI4R","195449339":"CTCHDPNOA2PQ5ERNREXPLMAW","195449362":"5NNK6DL7IPHD36LCZXUQ4UW3","195449390":"5PZDVX6N4AJCQOOI4PHCN7CQ","195449430":"IN2XJN2C2WLBGJ53I6PO4AYS"}, E={"6RAX2Q54ZWHMFCWFMXKRXFMX":37,"PKBCYDEC5H4FPBTBEHQSNFG6":38,"55PT65AYXBQAOYLCQKQGLJS3":39,"J6VMUNJO2M6HJYM73TKAVHCY":40,"VLKG4BTLZRDZBXSIWSSDIEQQ":41,"7IMHMH5L2C7XPBDDIGXMVITI":42,"4QKNUHR52MATGOLSC5NLWCOI":43,"NDW6XMYCL3RYKG4AU7CF22DS":44,"NG7OSP3CFPPLV4RCMADN6ZAY":45,"YI5KEPLSOBLDARA74M4NA6VG":46,"72VHEHWJSHUWHEYP4M334XTM":47,"UX5OZ52PEQAZAZ52XFT4LOQR":48,"D6B2ZAODGVS3SBIGM5GNHX4I":49,"PCTHRUR65OD4A2RFE4ROBRX5":50,"5BPJKT5A2SJLFJQQOPOJHKDK":51,"LVWXNHTOH5GNT3DSE6YMFSWM":52,"EOOF6DF4A2HTS7U5CHE7TI4R":53,"CTCHDPNOA2PQ5ERNREXPLMAW":54,"5NNK6DL7IPHD36LCZXUQ4UW3":55,"5PZDVX6N4AJCQOOI4PHCN7CQ":56,"IN2XJN2C2WLBGJ53I6PO4AYS":57}, X={"6RAX2Q54ZWHMFCWFMXKRXFMX":["今回ニュアラはすべてのサイズご用意しました♡","使いやすそうなセット✨","パッドなしは、生地が2重になっている柔らかいカップになっています。","パッドありは、取り外し可能なパッドが入っているわけではなくて、柔らかなパッド素材を縫い込んでいます。","植物染めアンダーウェアブランド、ニュアラのブラジャーです。","軽い付け心地と、シルクニットの柔らかさが心地よいです。","天然染色ならではの、心落ち着くカラーをお試しください🌱"],"PKBCYDEC5H4FPBTBEHQSNFG6":["天然染色のニュアラは、下着のラインから柄物の布へと移行します。","パッドなしは、シルクジャージーが2重になっている柔らかいソフトブラで、様々な使い方ができます。","パッドありは、取り外し可能なパッドが入っているわけではなくて、柔らかなパッド素材を縫い込んでいます。","シルクスキンブラの使い方はこちら →","植物染めアンダーウェアブランド、ニュアラのブラジャーです。","軽い付け心地と、シルクニットの柔らかさが心地よいです。","天然染色ならではの、心落ち着くカラーをお試しください🌱"],"7IMHMH5L2C7XPBDDIGXMVITI":["ニュアラのデザインのブラジャーを、通常の染色で仕上げた、のこりわずかなブラジャーです。","パッドなしは、生地が2重になっている柔らかいカップになっています。","パッドありは、取り外し可能なパッドが入っているわけではなくて、柔らかなパッド素材を縫い込んでいます。","ニュアラとPuntoeのコラボレーションブラジャー"]}, TK={"195262353":"16,500円","195262364":"22,000円","195449158":"11,000円","195449180":"11,000円","195449184":"11,000円","195449192":"11,000円","195262373":"13,200円","195262380":"18,920円","195262385":"26,400円","195449197":"12,650円","195449201":"26,400円","195498036":"40,700円","195449241":"11,000円","195449265":"9,900円","195449284":"11,000円","195449313":"18,480円","195262388":"35,200円","195449339":"40,150円","195449362":"24,750円","195449390":"29,150円","195449430":"15,180円"};
  function fig(s,alt){ var a=s.split('~'), f=mk('figure','fk-on'); f.appendChild(im(F+'fk27_pages_1230/'+a[0]+'.jpg',alt)); if(a[1]) f.appendChild(mk('figcaption','',a[1].replace(/^\*(.+)/,'カラーの一例：$1').replace(/^\*$/,'カラーの一例'))); return f; }
  var IRO='カラーはおまかせですが、上下同じ系統のカラーでご用意します。';
  function mk(t,c,x){ var e=document.createElement(t); if(c) e.className=c; if(x) e.textContent=x; return e; }
  function im(s,a){ var i=mk('img'); i.src=s; i.alt=a||''; i.loading='lazy'; return i; }
  function link(u,c){ var a=mk('a',c); a.href=u; a.setAttribute('data-pt-fixed','1'); return a; }
  /* 本人 2026-12-31 選ぶ質問「「数量限定」に替えて全部入れる」：Square の商品写真（丸の中が 限定 N セット）を、数量限定の版で見せる。Square データで写真を入れ替えたら写真の番号が変わるので、そのあとは何もしない */
  var SW={"NRPR56CVDCEXYA5R3DNGHZNT":"195449184.jpg?cmsp_timestamp=20261231163422","TCTDQYESYVQLRVM5VPMO5RGZ":"195262373.jpg?cmsp_timestamp=20261231163519","GSB7ENESINHOBNKDCSYIN3S3":"195262380.jpg?cmsp_timestamp=20261231163600"};
  function sw(){ try{ [].forEach.call(document.querySelectorAll('img'),function(i){ var m=(i.getAttribute('src')||'').match(/(NRPR56CVDCEXYA5R3DNGHZNT|TCTDQYESYVQLRVM5VPMO5RGZ|GSB7ENESINHOBNKDCSYIN3S3)/); if(m){ i.removeAttribute('srcset'); i.src=C+'product/'+SW[m[1]]; } }); }catch(e){} }
  /* カートのまわり＝藤のページの文をそのまま（build_fuji.py の BUY_NOTE・bank_box）。本人 12/30 21:25「過去のカート周りをそのままいれて」 */
  var B={"6RAX2Q54ZWHMFCWFMXKRXFMX":195262353,"PKBCYDEC5H4FPBTBEHQSNFG6":195262364,"55PT65AYXBQAOYLCQKQGLJS3":195449158,"J6VMUNJO2M6HJYM73TKAVHCY":195449180,"VLKG4BTLZRDZBXSIWSSDIEQQ":195449184,"7IMHMH5L2C7XPBDDIGXMVITI":195449192,"4QKNUHR52MATGOLSC5NLWCOI":195262373,"NDW6XMYCL3RYKG4AU7CF22DS":195262380,"NG7OSP3CFPPLV4RCMADN6ZAY":195262385,"YI5KEPLSOBLDARA74M4NA6VG":195449197,"72VHEHWJSHUWHEYP4M334XTM":195449201,"UX5OZ52PEQAZAZ52XFT4LOQR":195498036,"D6B2ZAODGVS3SBIGM5GNHX4I":195449241,"5BPJKT5A2SJLFJQQOPOJHKDK":195449284,"LVWXNHTOH5GNT3DSE6YMFSWM":195449313};
  var N='お支払いはクレジットカード・Apple Pay・Google Payです。お会計は Square（スクエア）のページに移りますが、Puntoeが用意した正規のページです。通常のポイントの付加と利用ができませんのでご了承ください。';
  var SHIP='全品送料無料', LINE=0, FEE=0;   /* 12/30 21:5x から Square は全部送料無料（385円に戻すときは LINE=16500, FEE=385 と下の文） */
  function yen(t){ return parseInt(String(t).replace(/[^0-9]/g,''),10)||0; }
  function txt(e,t){ if(e&&e.textContent!==t) e.textContent=t; }
  function note(id){
    var w=document.querySelector('.add-to-cart__wrapper'); if(!w||document.querySelector('.fk-n')) return;
    var n=mk('div','fk-n'), pid=B[id]; n.appendChild(mk('p','',N));
    if(pid){ var k=mk('div','fk-k'); k.appendChild(mk('p','fk-h','クレジットカードでうまく進めないときは')); k.appendChild(mk('p','','お支払い画面でクレジットカード会社の認証が進まない場合は、銀行振込・代引きでもご注文いただけます。'));
      var a=link('https://shop.puntoe.jp/?pid='+pid,'fk-a'); a.textContent='銀行振込・代引きで注文する'; k.appendChild(a); n.appendChild(k); }
    w.after(n);
  }
  /* 送料を最初から出す（本人 12/30 21:26「決済後に送料が足された。これは絶対になし。最初から送料表示して」）。Square は住所を入れるまで ¥0 と出すため */
  function ship(){
    var p=document.querySelector('.product__price'), o; if(!p) return; var v=yen(p.textContent); if(!v) return;
    o=document.querySelector('.fk-s'); if(!o){ o=mk('p','fk-s'); p.after(o); } txt(o, SHIP);
  }
  function leaf(t){ return [].filter.call(document.querySelectorAll('.grid-controls span,.grid-controls div,.grid-controls p'),function(e){ return !e.children.length&&(e.getAttribute('data-fk')||e.textContent.trim())===t; })[0]; }
  function price(l){ for(var r=l,i=0;r&&i<5;i++){ r=r.parentElement; var q=r&&[].filter.call(r.querySelectorAll('*'),function(e){ return !e.children.length&&!e.classList.contains('fk-p')&&/^[￥¥][\d,]+$/.test(e.textContent.trim()); }); if(q&&q.length) return q[q.length-1]; } }
  function over(e,t){ var o=e.nextElementSibling; if(!o||!o.classList.contains('fk-p')){ o=mk(e.tagName.toLowerCase(),e.className+' fk-p'); e.after(o); e.style.display='none'; } txt(o,t); }
  function cart(){
    if(location.pathname.indexOf('/s/cart')!==0) return;
    var a=leaf('小計'), s=leaf('推定配送料'), t=leaf('注文の推定合計額'); if(!a||!s||!t) return;
    var pa=price(a), ps=price(s), pt=price(t); if(!pa||!ps||!pt||yen(ps.textContent)) return;
    var f=yen(pa.textContent)>=LINE?0:FEE; over(ps, f?'￥'+f:'無料'); over(pt,'￥'+(yen(pt.textContent)+f).toLocaleString('ja-JP'));
    s.setAttribute('data-fk','推定配送料'); txt(s,'送料（ポスト投函）'); t.setAttribute('data-fk','注文の推定合計額'); txt(t,'注文の合計額');
    var m=leaf('追加の税金および手数料は、お会計時に計算されます'); if(m){ m.setAttribute('data-fk','追加の税金および手数料は、お会計時に計算されます'); txt(m,'送料無料でお届けします。'); }
  }
  function put(){
    sw(); cart(); var me=location.pathname.split('/').pop(); if(D[me]){ note(me); ship(); }
    var id=location.pathname.split('/').pop(), d=D[id], w=document.querySelector('.w-product-description'); if(!d||!w||w.querySelector('.fk-on')) return;
    var cards=[].filter.call(w.querySelectorAll('div'),function(x){ return x.firstElementChild&&x.firstElementChild.tagName==='H4'&&x.querySelector('a[href*="?pid="]'); });
    if(cards.length!==d.length) return;
    cards.forEach(function(c,n){
      var h=c.firstElementChild, q=P[d[n]].split('|').map(function(s){ var a=s.split('~'), f=mk('figure','fk-on'); f.appendChild(im(F+'fk27_pages_1230/'+a[0]+'.jpg',h.textContent));
        if(a[1]) f.appendChild(mk('figcaption','',a[1].replace(/^\*(.+)/,'カラーの一例：$1').replace(/^\*$/,'カラーの一例'))); return f; });
      var ps=[].filter.call(c.children,function(e){ return e.tagName==='P'&&!e.querySelector('em')&&!e.querySelector('a'); }), at=h;
      at.after(q.shift()); ps.forEach(function(p){ at=p; if(q.length){ at=q.shift(); p.after(at); } });
      q.forEach(function(f){ at.after(f); at=f; });
    });
    /* はじめの文（商品の状態の下）：写真 → 2文 → 写真 */
    var st=[].filter.call(w.querySelectorAll('h4'),function(q){ return q.textContent.trim()==='商品の状態'; })[0], ul=st&&st.nextElementSibling;
    /* 本人 2026-12-31 12:54「ニュアラのセットは、在庫過多ではなくて販売終了予定に変えて」・13:38「スキンビキニ、Puntoeのブラ、これも終了予定」 */
    if(ul&&/^(6RAX2Q54ZWHMFCWFMXKRXFMX|J6VMUNJO2M6HJYM73TKAVHCY|VLKG4BTLZRDZBXSIWSSDIEQQ|55PT65AYXBQAOYLCQKQGLJS3|7IMHMH5L2C7XPBDDIGXMVITI)$/.test(id)) [].forEach.call(ul.querySelectorAll('li'),function(q){ if(!q.children.length) q.textContent=q.textContent.replace(/在庫(過多|僅少)/,'販売終了予定'); });
    /* 本人 2026-12-31 16:1x 選ぶ質問「「数量限定」に替えて全部入れる」：ニュアラのブラ1枚・フロントリボン・ライトマーメイド＋ヌーディは「限定 N セット」を「数量限定」に */
    if(/^(VLKG4BTLZRDZBXSIWSSDIEQQ|4QKNUHR52MATGOLSC5NLWCOI|NDW6XMYCL3RYKG4AU7CF22DS)$/.test(id)) [].forEach.call(w.querySelectorAll('strong'),function(q){ if(/^限定\s*\d+\s*セット$/.test(q.textContent.trim())) q.textContent='数量限定'; });
    if(ul&&E[id]!=null){ var ls=[], q0=ul.nextElementSibling, use=null; while(q0&&q0.tagName==='P'){ ls.push(q0); q0=q0.nextElementSibling; }
      if(X[id]&&ls.length){ use=ls.filter(function(q){ return q.querySelector('a[href*="gid=3241502"]'); })[0]; var nl=X[id].map(function(s){ return use&&/使い方はこちら/.test(s)?use:mk('p','',s); }); ls.forEach(function(q){ if(q!==use) q.remove(); }); ls=nl; }
      var fs=P[E[id]].split('|').filter(Boolean).map(function(s){ return fig(s,'福袋の写真'); }), k0=Math.max(1,Math.ceil(ls.length/Math.max(1,fs.length))), pt=ul, put1=function(x){ pt.after(x); pt=x; };
      ls.forEach(function(q,i){ if(i%k0===0&&fs.length) put1(fs.shift()); put1(q); }); fs.forEach(put1); }
    var h3=[].slice.call(w.querySelectorAll('h3')), find=function(t){ return h3.filter(function(h){ return h.textContent.trim()===t; })[0]; }, h, e, n;
    if(id==='6RAX2Q54ZWHMFCWFMXKRXFMX'){
      if((h=find('福袋に入っているもの'))) h.after(mk('p','fk-iro',IRO));
      [].forEach.call(w.querySelectorAll('li li'),function(q){ var v=q.textContent.trim(); if(v==='サイズと、ブラのパッドなし・パッドあり') q.textContent='サイズ・ブラのパッドなし／パッドあり・ショーツの種類'; else if(/^カラーと、ショーツの種類/.test(v)) q.textContent='カラー'; else if(/のどれか。ブラと同じサイズ$/.test(v)) q.textContent='ブラと同じサイズ。M・Lサイズは、シルクハイウエストショーツ・シルクスキンビキニから選べます。Sサイズは、シルクスキンショーツです。'; });
      if((e=w.querySelector('h4'))&&/お選びいただけません/.test(e.textContent)) e.after(mk('p','fk-iro',IRO));
    }
    [].forEach.call(w.querySelectorAll('p'),function(q){ if(/^送料（税込）/.test(q.textContent.trim())&&!q.querySelector('.fk-f')){ q.textContent='全品送料無料でお届けします。'; } });
    if((h=find('お年玉くじ'))){ for(e=h.nextElementSibling;e&&e.tagName!=='H3';e=n){ n=e.nextElementSibling; e.style.display='none'; }
      h.after(im(C+'etc/fk27_banner_kuji_135.jpg','全員にあたる！はずれナシ！豪華な福引き　1等 10種類の石から選べる 10金オーダーネックレス 3本　2等 天然石つき おまもりシュシュ 7本　3等 期限なし500円クーポン 135本')); }
    if((h=find('ほかの福袋'))&&(e=h.nextElementSibling)&&e.tagName==='UL'){
      var g=mk('div','fk-o'); [].forEach.call(e.children,function(li){ var a=li.querySelector('a'), p=a&&(a.href.match(/pid=(\d+)/)||[])[1]; if(!p) return;
        var b=link(L[p]?'/product/-/'+L[p]:a.href); b.appendChild(im(C+'product/'+p+'.jpg?cmsp_timestamp=20261230',a.textContent)); b.appendChild(mk('span','',a.textContent)); b.appendChild(mk('i','','定価 '+TK[p]+'（税込）')); b.appendChild(mk('b','',(p==='195262364'?'15,000円（税込）':li.textContent.replace(a.textContent,'').trim()))); g.appendChild(b); });
      e.style.display='none'; e.after(g); h.style.display='none'; var ob=im(F+'fk27_obi/obi_hoka.jpg?v=2','ほかの福袋'); ob.style.margin='34px 0 18px'; h.after(ob);
    }
    var z=[].filter.call(w.querySelectorAll('p > a[href*="gid=3240041"]'),function(a){ return /一覧/.test(a.textContent); })[0];
    if(z){ var b=link(G,'fk-b'); b.appendChild(im(F+'mail_vol173_1231/fk27_list_banner.jpg','福袋2027 福袋の一覧を見る')); z.parentNode.after(b); z.parentNode.style.display='none'; }
  }
  /* Square の「商品一覧」（/s/shop）は、商品を一覧に出していないので空。福袋の一覧（1/5 からはショップのトップ）へ（本人 12/30 21:27「商品一覧押すと何もない。やばい」） */
  var END=Date.now()>=Date.parse('2027-01-05T00:00:00+09:00'), TOP=END?'https://shop.puntoe.jp/':G;
  if(/^\/(s\/shop\/?)?$/.test(location.pathname)){ location.replace(TOP); return; }
  function nav(){ [].forEach.call(document.querySelectorAll('a[href*="/s/shop"]'),function(a){ a.setAttribute('href',TOP); a.setAttribute('data-pt-fixed','1'); }); }
  document.addEventListener('click',function(e){ var a=e.target&&e.target.closest&&e.target.closest('a'); if(a&&(/\/s\/shop/.test(a.getAttribute('href')||'')||/^(商品一覧|すべての商品)$/.test(a.textContent.trim()))){ e.preventDefault(); e.stopImmediatePropagation(); location.assign(TOP); } },true);
  try{ new MutationObserver(nav).observe(document.documentElement,{childList:true,subtree:true}); }catch(e){}
  nav();
  if(END) return;
  var s=mk('style'); s.textContent='.w-product-description figure{margin:16px 0}.w-product-description img{display:block;width:100%;height:auto}.w-product-description figcaption{font-size:12px;color:#8a7d70;margin-top:5px;text-align:center}'
    +'.w-product-description .fk-iro{margin:8px 0 14px!important;padding:12px 14px;border:1px solid #a98a5b;border-radius:6px;background:#fff;color:#7a1420;font-size:15px!important;line-height:1.7!important;text-align:center}'
    +'.fk-o{display:grid;gap:26px;margin:14px 0 30px}.fk-o a{display:block;text-decoration:none!important;text-align:center}.fk-o span{display:block;margin-top:10px;color:#3a3330;font-size:14px;line-height:1.7}.fk-o i{display:block;font-style:normal;font-size:13px;color:#8a7d70}.fk-o b{display:block;color:#7a1420;font-size:16px}.fk-b{display:block;margin:10px 0 28px}'
    +'.fk-s{margin:6px 0 0!important;color:#7a1420;font-size:18px;letter-spacing:.08em;line-height:1.7}.fk-n{margin:14px 0 20px;text-align:left}.fk-n p{margin:0 0 8px;font-size:12px;line-height:1.8;color:#8a7d70}.fk-n .fk-m{font-size:14px;color:#3a3330}'
    +'.fk-k{margin:14px 0 0;padding:14px 16px;border:1px solid #d9cfc4;border-radius:8px;background:#faf7f3}.fk-k .fk-h{font-size:14px;color:#3a3330}.fk-a{display:block;padding:11px 10px;border:1px solid #7a1420;border-radius:6px;color:#7a1420!important;text-align:center;text-decoration:none!important;font-size:14px;background:#fff}';
  document.head.appendChild(s);
  try{ new MutationObserver(put).observe(document.documentElement,{childList:true,subtree:true}); }catch(e){}
  try{ new MutationObserver(sw).observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['src']}); }catch(e){}
  put();
})();
