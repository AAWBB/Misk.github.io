/* الأعمال الافتراضية وإضافتها */
var SUG=DEF.slice(5);DEF=DEF.slice(0,5);
(function(){if(!data.items){ITEMS=DEF}else if(!data.trim5){ITEMS=data.items=data.items.filter(function(i){return !SUG.some(function(s){return s.id==i.id})})}data.trim5=1;save()})();
function dm(){var o=document.getElementById("dm");if(!o){o=document.createElement("div");o.id="dm";document.body.appendChild(o)}
 var has=function(i){return ITEMS.some(function(x){return x.id==i})};
 o.innerHTML='<div class="dmb"><h3>إضافة عمل</h3><small>اقتراحات</small><div class="dms">'+SUG.filter(function(s){return !has(s.id)}).map(function(s){return '<button data-s="'+s.id+'">+ '+esc(s.t)+'</button>'}).join("")+'</div><small>عمل خاص بك</small><input id="dmt" maxlength="50" placeholder="اسم العمل"><select id="dmk"><option value="0">صح أو خطأ</option><option value="1">عداد</option></select><input id="dmn" type="number" inputmode="numeric" min="1" max="100000" placeholder="العدد المطلوب" hidden><button class="dmp" data-m="add">إضافة</button><small>أعمالك</small>'+ITEMS.map(function(i){return '<div class="dmr"><span>'+esc(i.t)+(i.max?' ('+nf(i.max)+')':'')+'</span><button data-r="'+i.id+'" aria-label="حذف">×</button></div>'}).join("")+'<button data-m="x">تم</button></div>';
 if(LANG=="en")xl(o);
 document.getElementById("dmk").onchange=function(){document.getElementById("dmn").hidden=this.value!="1"};
 var put=function(a){ITEMS=data.items=a;save();render();dm()};
 o.onclick=function(e){if(e.target==o)return o.remove();var b=e.target.closest("button");if(!b)return;
  if(b.dataset.s)put(ITEMS.concat(SUG.filter(function(s){return s.id==b.dataset.s})));
  else if(b.dataset.r)put(ITEMS.filter(function(i){return i.id!=b.dataset.r}));
  else if(b.dataset.m=="x")o.remove();
  else{var t=document.getElementById("dmt").value.trim(),c=document.getElementById("dmk").value=="1",n=Math.floor(+document.getElementById("dmn").value);
   if(!t)return document.getElementById("dmt").focus();if(c&&!(n>=1&&n<=100000))return document.getElementById("dmn").focus();
   var it={id:"c"+Date.now(),t:t};if(c)it.max=n;put(ITEMS.concat(it))}}}
document.addEventListener("click",function(e){if(e.target.closest("[data-ed],#me")){e.stopPropagation();e.preventDefault();dm()}},true);

/* دون شعار عند الفتح */
splash=function(){enter()};

/* القبلة: تحويل الشمال المغناطيسي إلى الحقيقي */
function decl(la,lo){var y=(la+90)/5,x=(lo+180)/5,i=Math.min(35,Math.floor(y)),j=Math.min(71,Math.floor(x)),fy=y-i,fx=x-j;
 var w=function(a,b){return a+((b-a+540)%360-180)*fx};var p=w(DECL[i][j],DECL[i][j+1]),q=w(DECL[i+1][j],DECL[i+1][j+1]);return p+((q-p+540)%360-180)*fy}
var qbRaw=qbOn;qbOn=function(e){var h=e.webkitCompassHeading;if(h==null&&(e.absolute||e.type=="deviceorientationabsolute")&&e.alpha!=null)h=360-e.alpha;
 if(h==null||isNaN(h)||!data.pt)return;var s=(screen.orientation&&screen.orientation.angle)||0;qbRaw({webkitCompassHeading:(h+s+decl(data.pt.lat,data.pt.lon)+720)%360})};

