/* qibla */
var KAABA={lat:21.4225,lon:39.8262},qbH=null,qbL=false,qbMsg="",qbRaf=0,qbOk=false;
function qbBear(lat,lon){var f1=pdr(lat),f2=pdr(KAABA.lat),dl=pdr(KAABA.lon-lon);return(prd(Math.atan2(Math.sin(dl)*Math.cos(f2),Math.cos(f1)*Math.sin(f2)-Math.sin(f1)*Math.cos(f2)*Math.cos(dl)))+360)%360}
function qbDist(lat,lon){var f1=pdr(lat),f2=pdr(KAABA.lat),a=Math.pow(Math.sin((f2-f1)/2),2)+Math.cos(f1)*Math.cos(f2)*Math.pow(Math.sin(pdr(KAABA.lon-lon)/2),2);return 12742*Math.asin(Math.sqrt(a))}
function qbOn(e){var h=null;if(e.webkitCompassHeading!=null)h=e.webkitCompassHeading;else if((e.absolute||e.type=="deviceorientationabsolute")&&e.alpha!=null)h=(360-e.alpha)%360;
 if(h==null||isNaN(h))return;if(qbH==null)qbH=h;else{var d=((h-qbH+540)%360)-180;qbH=(qbH+d*.3+360)%360}
 if(!qbRaf)qbRaf=requestAnimationFrame(function(){qbRaf=0;qbUpd()})}
function qbStart(){if(!qbL){qbL=true;window.addEventListener("deviceorientationabsolute",qbOn,true);window.addEventListener("deviceorientation",qbOn,true)}qbMsg="";qbUpd();
 try{if(typeof DeviceOrientationEvent!="undefined"&&DeviceOrientationEvent.requestPermission)DeviceOrientationEvent.requestPermission().catch(function(){})}catch(e){}
 setTimeout(function(){if(qbH==null&&view==13){qbMsg="لا تصل قراءات من البوصلة. تأكد من السماح للمتصفح باستخدام حسّاسات الحركة، وجرّب على هاتف فيه بوصلة.";qbUpd()}},2500)}
function qbUpd(){var P=data.pt,dl=document.getElementById("qdial");if(!P||P.lat==null||!dl)return;var br=qbBear(P.lat,P.lon),m=document.getElementById("qbm");
 dl.setAttribute("transform","rotate("+(qbH==null?0:-qbH).toFixed(1)+" 150 150)");
 if(qbH==null){m.className="qbm";m.textContent=qbMsg||"اضغط «تفعيل البوصلة» ثم أمسك الهاتف أفقيًا ودُره حتى يحاذي المؤشر الذهبي رمز الكعبة.";return}
 var d=((br-qbH+540)%360)-180,ad=Math.abs(d);
 if(ad<=4){m.className="qbm ok";m.textContent="أنت باتجاه القبلة ✓";if(!qbOk){qbOk=true;try{navigator.vibrate&&navigator.vibrate(40)}catch(e){}}}
 else{qbOk=false;m.className="qbm";m.textContent="أدر هاتفك "+nf(Math.round(ad))+"° "+(d>0?"إلى اليمين":"إلى اليسار")}}
function qibla(a){var P=data.pt,h=ph("القبلة");
 if(!P||P.lat==null){h+='<div class="sx"><div class="sxt">القبلة</div><div style="line-height:1.9;margin-bottom:10px">حدّد موقعك أولًا لنحسب اتجاه القبلة بدقة.</div><button class="rs gb2" data-ptg="1">📍 استخدم موقعي</button><button class="rs" data-pts="1" style="margin-top:8px">🔎 اختر المدينة</button></div>';a.innerHTML=h;return}
 var br=qbBear(P.lat,P.lon),ds=qbDist(P.lat,P.lon),i,t="";
 for(i=0;i<72;i++){var an=i*5*Math.PI/180,r1=i%6==0?122:128,x1=150+r1*Math.sin(an),y1=150-r1*Math.cos(an),x2=150+136*Math.sin(an),y2=150-136*Math.cos(an);t+='<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" stroke="'+(i%18==0?"#e8b84a":"rgba(255,255,255,.35)")+'" stroke-width="'+(i%6==0?2.2:1)+'"/>'}
 var cx=function(k,n){return '<text x="'+(150+105*Math.sin(k*Math.PI/2)).toFixed(1)+'" y="'+(155-105*Math.cos(k*Math.PI/2)).toFixed(1)+'" text-anchor="middle" font-size="16" font-weight="700" fill="'+(k==0?"#ff8a6a":"#cdd5e6")+'" font-family="system-ui,Arial">'+n+'</text>'};
 h+='<div class="qbw"><svg viewBox="0 0 300 300" class="qbs"><defs><linearGradient id="qg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".5" stop-color="#e0b050"/><stop offset="1" stop-color="#9a6d1c"/></linearGradient><radialGradient id="qf" cx=".5" cy=".4" r=".75"><stop offset="0" stop-color="#1d3563"/><stop offset="1" stop-color="#070f20"/></radialGradient></defs><circle cx="150" cy="150" r="147" fill="url(#qg)"/><circle cx="150" cy="150" r="141" fill="url(#qf)"/><g id="qdial">'+t+cx(0,"N")+cx(1,"E")+cx(2,"S")+cx(3,"W")+'<g transform="rotate('+br.toFixed(1)+' 150 150)"><line x1="150" y1="150" x2="150" y2="62" stroke="#e8b84a" stroke-width="2" stroke-dasharray="4 4"/><rect x="138" y="36" width="24" height="24" rx="3" fill="#10131c" stroke="#e8b84a" stroke-width="2"/><path d="M138 44h24" stroke="#e8b84a" stroke-width="2.5"/></g></g><path d="M150 14l9 20h-18z" fill="url(#qg)" stroke="#0b1530" stroke-width="1"/><circle cx="150" cy="150" r="6" fill="url(#qg)"/></svg></div>';
 h+='<div class="qbi"><div class="qbn">'+nf(Math.round(br))+'°</div><div class="qbd">اتجاه القبلة من الشمال مع عقارب الساعة<br><span translate="no">'+esc((P.city||"")+(P.co?"، "+P.co:""))+'</span> · '+nf(Math.round(ds))+' كم إلى الكعبة</div><div class="qbm" id="qbm"></div><button class="rs gb2" data-qbs="1">🧭 تفعيل البوصلة</button><div class="pt" style="margin-top:4px">يعتمد الاتجاه المباشر على حسّاس الهاتف، فابتعد عن المعادن والمغناطيس وحرّك الهاتف على شكل ٨ لمعايرته. والرقم أعلاه محسوب بدقة من موقعك.</div></div>';
 a.innerHTML=h;qbUpd();window.scrollTo(0,0)}
Object.assign(EN,{"الشروق":"Sunrise","منتصف الليل":"Midnight","الثلث الأخير":"Last third","منتصف الليل والثلث الأخير":"Midnight & last third","من المغرب إلى الفجر":"Maghrib to Fajr","من المغرب إلى الشروق":"Maghrib to Sunrise","القبلة":"Qibla","🧭 تفعيل البوصلة":"🧭 Enable compass","حدّد موقعك أولًا لنحسب اتجاه القبلة بدقة.":"Set your location first to calculate the Qibla direction.","أنت باتجاه القبلة ✓":"You are facing the Qibla ✓","اضغط «تفعيل البوصلة» ثم أمسك الهاتف أفقيًا ودُره حتى يحاذي المؤشر الذهبي رمز الكعبة.":"Tap “Enable compass”, hold the phone flat and turn until the golden pointer lines up with the Kaaba.","اتجاه القبلة من الشمال مع عقارب الساعة":"Qibla bearing clockwise from North","لا تصل قراءات من البوصلة. تأكد من السماح للمتصفح باستخدام حسّاسات الحركة، وجرّب على هاتف فيه بوصلة.":"No compass readings. Make sure the browser may use motion sensors, and try a phone that has a compass.","يعتمد الاتجاه المباشر على حسّاس الهاتف، فابتعد عن المعادن والمغناطيس وحرّك الهاتف على شكل ٨ لمعايرته. والرقم أعلاه محسوب بدقة من موقعك.":"The live direction depends on the phone's sensor: keep away from metal and magnets and move the phone in a figure 8 to calibrate. The number above is calculated precisely from your location."});
WL.unshift([" كم إلى الكعبة"," km to the Kaaba"],["أدر هاتفك ","Turn your phone "],[" إلى اليمين"," right"],[" إلى اليسار"," left"]);
function cs(t){var f=dk(fri(t)),c=null;(data.cuts||[]).forEach(function(x){if(x<=f)c=x});return c}
function wno(t){var c=cs(t);if(!c)return "سابق";return Math.round((fri(t)-pd(c))/6048e5)+1}
function cyc(k){var c=cs(pd(k));if(c){return{k:"c"+c,l:mInfo(pd(c)).l}}var m=mInfo(fri(pd(k)));return{k:"a"+m.k,l:m.l}}
function cycBanner(){var n=wno(today);if(typeof n!="number"||wo!=0)return "";var f=dk(fri(today));
 if((data.cuts||[]).some(function(x){return x>f}))return "";
 var due=(n==4&&((today.getDay()+2)%7)==6)||n>=5;if(!due)return "";
 return '<div class="gd" style="max-width:none;margin:0 0 12px"><b>اكتمل الشهر (٤ أسابيع)</b><div style="margin:6px 0">اختر ما تريد:</div><button class="rs" data-nm="del" style="margin:6px 0">'+(armed=="nm"?"اضغط مرة أخرى للتأكيد":"حذف سجلات الشهر الماضي وبدء شهر جديد")+'</button><button class="rs" data-nm="keep" style="margin:6px 0">بدء شهر جديد مع الاحتفاظ بالسجل</button></div>'}