/* السبحة والعداد */
[["ياقوت أزرق","#cfeaff","#2f6fb5","#0a2450"],["زمرد","#d2fff0","#13906f","#03382c"],["لؤلؤ وردي","#fff4f0","#e0a79c","#8a524c"],["عين النمر","#ffe9b0","#b77a1d","#3d2102"],["لؤلؤ أبيض","#ffffff","#e4ddd0","#9a9182"],["جمشت","#f1e2ff","#7d52b8","#2a1250"]].forEach(function(v,i){PAL[i]={n:v[0],c:v[1],a:v[2],b:v[3],d:"#071c26",e:"#12414f"}});
function sbX(s){return s<4?s*44-4:s*44+40}
function sbDraw(off){var b=document.querySelectorAll("#sbg g");for(var i=0;i<b.length;i++){var s=i-1-off,k=Math.floor(s),x=sbX(k)+(sbX(k+1)-sbX(k))*(s-k),u=x/360;b[i].setAttribute("transform","translate("+x+" "+(2*u*(1-u)*130+60)+")")}}
strand=function(n){var P=pal(),g="",i;for(i=0;i<11;i++)g+='<g><circle r="21" fill="url(#pb)"/><ellipse cx="-7" cy="-9" rx="6" ry="4" fill="#fff" opacity=".85" transform="rotate(-35 -7 -9)"/></g>';
 setTimeout(function(){sbDraw(0)});
 return '<div class="strand" data-tp="1"><svg viewBox="0 0 360 170" direction="ltr"><defs><radialGradient id="pb" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="'+P.c+'"/><stop offset=".45" stop-color="'+P.a+'"/><stop offset="1" stop-color="'+P.b+'"/></radialGradient></defs><path d="M-20 45Q180 205 380 45" fill="none" stroke="#c9a45c" stroke-width="2"/><g id="sbg">'+g+'</g></svg></div><div class="sn" id="tpn">'+nf(n)+'</div>'};
var sbTap=tpTap;tpTap=function(){sbTap();var t0=performance.now();requestAnimationFrame(function f(t){var k=Math.min(1,(t-t0)/220);sbDraw(1-k*(2-k));if(k<1)requestAnimationFrame(f)})};
tsvg=function(n){var P=pal();return '<svg viewBox="0 0 300 300" class="tsv"><defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1c4"/><stop offset=".5" stop-color="#d4a64a"/><stop offset="1" stop-color="#fbe3a0"/></linearGradient><radialGradient id="gf" cx=".38" cy=".28" r=".85"><stop offset="0" stop-color="'+P.a+'"/><stop offset="1" stop-color="'+P.b+'"/></radialGradient></defs><circle cx="150" cy="150" r="146" fill="none" stroke="url(#gg)" stroke-width="2"/><circle cx="150" cy="150" r="128" fill="url(#gf)"/><circle cx="150" cy="150" r="108" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="9"/><circle id="tpa" cx="150" cy="150" r="108" fill="none" stroke="url(#gg)" stroke-width="9" stroke-linecap="round" transform="rotate(-90 150 150)" stroke-dasharray="'+(tfr(n)*678.6).toFixed(1)+' 678.6"/><ellipse cx="118" cy="82" rx="62" ry="28" fill="#fff" opacity=".14" transform="rotate(-24 118 82)"/><text id="tpn" x="150" y="171" text-anchor="middle" fill="#fff" font-weight="600" font-size="'+(String(n).length>4?44:60)+'">'+nf(n)+'</text></svg>'};

/* تأكيد التصفير */
var resetOk=false;
document.addEventListener("click",function(e){var b=e.target.closest("button");if(!b||resetOk||!(b.dataset.tz||/^\s*(تصفير|Reset)\s*$/.test(b.textContent)))return;
 e.stopPropagation();e.preventDefault();var o=document.createElement("div");o.id="cf";
 o.innerHTML='<div role="alertdialog" aria-modal="true"><b>هل تريد التصفير؟</b><button data-y="1">نعم</button><button data-y="0">لا</button></div>';
 if(LANG=="en")xl(o);document.body.appendChild(o);
 o.onclick=function(ev){var y=ev.target.closest("[data-y]");if(!y&&ev.target!=o)return;o.remove();if(y&&y.dataset.y=="1"){if(b.dataset.tz)armed="ts";resetOk=true;b.click();resetOk=false}}},true);
Object.assign(EN,{"هل تريد التصفير؟":"Reset the count?","نعم":"Yes","لا":"No"});

/* زر إغلاق القائمة */
(function(){var x=document.createElement("button");x.id="mmx";x.textContent="×";x.setAttribute("aria-label","إغلاق");x.onclick=function(e){e.stopPropagation();menuClose()};document.getElementById("mm").appendChild(x)})();