function mInfo(t){
 if(data.mode=="h"){try{
  var y="",m="";new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{year:"numeric",month:"numeric"}).formatToParts(t).forEach(function(p){if(p.type=="year")y=p.value;if(p.type=="month")m=p.value});
  return{k:"h"+y+"-"+p2(+m),l:new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura",{month:"long",year:"numeric"}).format(t)}
 }catch(e){}}
 return{k:"g"+t.getFullYear()+"-"+p2(t.getMonth()+1),l:nf(t.toLocaleDateString(LANG,{month:"long",year:"numeric",calendar:"gregory"}))}
}
function get(k,id){return (data.d[k]||{})[id]}
function set(k,id,v){var o=data.d[k]=data.d[k]||{};if(v===""||v==null)delete o[id];else o[id]=v;if(!Object.keys(o).length)delete data.d[k];save()}
function frac(k,it){var v=get(k,it.id);if(it.max)return Math.min((v||0)/it.max,1);return v==="y"?1:0}
function pct(k){var s=0;ITEMS.forEach(function(it){s+=frac(k,it)});return Math.round(s/(ITEMS.length||1)*100)}
function groups(){
 var g={};Object.keys(data.d).sort().reverse().forEach(function(k){var mi=cyc(k);(g[mi.k]=g[mi.k]||{l:mi.l,k:mi.k,days:[]}).days.push(k)});
 return Object.keys(g).sort().reverse().map(function(x){return g[x]});
}
function render(){
 var a=document.getElementById("app"),h="",ws=wstart(),dates=[];
 for(var i=0;i<7;i++)dates.push(dk(addD(ws,i)));
 if(view>=4){(view==13?qibla:view==12?calv:view==11?ptset:view==10?home:view==9?yrv:view==8?rdr:view==7?mlist:view==6?tsb:view==5?adh:manage)(a);[1,2,3,5].forEach(function(n){document.getElementById("t"+n).className=(view==n||(n==5&&view==6))?"on":""});return}
 [1,2,3,5].forEach(function(n){document.getElementById("t"+n).className=view==n?"on":""});
 if(view==1||view==2||view==3)h+=seg3();
 if(view<3){
  var we=addD(ws,6);
  h+='<div class="wn"><button data-w="-1">→ الأسبوع السابق</button><span>الأسبوع '+nf(wno(ws))+'</span><button data-w="1">التالي ←</button></div>';
  if(wo!=0)h+='<div class="mb"><button class="rs" style="margin:0 auto 8px" data-w="0">العودة لهذا الأسبوع</button></div>';
 }
 if(view==1){
  var tk=dk(today);h+=cycBanner();
  h+='<div class="days">'+DAYS.map(function(n,i){return '<button data-d="'+i+'" class="'+(i==day?"on ":"")+(dates[i]==tk?"td":"")+'">'+n+'</button>'}).join("")+'</div>';
  var k=dates[day],p=pct(k);
  h+='<div class="hero"><svg viewBox="0 0 80 80" width="88" height="88"><circle cx="40" cy="40" r="34" fill="none" stroke-width="8"/><circle cx="40" cy="40" r="34" fill="none" stroke-width="8" stroke-linecap="round" style="stroke:var(--acc)" stroke-dasharray="'+(2.136*p).toFixed(1)+' 214" transform="rotate(-90 40 40)"/><text x="40" y="46" text-anchor="middle" font-size="18" font-weight="700" style="fill:#fff">'+nf(p)+'٪</text></svg><div><b>'+DAYS[day]+'</b><span>الأسبوع '+nf(wno(ws))+(p==100?' · ما شاء الله 🌟':'')+'</span></div></div>';
  ITEMS.forEach(function(it){
   var v=get(k,it.id);
   h+='<div class="row"><b>'+esc(it.t)+'</b>';
   if(it.max)h+='<div class="num"><button data-a="dec" data-i="'+it.id+'">−</button><span>'+nf(v||0)+' <small>/ '+nf(it.max)+'</small></span><button data-a="inc" data-i="'+it.id+'">+</button>'+(it.max>=100?'<button data-a="inc10" data-i="'+it.id+'">+'+nf(10)+'</button>':'')+(it.max>=1000?'<button data-a="inc100" data-i="'+it.id+'">+'+nf(100)+'</button>':'')+'</div>';
   else h+='<div class="yn"><button class="y '+(v==="y"?"on":"")+'" data-a="y" data-i="'+it.id+'">✓</button><button class="n '+(v==="n"?"on":"")+'" data-a="n" data-i="'+it.id+'">✗</button></div>';
   h+='</div>';
  });
  h+=(day==6?'<button class="rs" data-fin="1">إنهاء الأسبوع وعرض التقرير</button>':'')+'<button class="rs" data-ed="1">تعديل الأعمال</button>';
 }else if(view==2){
  h+='<div class="sc"><table><thead><tr><th>العمل</th>'+DAYS.map(function(n,i){return '<th>'+n+'</th>'}).join("")+'</tr></thead><tbody>';
  ITEMS.forEach(function(it){
   h+='<tr><td>'+esc(it.t)+'</td>';
   dates.forEach(function(k){
    var v=get(k,it.id),c="";
    if(it.max)c=v?'<span class="v">'+nf(v)+'</span>':'';
    else c=v==="y"?'<span class="v">✓</span>':v==="n"?'<span class="x">✗</span>':'';
    h+='<td>'+c+'</td>';
   });
   h+='</tr>';
  });
  h+='</tbody><tfoot><tr><td>الإنجاز</td>'+dates.map(function(k){return '<td>'+nf(pct(k))+'٪</td>'}).join("")+'</tr></tfoot></table></div>'+rep(dates);
 }else{
  h+='<div class="cal">التقويم: <button data-m="g" class="'+(data.mode=="g"?"on":"")+'">ميلادي</button><button data-m="h" class="'+(data.mode=="h"?"on":"")+'">هجري</button></div>';
  var cur=cyc(dk(today)).k,gs=groups();
  if(!gs.length)h+='<div class="pt">لا توجد بيانات بعد. ابدأ من شاشة «اليوم».</div>';
  gs.forEach(function(g){
   var s=0;g.days.forEach(function(k){s+=pct(k)});var av=Math.round(s/g.days.length);
   h+='<div class="mh" data-o="'+g.k+'"><div class="t"><span>'+g.l+(g.k==cur?'<span class="tag">الحالي</span>':'')+'</span><span>'+nf(av)+'٪</span></div><div class="prog"><i style="width:'+av+'%"></i></div><small>'+nf(g.days.length)+' يومًا مسجلًا</small>';
   if(open==g.k){
    g.days.forEach(function(k){var t=pd(k);h+='<div class="dl"><span>الأسبوع '+nf(wno(fri(t)))+' · '+DAYS[(t.getDay()+2)%7]+'</span><span>'+nf(pct(k))+'٪</span></div>'});
    h+='<button class="rm" data-x="'+g.k+'">'+(armed==g.k?"اضغط مرة أخرى للحذف":"حذف هذا الشهر")+'</button>';
   }
   h+='</div>';
  });
  h+='<div class="pt">يبدأ كل شهر جديد تلقائيًا فارغًا، وتبقى الأشهر السابقة هنا.</div>';
 }
 a.innerHTML=h;
}
[1,2,3,5].forEach(function(n){document.getElementById("t"+n).onclick=function(){view=n;render()}});
var editN=false;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function mk(){if(!data.items)data.items=JSON.parse(JSON.stringify(DEF));ITEMS=data.items}
function wdates(){var ws=wstart(),r=[];for(var i=0;i<7;i++)r.push(dk(addD(ws,i)));return r}
function manage(a){
 var h='<div class="pt">عدّل أسماء الأعمال أو احذفها أو أضف عملًا جديدًا (✓/✗). بياناتك السابقة لا تُحذف.</div>';
 ITEMS.forEach(function(it,i){h+='<div class="row"><input class="mi" data-n="'+i+'"><button data-mx="'+i+'">حذف</button></div>'});
 h+=ntChips();h+='<div class="row"><input class="mi" id="na" placeholder="عمل جديد" maxlength="60"><button id="nb">إضافة</button></div><button class="rs" id="mr">استعادة الأعمال الأصلية</button><button class="rs" id="mb2">رجوع</button>';
 a.innerHTML=h;
 a.querySelectorAll("input[data-n]").forEach(function(x){x.value=ITEMS[x.dataset.n].t;x.onchange=function(){var v=x.value.trim();if(v){mk();data.items[x.dataset.n].t=v;save()}}});
 a.querySelectorAll("button[data-mx]").forEach(function(b){b.onclick=function(){mk();data.items.splice(+b.dataset.mx,1);save();render()}});
 document.getElementById("nb").onclick=function(){var v=document.getElementById("na").value.trim();if(!v)return;mk();data.items.push(newType?{id:"c"+Date.now(),t:v,max:newType}:{id:"c"+Date.now(),t:v});save();render()};
 document.getElementById("mr").onclick=function(){data.items=null;ITEMS=DEF;save();render()};
 document.getElementById("mb2").onclick=function(){view=1;render()};
}
function stats(ds){var rec=ds.filter(function(k){return data.d[k]}),t=0,bd=rec[0];rec.forEach(function(k){t+=pct(k);if(pct(k)>pct(bd))bd=k});return{rec:rec,bd:bd,avg:rec.length?Math.round(t/rec.length):0}}
function rep(ds){var s=stats(ds);if(!s.rec.length)return "";var w=null,wv=2;
 ITEMS.forEach(function(it){var q=0;s.rec.forEach(function(k){q+=frac(k,it)});if(q/s.rec.length<wv){wv=q/s.rec.length;w=it}});
 return '<div class="gd"><b>تقرير الأسبوع</b>'+bars(ds)+'<ul><li>الأيام المسجلة: '+nf(s.rec.length)+'</li><li>متوسط الإنجاز: '+nf(s.avg)+'٪</li><li>أفضل يوم: '+DAYS[ds.indexOf(s.bd)]+' ('+nf(pct(s.bd))+'٪)</li>'+(w&&wv<1?'<li>أكثر عمل تقصيرًا: '+esc(w.t)+'</li>':'<li>ما شاء الله! لا يوجد عمل مقصّر فيه</li>')+'</ul></div><button class="rs" data-sh="1">عرض صورة إنجازي ومشاركتها</button>'}
function bars(ds){return '<div>'+ds.map(function(k,i){var h=data.d[k],p=pct(k);return '<div class="br"><span>'+DAYS[i]+'</span><i><u style="width:'+(h?p:0)+'%"></u></i><em>'+(h?nf(p)+'٪':'—')+'</em></div>'}).join("")+'</div>'}
function draw(ds){var s=stats(ds),c=document.createElement("canvas");c.width=800;c.height=1180;var x=c.getContext("2d");if(LANG=="en"){var _ft=x.fillText;x.fillText=function(t,a1,b1){return _ft.call(x,tx(t),a1,b1)}}
 var g=x.createLinearGradient(0,0,0,1180);g.addColorStop(0,"#0B1220");g.addColorStop(1,"#1F3358");x.fillStyle=g;x.fillRect(0,0,800,1180);
 x.direction="rtl";x.textAlign="center";x.fillStyle="#f4c95d";x.font="bold 54px sans-serif";x.fillText("مسك",400,100);
 x.fillStyle="#fff";x.font="32px sans-serif";x.fillText("الأسبوع "+nf(wno(wstart()))+(data.name?" · "+data.name:""),400,160);
 x.font="bold 150px sans-serif";x.fillText(nf(s.avg)+"٪",400,320);x.font="30px sans-serif";x.fillText("متوسط إنجاز الأسبوع",400,375);
 for(var i=0;i<7;i++){var y=450+i*64,k=ds[i],h=data.d[k],p=pct(k);
  x.textAlign="right";x.font="30px sans-serif";x.fillStyle="#fff";x.fillText(DAYS[i],740,y+12);
  x.fillStyle="rgba(255,255,255,.22)";x.fillRect(240,y-10,400,24);
  if(h){x.fillStyle="#D5B568";x.fillRect(640-4*p,y-10,4*p,24)}
  x.textAlign="left";x.fillStyle="#fff";x.fillText(h?nf(p)+"٪":"—",100,y+12)}
 x.textAlign="center";x.fillStyle="#f4c95d";x.font="32px sans-serif";
 if(s.bd)x.fillText("أفضل يوم: "+DAYS[ds.indexOf(s.bd)]+" ("+nf(pct(s.bd))+"٪)",400,950);
 var w=null,wv=2;ITEMS.forEach(function(it){var q=0;s.rec.forEach(function(k){q+=frac(k,it)});if(s.rec.length&&q/s.rec.length<wv){wv=q/s.rec.length;w=it}});
 if(!w||wv>=1){x.fillStyle="#D5B568";x.font="32px sans-serif";x.fillText("ما شاء الله! لا يوجد عمل مقصّر فيه",400,1010)}else{var t="أكثر عمل تقصيرًا: "+w.t,fs=32;x.fillStyle="#fff";do{x.font=fs+"px sans-serif";fs-=2}while(x.measureText(t).width>700&&fs>16);x.fillText(t,400,1010)}
 x.fillStyle="rgba(255,255,255,.8)";x.font="26px sans-serif";x.fillText("مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ",400,1120);return c}
function share(ds){var c=draw(ds),o=document.createElement("div");o.className="ov";
 o.innerHTML='<div>صورة إنجازك هذا الأسبوع</div><img alt=""><div><button id="ovs">مشاركة</button> <button id="ovc">إغلاق</button></div>';
 o.querySelector("img").src=c.toDataURL();o.querySelector("#ovc").onclick=function(){o.remove()};
 o.querySelector("#ovs").onclick=function(){c.toBlob(function(bl){try{var f=new File([bl],"injaz.png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(function(){});else toast("اضغط مطولًا على الصورة لحفظها")}catch(e){toast("اضغط مطولًا على الصورة لحفظها")}})};
 document.body.appendChild(o)}
var HAD=[["إِذَا تَقَرَّبَ الْعَبْدُ إِلَيَّ شِبْرًا تَقَرَّبْتُ إِلَيْهِ ذِرَاعًا، وَإِذَا تَقَرَّبَ مِنِّي ذِرَاعًا تَقَرَّبْتُ مِنْهُ بَاعًا، وَإِذَا أَتَانِي مَشْيًا أَتَيْتُهُ هَرْوَلَةً","رواه البخاري"],["إِنَّ اللَّهَ يُحِبُّ إِذَا عَمِلَ أَحَدُكُمْ عَمَلًا أَنْ يُتْقِنَهُ","رواه أبو يعلى وحسنه الألباني"],["اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ","رواه الترمذي وحسنه الألباني"],["مَثَلُ الَّذِي يَذْكُرُ رَبَّهُ وَالَّذِي لَا يَذْكُرُ رَبَّهُ، مَثَلُ الْحَيِّ وَالْمَيِّتِ","رواه البخاري"],["أَحَبُّ النَّاسِ إِلَى اللَّهِ أَنْفَعُهُمْ لِلنَّاسِ، وَأَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ عَزَّ وَجَلَّ سُرُورٌ تُدْخِلُهُ عَلَى مُسْلِمٍ...","رواه الطبراني وحسنه الألباني"],["اقْرَءُوا الْقُرْآنَ فَإِنَّهُ يَأْتِي يَوْمَ الْقِيَامَةِ شَفِيعًا لِأَصْحَابِهِ","رواه مسلم"],["عَلَيْكُمْ بِقِيَامِ اللَّيْلِ فَإِنَّهُ دَأَبُ الصَّالِحِينَ قَبْلَكُمْ، وَقُرْبَةٌ إِلَى اللَّهِ تَعَالَى، وَمَنْهَاةٌ عَنِ الْإِثْمِ، وَتَكْفِيرٌ لِلسَّيِّئَاتِ","رواه الترمذي وحسنه الألباني"],["لَا تَحْقِرَنَّ مِنَ الْمَعْرُوفِ شَيْئًا، وَلَوْ أَنْ تَلْقَى أَخَاكَ بِوَجْهٍ طَلْقٍ","رواه مسلم"],["رِضَا الرَّبِّ فِي رِضَا الْوَالِدِ، وَسَخَطُ الرَّبِّ فِي سَخَطِ الْوَالِدِ","رواه الترمذي وصححه الألباني"],["مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ","رواه مسلم"],["وَاللَّهِ إِنِّي لَأَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ فِي الْيَوْمِ أَكْثَرَ مِنْ سَبْعِينَ مَرَّةً","رواه البخاري"]];

function hi(){document.getElementById("hi").textContent=data.name?"أهلًا "+data.name:""}
var TAG="خطوة إلى الله كل يوم",stage="",authMsg="",authOk=false,busy=false;
function wl$(){return document.getElementById("wel")}
function goApp(){var w=wl$(),m=document.getElementById("main"),nv=document.getElementById("bn");w.style.display="none";w.className="wel";w.onclick=null;m.style.display="";nv.style.display="";document.body.classList.remove("wl");hi();render();window.scrollTo(0,0)}
function splash(){var w=wl$(),m=document.getElementById("main"),nv=document.getElementById("bn");
 m.style.display="none";nv.style.display="none";w.style.display="";w.className="wel spl";document.body.classList.add("wl");
 w.innerHTML='<div class="spc"><img class="lg" src="splash.png" alt="مسك" onerror="this.onerror=null;this.src=\'icon-512.png\'"><div class="tg">'+TAG+'</div></div><div class="spb"><i></i></div>';w.onclick=null;
 setTimeout(function(){w.classList.add("out");setTimeout(function(){enter()},420)},2400)}
function enter(go){
 if(go===true||(data.auth&&data.name&&!editN)){stage="";goApp();return}
 if(editN)stage="name";
 else if(!data.auth)stage=(stage=="login"||stage=="signup")?stage:"choose";
 else stage="name";
 drawWel()}
function lgBtns(){return '<div class="lgs" translate="no"><button data-lg="ar" class="'+(LANG=="ar"?"on":"")+'">العربية</button><button data-lg="en" class="'+(LANG=="en"?"on":"")+'">English</button></div>'}
function drawWel(){var w=wl$(),m=document.getElementById("main"),nv=document.getElementById("bn"),h="";
 m.style.display="none";nv.style.display="none";w.style.display="";w.className="wel";document.body.classList.add("wl");
 var logo='<img class="lg sm" src="splash.png" alt="" onerror="this.onerror=null;this.src=\'icon-512.png\'">',
  chev='<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>';
 if(stage=="choose"){
  h='<div class="wc">'+lgBtns()+logo+'<div class="wt">أهلًا بك في مسك</div><div class="ws">'+TAG+'</div>'
   +'<button class="gb" data-au="signup">إنشاء حساب بالبريد الإلكتروني</button>'
   +'<button class="g2" data-au="login">تسجيل الدخول</button>'
   +'<div class="or"><span>أو</span></div>'
   +'<button class="gh" data-au="guest">المتابعة كضيف</button>'
   +'<div class="wnote">'+(CLOUD()?"الحساب يحفظ تقدّمك ويعيده إليك على أي جهاز.":"سيُحفظ حسابك على هذا الجهاز فقط.")+'</div>'
   +(data.auth?'<button class="lk" data-au="back">رجوع</button>':'')+'</div>'}
 else if(stage=="signup"||stage=="login"){var su=stage=="signup";
  h='<div class="wc"><button class="bk" data-au="choose" aria-label="back">'+chev+'</button>'+logo+'<div class="wt">'+(su?"إنشاء حساب جديد":"تسجيل الدخول")+'</div><div class="ws">'+TAG+'</div>'
   +(su?'<input id="an" maxlength="30" placeholder="الاسم" autocomplete="name">':'')
   +'<input id="ae" type="email" dir="ltr" placeholder="البريد الإلكتروني" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false">'
   +'<div class="pwr"><input id="ap" type="password" dir="ltr" placeholder="كلمة المرور" autocomplete="'+(su?"new-password":"current-password")+'"><button type="button" class="eye" data-au="eye" aria-label="show password"><svg viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg></button></div>'
   +'<div class="amsg'+(authOk?" ok":"")+'" id="amsg">'+esc(authMsg)+'</div>'
   +'<button class="gb" id="ago" data-au="do">'+(su?"إنشاء الحساب":"دخول")+'</button>'
   +(su?'':'<button class="lk" data-au="reset">نسيت كلمة المرور؟</button>')
   +'<button class="lk" data-au="'+(su?"login":"signup")+'">'+(su?"لديّ حساب بالفعل":"ليس لديك حساب؟ أنشئ حسابًا")+'</button></div>'}
 else{
  h='<div class="wc">'+lgBtns()+logo+'<div class="wt">السلام عليكم ورحمة الله وبركاته</div><div class="ws">اكتب اسمك للبدء</div><input id="nm" maxlength="30" placeholder="اكتب اسمك هنا" autocomplete="off"><button id="go" class="gb">ابدأ</button>'+(editN?'<button class="lk" data-au="back">رجوع</button>':'')+'</div>'}
 w.innerHTML=h;w.onclick=welClick;w.scrollTop=0;
 if(stage=="name"){var i=document.getElementById("nm");i.value=data.name||"";
  var ok=function(){var v=i.value.trim();if(!v){i.focus();return}data.name=v;save();editN=false;enter(true)};
  document.getElementById("go").onclick=ok;i.onkeydown=function(ev){if(ev.key=="Enter")ok()}}
 else if(stage=="signup"||stage=="login"){["an","ae","ap"].forEach(function(id){var x=document.getElementById(id);if(x)x.onkeydown=function(ev){if(ev.key=="Enter")doAuth()}})}
}
function welClick(e){var b=e.target.closest("button");if(!b)return;
 if(b.dataset.lg){setLang(b.dataset.lg);drawWel();return}
 var a=b.dataset.au;if(!a)return;
 if(a=="guest"){data.auth={t:"guest"};save();authMsg="";stage="";enter();return}
 if(a=="signup"||a=="login"||a=="choose"){stage=a;authMsg="";authOk=false;drawWel();return}
 if(a=="back"){stage="";editN=false;goApp();return}
 if(a=="eye"){var p=document.getElementById("ap");p.type=p.type=="password"?"text":"password";return}
 if(a=="do"){doAuth();return}
 if(a=="reset"){doReset();return}}
function openAuth(){stage="choose";authMsg="";authOk=false;drawWel()}

document.getElementById("rs").style.display="none";
document.getElementById("app").onclick=function(e){
 var b=e.target.closest("button"),c=e.target.closest("[data-o]");
 var kd=e.target.closest("[data-kd]");if(kd){kSel=kd.dataset.kd;render();return}
 if(b&&b.dataset.kn!==undefined){kNav(+b.dataset.kn);return}
 if(b&&b.dataset.km){kM=b.dataset.km;kA=pd(kSel);render();return}
 if(b&&b.dataset.kt){kA=new Date();kSel=dk(kA);render();return}
 if(b&&b.dataset.kgo){kGo();return}
 if(b&&b.dataset.pmn!==undefined){data.pt=data.pt||{};data.pt.mn=+b.dataset.pmn;save();render();return}
 if(b&&b.dataset.qbs){qbStart();return}
 if(b&&b.dataset.pts){view=11;render();window.scrollTo(0,0);return}
 if(b&&b.dataset.ptg){ptGps();return}
 if(b&&b.id=="ptqb"){ptSearch();return}
 var pc=e.target.closest("[data-pc]");if(pc){ptPick(+pc.dataset.pc);return}
 if(b&&b.dataset.pa){data.pt=data.pt||{};var A2=(data.pt.adj=data.pt.adj||{});A2[b.dataset.pa]=Math.max(-30,Math.min(30,(A2[b.dataset.pa]||0)+(+b.dataset.pd)));save();ptSig="";render();return}
 if(b&&b.dataset.pas!==undefined){data.pt=data.pt||{};data.pt.as=b.dataset.pas===""?null:+b.dataset.pas;save();ptSig="";render();return}
 if(b&&b.dataset.pf){data.f24=b.dataset.pf=="24";save();render();return}
 if(b&&b.id=="ptrs"){data.pt=data.pt||{};data.pt.adj={};data.pt.m=null;data.pt.as=null;save();ptSig="";render();return}
 if(b&&b.dataset.nt!==undefined){newType=+b.dataset.nt;document.querySelectorAll("[data-nt]").forEach(function(x){x.classList.toggle("on",+x.dataset.nt==newType)});return}
 if(b&&b.dataset.ts){data.tstyle=+b.dataset.ts;save();render();return}
 if(b&&b.dataset.sv){view=+b.dataset.sv;render();window.scrollTo(0,0);return}
 if(b&&b.dataset.yn){yrSel+=+b.dataset.yn;render();return}
 if(b&&b.dataset.rm){data.qmode=((data.qmode||0)+1)%2;save();render();return}
 if(b&&b.dataset.rmo){data.qmode=+b.dataset.rmo;save();render();return}
 if(b&&b.dataset.lg){setLang(b.dataset.lg);if(document.body.classList.contains("wl"))enter(false);return}
 if(b&&b.dataset.pb){if(view==5&&adCat>=0){adCat=-1;render();window.scrollTo(0,0)}else if(view==8){view=7;render()}else{view=pm||1;render();window.scrollTo(0,0)}return}
 var ad0=e.target.closest("[data-ad]");if(ad0){adCat=+ad0.dataset.ad;adIdx=0;adKeep=false;render();return}
 if(b&&b.dataset.adn){adIdx=Math.max(0,Math.min(ADH[adCat].i.length-1,adIdx+(+b.dataset.adn)));adKeep=false;render();return}
 if(b&&b.dataset.adc){var it0=ADH[adCat].i[adIdx],k0=adCat+"-"+adIdx,v0=cnt[k0]||0;
  if(v0>=it0[1])cnt[k0]=0;else{cnt[k0]=v0+1;try{navigator.vibrate&&navigator.vibrate(10)}catch(x){}}
  adKeep=true;render();
  if(cnt[k0]>=it0[1]&&adIdx<ADH[adCat].i.length-1){var ci0=adIdx;setTimeout(function(){if(view==5&&adIdx==ci0){adIdx++;adKeep=false;render()}},450)}
  return}
 if(b&&b.dataset.tmo){data.tmode=+b.dataset.tmo;save();render();return}
 if(b&&b.dataset.tt){tgt=+b.dataset.tt;data.ttgt=tgt;save();render();return}
 if(view==6&&e.target.closest("[data-tp]")){tpTap();return}
 if(b&&b.dataset.qg){(data.qmode||0)==1?flip(+b.dataset.qg):qpgGo(+b.dataset.qg);return}
 if(b&&b.dataset.qjg){var jv=+document.getElementById("qjv").value;if(jv>=1&&jv<=604){qpg=jv;qjmp=false;qa=0;qsel=0;render();window.scrollTo(0,0)}return}
 if(view==8&&e.target.closest("[data-qj]")){qjmp=!qjmp;render();return}
 if(b&&b.dataset.fs){data.qf=Math.max(18,Math.min(48,(data.qf||24)+(+b.dataset.fs)*2));save();render();return}
 var ay0=e.target.closest(".ay");if(ay0&&view==8){qs=+ay0.dataset.s;qpick(+ay0.dataset.ay);return}
 if(b&&b.dataset.sw){view=+b.dataset.sw;render();window.scrollTo(0,0);return}
 if(b&&b.dataset.ql){qdl();return}
 if(b&&b.dataset.qt){qtab=b.dataset.qt;render();return}
 if(b&&b.dataset.qb){view=7;render();return}
 if(b&&b.dataset.fs){qpos();data.qf=Math.max(18,Math.min(48,(data.qf||26)+ +b.dataset.fs*2));save();qa=data.qpos?data.qpos.a:0;render();return}
 if(b&&b.dataset.qs){qs=+b.dataset.qs;qa=0;qsel=0;render();return}
 var ay=e.target.closest("[data-ay]");if(ay){qpick(+ay.dataset.ay);return}
 var qo=e.target.closest("[data-qo]");if(qo){var pp=qo.dataset.qo.split(":");qs=+pp[0];qa=+pp[1];qsel=0;view=8;render();return}
 if(b&&b.dataset.tsl0){view=6;render();return}
 if(b&&b.dataset.tsl){var q=b.dataset.tsl.split("-");tlab=ADH[q[0]].i[q[1]][0];view=6;render();return}
 if(b&&b.dataset.ta){view=5;render();return}
 if(b&&b.dataset.tl){tlab=TP.concat(data.tl||[])[+b.dataset.tl];armed="";render();return}
 if(b&&b.id=="tcb"){var tv=document.getElementById("tc").value.trim();if(tv){data.tl=data.tl||[];if(TP.concat(data.tl).indexOf(tv)<0){data.tl.push(tv);if(data.tl.length>10)data.tl.shift()}tlab=tv;save();render()}return}
 if(b&&b.dataset.tz){if(armed!="ts"){armed="ts";render();setTimeout(function(){if(armed=="ts"){armed="";render()}},4000)}else{if(data.tsb)delete data.tsb[tlab];armed="";save();render()}return}
 if(e.target.closest("[data-tp]")){data.tsb=data.tsb||{};data.tsb[tlab]=tcount()+1;save();try{navigator.vibrate&&navigator.vibrate(12)}catch(x){}render();return}
 var ai=e.target.closest("[data-ai]");
 if(ai){var kk=ai.dataset.ai,p=kk.split("-"),it2=ADH[p[0]].i[p[1]],r2=cnt[kk]||0;cnt[kk]=r2>=it2[1]?0:r2+1;render();return}
 if(b&&b.dataset.ar){var rid=b.dataset.ar;if(ITEMS.some(function(x){return x.id==rid})){set(dk(today),rid,"y");toast("تم التسجيل في جدولك ✓")}else toast("هذا العمل غير موجود في جدولك");return}
 var ac=e.target.closest("[data-ac]");
 if(ac&&e.target.closest(".t")){adhOpen=adhOpen==ac.dataset.ac?-1:+ac.dataset.ac;render();return}
 if(b&&b.dataset.nm){var n0=wno(today),ns=n0==4?addD(fri(today),7):fri(today);
  if(b.dataset.nm=="del"){
   if(armed!="nm"){armed="nm";render();setTimeout(function(){if(armed=="nm"){armed="";render()}},4000);return}
   Object.keys(data.d).forEach(function(k){if(k<dk(ns))delete data.d[k]})}
  data.cuts.push(dk(ns));data.cuts.sort();armed="";save();render();return}
 if(b&&b.dataset.fin){view=2;render();window.scrollTo(0,document.body.scrollHeight);return}
 if(b&&b.dataset.ed){view=4;render();return}
 if(b&&b.dataset.sh){share(wdates());return}
 if(b&&b.dataset.w!==undefined){wo=b.dataset.w=="0"?0:wo+(+b.dataset.w);render();return}
 if(b&&b.dataset.d!==undefined){day=+b.dataset.d;render();return}
 if(b&&b.dataset.m){data.mode=b.dataset.m;save();open="";render();return}
 if(b&&b.dataset.x){
  if(armed!=b.dataset.x){armed=b.dataset.x;render();setTimeout(function(){armed="";render()},4000)}
  else{groups().forEach(function(g){if(g.k==armed)g.days.forEach(function(k){delete data.d[k]})});save();armed="";open="";render()}
  return}
 if(b&&b.dataset.i){
  var id=b.dataset.i,a2=b.dataset.a,k=dk(addD(wstart(),day)),v=get(k,id),it=ITEMS.filter(function(x){return x.id==id})[0];
  if(a2=="inc"||a2=="inc10"||a2=="inc100"){set(k,id,Math.min((v||0)+(a2=="inc10"?10:a2=="inc100"?100:1),it.max));fxKey={i:id,a:"inc"}}
  else if(a2=="dec")set(k,id,Math.max((v||0)-1,0)||"");
  else{set(k,id,v===a2?"":a2);fxKey=v===a2?null:{i:id,a:a2}}
  render();return}
 if(e.target.closest("[data-kal]")){openCal();return}
 if(c){open=open==c.dataset.o?"":c.dataset.o;render()}
};
function eff(){if(data.theme)return data.theme;try{return window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch(e){return "light"}}
function th(){var r=document.documentElement;if(data.theme)r.setAttribute("data-theme",data.theme);else r.removeAttribute("data-theme");document.getElementById("th").textContent=eff()=="dark"?"☀️ نهاري":"🌙 ليلي";var l=document.getElementById("mtl");if(l)l.textContent=eff()=="dark"?(LANG=="en"?"Light mode":"الوضع النهاري"):(LANG=="en"?"Dark mode":"الوضع الليلي")}
document.getElementById("th").onclick=function(){data.theme=eff()=="dark"?"light":"dark";save();th()};
var MENU=[
 ["mcal","التقويم","#a063bd","#5a2a82",'<rect x="4" y="5.5" width="16" height="14.5" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M8 14h2M12 14h2M16 14h.01"/>'],
 ["mpt","مواقيت الصلاة","#ffb52e","#f07a06",'<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>'],
 ["mqb","القبلة","#3fbf9f","#1c7d68",'<circle cx="12" cy="12" r="8.5"/><path d="M12 6.5l2.2 5.5-2.2 5.5-2.2-5.5z"/>'],
 ["me","تعديل الأعمال","#72c97b","#37894a",'<rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9 4V3h6v1M9 11l1.5 1.5L13 10M9 16.5h6"/>'],
 ["mac","حسابي","#3cc6d2","#14829b",'<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c.8-3.6 3.6-5.4 7-5.4s6.2 1.8 7 5.4"/>'],
 ["mn2","تغيير الاسم","#6394f2","#2a52b5",'<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14.5 6.5l3 3"/>'],
 ["mt","الوضع الليلي","#33488a","#101a3b",'<path d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.5 6.5 0 0 0 10 10z"/>',"#f6dd8e"],
 ["ml","English","#42a8f5","#1a68be",'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5S9.4 5.9 12 3.5z"/>'],
 ["mh","تعديل الهجري","#f1c45c","#c4851a",'<path d="M19 14.5A7.5 7.5 0 1 1 10 5a6 6 0 0 0 9 9.5z"/><path d="M17.5 4.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z"/>'],
 ["ms","مشاركة التطبيق","#f57d72","#c23d3a",'<circle cx="6" cy="12" r="2.4"/><circle cx="17.5" cy="6" r="2.4"/><circle cx="17.5" cy="18" r="2.4"/><path d="M8.2 10.8l7.1-3.6M8.2 13.2l7.1 3.6"/>'],
 ["mc","نسخ الرابط","#8795bb","#4a5776",'<rect x="8.5" y="8.5" width="11" height="11" rx="3"/><path d="M15.5 8.5V7A2.5 2.5 0 0 0 13 4.5H7A2.5 2.5 0 0 0 4.5 7v6A2.5 2.5 0 0 0 7 15.5h1.5"/>'],
 ["mi","تثبيت التطبيق","#7566e0","#3a2c9a",'<path d="M12 4v10M7.5 10.5L12 15l4.5-4.5M5 19h14"/>']];
var mm=document.getElementById("mm"),mmc=document.getElementById("mmc");
mmc.innerHTML=MENU.map(function(x,i){var nt=(x[0]=="ml"||x[0]=="mh"||x[0]=="mt")?' translate="no"':'';
 return '<button id="'+x[0]+'" class="mgi" style="animation-delay:'+(i*28)+'ms"><span class="mgc" style="background:linear-gradient(145deg,'+x[2]+','+x[3]+')"><svg viewBox="0 0 24 24"'+(x[5]?' style="stroke:'+x[5]+'"':'')+'>'+x[4]+'</svg></span><em id="'+x[0]+'l"'+nt+'>'+x[1]+'</em></button>'}).join("");
mmc.onclick=function(e){if(e.target.closest(".mgi"))menuClose();e.stopPropagation()};
function menuSync(){var a=data.auth||{},l=document.getElementById("macl");if(l)l.textContent=a.t=="email"?"حسابي":"تسجيل الدخول";th();mhSet()}
function menuClose(){mm.style.display="none"}
document.getElementById("mn").onclick=function(e){e.stopPropagation();if(mm.style.display=="none"){menuSync();var r=this.getBoundingClientRect();mmc.style.top=Math.max(8,r.bottom+10)+"px";mm.style.display=""}else menuClose()};
document.addEventListener("keydown",function(e){if(e.key=="Escape")menuClose()});
document.getElementById("mcal").onclick=function(){openCal()};
document.getElementById("mpt").onclick=function(){view=11;render();window.scrollTo(0,0)};
document.getElementById("mqb").onclick=function(){view=13;render();window.scrollTo(0,0)};
document.getElementById("mac").onclick=function(){if(data.auth&&data.auth.t=="email")accountSheet();else openAuth()};

document.addEventListener("click",function(){mm.style.display="none"});
function toast(t){var d=document.createElement("div");d.className="ts";d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},2200)}
function cp(){var u=location.href.split("#")[0];try{navigator.clipboard.writeText(u).then(function(){toast("تم نسخ الرابط")},function(){toast(u)})}catch(e){toast(u)}}
document.getElementById("ms").onclick=function(){var d={title:"مسك",text:"مسك: تطبيق لمتابعة الأعمال الصالحة يوميًا وأسبوعيًا. شاركه ليدلّ على خير.",url:location.href.split("#")[0]};if(navigator.share){navigator.share(d).catch(function(){})}else cp()};
document.getElementById("mc").onclick=cp;
var dp=null,ib=document.getElementById("ib");
var isApp=(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone;
var isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();dp=e});
window.addEventListener("appinstalled",function(){ib.style.display="none";toast("تم تثبيت التطبيق")});
function inst(){
 if(dp){dp.prompt();dp.userChoice.then(function(){dp=null})}
 else if(isIOS)toast("اضغط زر المشاركة في Safari ثم «إضافة إلى الشاشة الرئيسية»");
 else toast("من قائمة المتصفح ⋮ اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»");
}
var hid=false;try{hid=localStorage.getItem("ib-hide")=="1"}catch(e){}
if(!isApp&&!hid)ib.style.display="";
if(isApp)document.getElementById("mi").style.display="none";
document.getElementById("ibb").onclick=inst;
document.getElementById("mi").onclick=inst;
document.getElementById("ibx").onclick=function(){ib.style.display="none";try{localStorage.setItem("ib-hide","1")}catch(e){}};
document.getElementById("me").onclick=function(){view=4;render()};
document.getElementById("mn2").onclick=function(){editN=true;enter(false)};
document.getElementById("mt").onclick=function(){document.getElementById("th").click()};
var _r=render,lastV=10;
function navHi(){var on=null;if(view<4||view==10)pm=view;document.body.classList.toggle("pgv",(view>=5&&view<=8)||view==11||view==12||view==13);document.querySelectorAll("#bn button").forEach(function(b){var vv=(view==2||view==3||view==9)?1:view,o=+b.dataset.v==vv;b.classList.toggle("on",o);if(o)on=b});
 var bi=document.getElementById("bi");if(!bi)return;
 if(on&&on.offsetWidth){bi.style.opacity=1;bi.style.transform="translateX("+Math.round(on.offsetLeft+on.offsetWidth/2-16)+"px)"}else bi.style.opacity=0}
var ORD=[1,2,6,5,3],lastK="";
render=function(){var k=view+"|"+day+"|"+wo,ch=k!==lastK,dx=0;
 if(ch&&lastK){var pv=+lastK.split("|")[0];if(pv!==view){var p1=ORD.indexOf(pv),p2=ORD.indexOf(view);dx=(p1>=0&&p2>=0)?(p2>p1?-18:18):0}}
 lastK=k;_r();
 if(view!==lastV){lastV=view;try{history.pushState({v:view},"")}catch(e){}}
 navHi();if(view!=8)document.getElementById("qbar").style.display="none";heroSync();fxRun();
 if(ch){var el=document.getElementById("app");el.style.setProperty("--dx",dx+"px");el.classList.remove("anim");void el.offsetWidth;el.classList.add("anim")}};
window.addEventListener("resize",function(){navHi()});
try{history.replaceState({v:10},"")}catch(e){}
window.addEventListener("popstate",function(e){var v=(e.state&&e.state.v)||10;view=v;lastV=v;_r();navHi()});
document.querySelectorAll("#bn button").forEach(function(b){b.onclick=function(){view=+b.dataset.v;if(view==5)adCat=-1;if(view==7)qjmp=false;render();window.scrollTo(0,0)}});
document.getElementById("qbar").onclick=function(e){var b=e.target.closest("button");if(!b)return;var m=b.dataset.qm,k=qs+":"+qsel;
 if(m=="x"){qsel=0;document.querySelectorAll(".ay.sel").forEach(function(x){x.classList.remove("sel")});this.style.display="none"}
 else if(m=="bm"){data.qbm=data.qbm||[];var i=data.qbm.indexOf(k);if(i>=0)data.qbm.splice(i,1);else data.qbm.push(k);save();var el=document.querySelector('.ay[data-ay="'+qsel+'"]');if(el)el.classList.toggle("bm",i<0);qbar()}
 else if(m=="done"){if(ITEMS.some(function(x){return x.id=="q"})){set(dk(today),"q","y");toast("تم تسجيل ورد اليوم في جدولك ✓")}else toast("عمل «جزء من القرآن» غير موجود في جدولك")}};
window.addEventListener("scroll",function(){if(view==8){clearTimeout(qtm);qtm=setTimeout(qpos,500)}},{passive:true});
idb("get").then(function(v){if(v&&v.s&&v.s.length==114){Q=v.s;qj=v.j||[];if(view==7)render()}});
document.getElementById("ml").onclick=function(){setLang(LANG=="en"?"ar":"en")};
heroBuild();setInterval(heroTick,1000);document.getElementById("hero").onclick=function(e){if(e.target.closest("[data-pts]")){view=11;render();window.scrollTo(0,0)}};mhSet();
document.getElementById("mh").onclick=function(){var a=data.hadj||0;data.hadj=a==0?1:a==1?-1:0;save();mhSet();dKey="";heroTick()};
