/* ===== v5: prayer times + new home ===== */
function pdr(d){return d*Math.PI/180}function prd(r){return r*180/Math.PI}
function pfh(h){h=h%24;return h<0?h+24:h}function pfa(a){a=a%360;return a<0?a+360:a}
function pjul(y,m,d){if(m<=2){y-=1;m+=12}var A=Math.floor(y/100),B=2-A+Math.floor(A/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5}
function psun(jd){var D=jd-2451545.0,g=pfa(357.529+0.98560028*D),q=pfa(280.459+0.98564736*D),L=pfa(q+1.915*Math.sin(pdr(g))+0.020*Math.sin(pdr(2*g))),e=23.439-0.00000036*D,RA=prd(Math.atan2(Math.cos(pdr(e))*Math.sin(pdr(L)),Math.cos(pdr(L))))/15;return{decl:prd(Math.asin(Math.sin(pdr(e))*Math.sin(pdr(L)))),eqt:q/15-pfh(RA)}}
function pcalc(y,m,d,lat,lon,tz,P,han){
 var jd=pjul(y,m,d)-lon/360;
 function mid(t){return pfh(12-psun(jd+t).eqt)}
 function ang(a,t,ccw){var dec=psun(jd+t).decl,noon=mid(t),term=(-Math.sin(pdr(a))-Math.sin(pdr(dec))*Math.sin(pdr(lat)))/(Math.cos(pdr(dec))*Math.cos(pdr(lat)));if(term>1||term<-1)return NaN;return noon+(ccw?-1:1)*prd(Math.acos(term))/15}
 function asr(f,t){var dec=psun(jd+t).decl,a=-prd(Math.atan(1/(f+Math.tan(pdr(Math.abs(lat-dec))))));return ang(a,t,false)}
 var r={};r.fajr=ang(P.f,5/24,true);r.sunrise=ang(0.833,6/24,true);r.dhuhr=mid(12/24);r.asr=asr(han?2:1,13/24);r.sunset=ang(0.833,18/24,false);
 r.maghrib=P.mg?ang(P.mg,18/24,false):r.sunset;r.isha=P.im?NaN:ang(P.i,18/24,false);
 var off=tz-lon/15;for(var k in r)r[k]+=off;
 if(P.im)r.isha=r.maghrib+P.im/60;
 var night=pfh(r.sunrise-r.sunset);if(isNaN(r.fajr))r.fajr=r.sunrise-night/7;if(isNaN(r.isha))r.isha=r.sunset+night/7;
 return r}
var PMETH={uq:{n:"أم القرى (الفجر ١٨٫٥° · العشاء ٩٠ د)",e:"Umm al-Qura (Fajr 18.5° · Isha 90 min)",f:18.5,im:90},om:{n:"سلطنة عُمان (الفجر ١٨° · العشاء ١٨°)",e:"Oman (Fajr 18° · Isha 18°)",f:18,i:18,off:{dhuhr:5,asr:5,maghrib:5}},gulf:{n:"منطقة الخليج (١٩٫٥° · ٩٠ د)",e:"Gulf Region (19.5° · 90 min)",f:19.5,im:90},qa:{n:"قطر (١٨° · ٩٠ د)",e:"Qatar (18° · 90 min)",f:18,im:90},kw:{n:"الكويت (١٨° · ١٧٫٥°)",e:"Kuwait (18° · 17.5°)",f:18,i:17.5},mwl:{n:"رابطة العالم الإسلامي (١٨° · ١٧°)",e:"Muslim World League (18° · 17°)",f:18,i:17},egy:{n:"الهيئة المصرية (١٩٫٥° · ١٧٫٥°)",e:"Egyptian Authority (19.5° · 17.5°)",f:19.5,i:17.5},khi:{n:"كراتشي (١٨° · ١٨°)",e:"Karachi (18° · 18°)",f:18,i:18},isna:{n:"أمريكا الشمالية (١٥° · ١٥°)",e:"North America (15° · 15°)",f:15,i:15},tr:{n:"ديانت تركيا (١٨° · ١٧°)",e:"Diyanet Turkey (18° · 17°)",f:18,i:17},jo:{n:"الأردن (١٨° · ١٨°)",e:"Jordan (18° · 18°)",f:18,i:18},dz:{n:"الجزائر (١٨° · ١٧°)",e:"Algeria (18° · 17°)",f:18,i:17},tn:{n:"تونس (١٨° · ١٨°)",e:"Tunisia (18° · 18°)",f:18,i:18},ma:{n:"المغرب (١٩° · ١٧°)",e:"Morocco (19° · 17°)",f:19,i:17},my:{n:"ماليزيا وإندونيسيا (٢٠° · ١٨°)",e:"Malaysia & Indonesia (20° · 18°)",f:20,i:18},sg:{n:"سنغافورة (٢٠° · ١٨°)",e:"Singapore (20° · 18°)",f:20,i:18},fr:{n:"فرنسا (١٢° · ١٢°)",e:"France (12° · 12°)",f:12,i:12},ru:{n:"روسيا (١٦° · ١٥°)",e:"Russia (16° · 15°)",f:16,i:15},ir:{n:"إيران (١٧٫٧° · ١٤° · مغرب ٤٫٥°)",e:"Iran (17.7° · 14° · Maghrib 4.5°)",f:17.7,i:14,mg:4.5}};
var C2M={SA:"uq",YE:"uq",OM:"om",AE:"gulf",BH:"gulf",QA:"qa",KW:"kw",EG:"egy",SD:"egy",LY:"egy",SY:"egy",LB:"egy",IQ:"egy",PS:"egy",JO:"jo",DZ:"dz",TN:"tn",MA:"ma",TR:"tr",IR:"ir",PK:"khi",AF:"khi",BD:"khi",IN:"khi",LK:"khi",NP:"khi",MV:"khi",MY:"my",ID:"my",BN:"my",SG:"sg",US:"isna",CA:"isna",MX:"isna",FR:"fr",RU:"ru"};
var HAN={PK:1,IN:1,BD:1,AF:1};
var PNAMES=["الفجر","الظهر","العصر","المغرب","العشاء"],PKEYS=["fajr","dhuhr","asr","maghrib","isha"];
var PIC=['<svg viewBox="0 0 24 24"><path d="M4 18h16M7 18a5 5 0 0 1 10 0M12 6v3M5.6 10.6l1.8 1.4M18.4 10.6l-1.8 1.4"/></svg>','<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg>','<svg viewBox="0 0 24 24"><circle cx="12" cy="10" r="3.5"/><path d="M12 3v1.5M4 10h1.5M18.5 10H20M6 4.5l1 1M18 4.5l-1 1M3 19h18M7 15.5l-1 1.5M17 15.5l1 1.5"/></svg>','<svg viewBox="0 0 24 24"><path d="M4 17h16M7 17a5 5 0 0 1 10 0M12 11V8M9.5 9.5L12 12l2.5-2.5M3 21h18"/></svg>','<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5zM17 4l.6 1.4L19 6l-1.4.6L17 8l-.6-1.4L15 6l1.4-.6z"/></svg>'];
var ptSig="",ptMsg="",ptRes=[],ramK="",ramV=null;
function pad2(n){return(n<10?"0":"")+n}
function ptLoc(tz,ms){var d=new Date(ms==null?Date.now():ms),o;
 try{o=new Intl.DateTimeFormat("en-US",{timeZone:tz,year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hour12:false}).formatToParts(d)}
 catch(e){o=new Intl.DateTimeFormat("en-US",{year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hour12:false}).formatToParts(d)}
 var r={};o.forEach(function(p){if(p.type!="literal")r[p.type]=+p.value});if(r.hour==24)r.hour=0;return{y:r.year,m:r.month,d:r.day,h:r.hour+r.minute/60+r.second/3600}}
function ptOff(tz,y,m,d){var dt=Date.UTC(y,m-1,d,12),l=ptLoc(tz,dt),H=Math.floor(l.h);return(Date.UTC(l.y,l.m-1,l.d,H,Math.floor((l.h-H)*60+.5))-dt)/36e5}
function hijM(y,m,d){try{var p=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{month:"numeric"}).formatToParts(new Date(Date.UTC(y,m-1,d,12))).filter(function(q){return q.type=="month"})[0];return+p.value}catch(e){return 0}}
function ptTimes(y,m,d){var P=data.pt,cc=P.cc||"",mid=P.m||C2M[cc]||"mwl",M=Object.assign({},PMETH[mid]||PMETH.mwl);
 if(mid=="uq"&&hijM(y,m,d)==9)M.im=120;
 var r=pcalc(y,m,d,P.lat,P.lon,ptOff(P.tz,y,m,d),M,P.as==null?!!HAN[cc]:P.as==1),A=P.adj||{},o={};
 PKEYS.forEach(function(k){o[k]=r[k]+((A[k]||0)+((M.off||{})[k]||0))/60});o.sunrise=r.sunrise;return o}
function ptNext(){var P=data.pt;if(!P||P.lat==null||!P.tz)return null;var L=ptLoc(P.tz),T=ptTimes(L.y,L.m,L.d),i;
 for(i=0;i<5;i++)if(T[PKEYS[i]]>L.h)break;
 var n={loc:L,T:T,i:i,k:i};
 if(i<5){n.t=T[PKEYS[i]]}else{var t2=new Date(Date.UTC(L.y,L.m-1,L.d+1)),T2=ptTimes(t2.getUTCFullYear(),t2.getUTCMonth()+1,t2.getUTCDate());n.k=0;n.t=T2.fajr+24;n.T2=T2}
 n.sec=Math.max(0,Math.round((n.t-L.h)*3600));return n}
function fm(h){h=pfh(h+0.5/60);var H=Math.floor(h),M=Math.floor((h-H)*60);if(data.f24)return pad2(H)+":"+pad2(M);var ap=H>=12?(LANG=="en"?"PM":"م"):(LANG=="en"?"AM":"ص");H=H%12;if(H==0)H=12;return H+":"+pad2(M)+" "+ap}

function ramDays(){var d=new Date(),k=d.toDateString();if(k==ramK)return ramV;ramK=k;ramV=null;
 try{var f=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{month:"numeric",day:"numeric"});
  for(var i=0;i<400;i++){var p=f.formatToParts(new Date(d.getFullYear(),d.getMonth(),d.getDate()+i,12)),m=0,dd=0;p.forEach(function(q){if(q.type=="month")m=+q.value;if(q.type=="day")dd=+q.value});
   if(i==0&&m==9){ramV={in:1,n:dd};break}if(m==9&&dd==1){ramV={in:0,n:i};break}}}catch(e){}return ramV}
/* ---- location ---- */
function ptRender(){if(view==10||view==11)render()}
function ptDone(){view=10;ptSig="";dKey="";render();window.scrollTo(0,0)}
function ptGps(){ptMsg="جارٍ تحديد موقعك…";ptRender();
 if(!navigator.geolocation){ptMsg="جهازك لا يدعم تحديد الموقع. اختر المدينة يدويًا.";ptRender();return}
 navigator.geolocation.getCurrentPosition(function(p){var lat=p.coords.latitude,lon=p.coords.longitude,tz=Intl.DateTimeFormat().resolvedOptions().timeZone;
  data.pt=Object.assign(data.pt||{},{lat:lat,lon:lon,tz:tz,city:"",co:"",cc:"",m:null,as:null});save();
  fetch("https://api.bigdatacloud.net/data/reverse-geocode-client?latitude="+lat+"&longitude="+lon+"&localityLanguage="+(LANG=="en"?"en":"ar")).then(function(r){return r.json()}).then(function(j){
   data.pt.city=j.city||j.locality||j.principalSubdivision||"";data.pt.co=j.countryName||"";data.pt.cc=j.countryCode||"";save();ptMsg="";ptDone()})
  .catch(function(){ptMsg="تم تحديد الإحداثيات لكن تعذّر معرفة المدينة والدولة، فاختر المدينة يدويًا لضبط طريقة الحساب.";ptDone()})},
  function(err){ptMsg=err&&err.code==1?"تم رفض إذن الموقع. فعّله من إعدادات المتصفح أو اختر المدينة يدويًا.":"تعذّر تحديد موقعك. اختر المدينة يدويًا.";ptRender()},{enableHighAccuracy:false,timeout:15000,maximumAge:600000})}
function ptSearch(){var q=document.getElementById("ptq").value.trim(),el=document.getElementById("ptr");if(q.length<2)return;el.textContent="…";
 fetch("https://geocoding-api.open-meteo.com/v1/search?count=8&language="+(LANG=="en"?"en":"ar")+"&name="+encodeURIComponent(q)).then(function(r){return r.json()}).then(function(j){ptRes=j.results||[];
  el.innerHTML=ptRes.length?ptRes.map(function(r,i){return '<div class="rsl" data-pc="'+i+'" translate="no"><b>'+esc(r.name)+'</b><small>'+esc([r.admin1,r.country].filter(Boolean).join("، "))+'</small></div>'}).join(""):'<div class="pt">لا توجد نتائج</div>'})
 .catch(function(){el.innerHTML='<div class="pt">تعذّر البحث. تأكد من اتصالك بالإنترنت.</div>'})}
function ptPick(i){var r=ptRes[i];if(!r)return;data.pt=Object.assign(data.pt||{},{lat:r.latitude,lon:r.longitude,tz:r.timezone,city:r.name,co:r.country||"",cc:r.country_code||"",m:null,as:null});save();ptMsg="";ptDone()}
/* ---- pages ---- */
function home(a){var h="",N=ptNext(),ds=dstrs();
 h+='<div class="dstrip" data-kal="1"><span class="dico"><svg viewBox="0 0 24 24"><rect x="4" y="5.5" width="16" height="14.5" rx="3.5"/><path d="M4 10.5h16M8.5 3.5v3.6M15.5 3.5v3.6M8.5 14.5h2M13.5 14.5h2"/></svg></span><div class="dts" translate="no"><div class="dg">'+ds[0]+'</div><div class="dh">'+ds[1]+'</div></div><button class="gear" data-pts="1" aria-label="settings"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4L18 18M6 18l1.6-1.6M16.4 7.6L18 6"/></svg></button></div>';
 if(!N){h+='<div class="sx"><div class="sxt">مواقيت الصلاة</div><div style="line-height:1.9;margin-bottom:10px">حدّد موقعك لتظهر مواقيت الصلاة بدقة حسب مدينتك.</div>'+(ptMsg?'<div class="pt" style="margin-bottom:8px">'+ptMsg+'</div>':'')+'<button class="rs gb2" data-ptg="1">📍 استخدم موقعي</button><button class="rs" data-pts="1" style="margin-top:8px">🔎 اختر المدينة</button></div>';a.innerHTML=h;return}
 var tom=N.i>=5,T=tom?N.T2:N.T;
 PKEYS.forEach(function(k,i){var past=!tom&&i<N.i,nx=tom?i==0:i==N.i;
  h+='<div class="prw '+k+(past?" ps":"")+(nx?" nx":"")+'"><span class="pico">'+PIC[i]+'</span><b>'+PNAMES[i]+'</b>'+(nx?'<em class="ntg">'+(tom?"غدًا":"التالية")+'</em>':'')+'<span class="pt2" translate="no">'+nf(fm(T[k]))+'</span></div>'});
 h+=xtrHtml(N);a.innerHTML=h}
function ptset(a){var P=data.pt||{},A=P.adj||{},mid=P.m||C2M[P.cc]||"mwl",ok=P.lat!=null,en=LANG=="en";
 var h=ph("إعدادات المواقيت");
 h+='<div class="sx"><div class="sxt">الموقع</div><div class="ploc" translate="no">'+(ok?esc((P.city||(en?"My location":"موقعي"))+(P.co?"، "+P.co:"")):(en?"Not set yet":"لم يُحدَّد بعد"))+'</div><button class="rs gb2" data-ptg="1">📍 استخدم موقعي (GPS)</button><div class="psr"><input class="mi" id="ptq" placeholder="ابحث عن مدينة" autocomplete="off"><button id="ptqb" class="chp">بحث</button></div><div id="ptr"></div>'+(ptMsg?'<div class="pt" style="margin-top:8px">'+ptMsg+'</div>':'')+'</div>';
 var opts='<option value="">'+(en?"Auto by country":"تلقائي حسب الدولة")+(P.m?"":" — "+(en?PMETH[mid].e:PMETH[mid].n))+'</option>';
 Object.keys(PMETH).forEach(function(k){opts+='<option value="'+k+'"'+(P.m==k?" selected":"")+'>'+(en?PMETH[k].e:PMETH[k].n)+'</option>'});
 h+='<div class="sx"><div class="sxt">طريقة الحساب</div><select id="pms" translate="no">'+opts+'</select></div>';
 h+='<div class="sx"><div class="sxt">العصر</div><div class="row2">'+[["","تلقائي"],["0","شافعي (ظل مثل الشيء)"],["1","حنفي (ظل مثلان)"]].map(function(x){var on=(P.as==null?"":String(P.as))===x[0];return '<button class="chp'+(on?" on":"")+'" data-pas="'+x[0]+'">'+x[1]+'</button>'}).join("")+'</div></div>';
 h+='<div class="sx"><div class="sxt">منتصف الليل والثلث الأخير</div><div class="row2"><button class="chp'+(P.mn==1?"":" on")+'" data-pmn="0">من المغرب إلى الفجر</button><button class="chp'+(P.mn==1?" on":"")+'" data-pmn="1">من المغرب إلى الشروق</button></div></div>';
 h+='<div class="sx"><div class="sxt">تعديل الدقائق</div>';
 var T=null;if(ok){try{T=ptTimes(ptLoc(P.tz).y,ptLoc(P.tz).m,ptLoc(P.tz).d)}catch(e){}}
 PKEYS.forEach(function(k,i){var v=A[k]||0;h+='<div class="pad"><b>'+PNAMES[i]+(T?' <small translate="no" style="color:var(--mut);font-weight:400">'+nf(fm(T[k]))+'</small>':'')+'</b><button data-pa="'+k+'" data-pd="-1">−</button><span translate="no">'+(v>0?"+":"")+nf(v)+(en?" min":" د")+'</span><button data-pa="'+k+'" data-pd="1">+</button></div>'});
 h+='</div><div class="sx"><div class="sxt">نظام الساعة</div><div class="row2"><button class="chp'+(!data.f24?" on":"")+'" data-pf="12">١٢ ساعة</button><button class="chp'+(data.f24?" on":"")+'" data-pf="24">٢٤ ساعة</button></div></div>';
 h+='<button class="rs" id="ptrs">إعادة ضبط الإعدادات</button>';
 a.innerHTML=h;
 var sl=document.getElementById("pms");if(sl)sl.onchange=function(){data.pt=data.pt||{};data.pt.m=sl.value||null;save();ptSig="";render()};
 var qi=document.getElementById("ptq");if(qi)qi.onkeydown=function(ev){if(ev.key=="Enter")ptSearch()};window.scrollTo(0,0)}
/* ---- hero v2 ---- */
function hx(c){if(c[0]=="#")return[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];var m=c.match(/\d+/g);return[+m[0],+m[1],+m[2]]}
var PD={wall:"#f7f1e3",wallS:"#d9cfba",d1:"#4a78b8",d2:"#264b82",arch:"#e9c46a",archD:"#c9a04a",win:"#3a5f86",gold:"#e3b650",far:"#9fb9d8",h1:"#6c8fbd",h2:"#43689f",tree:"#2f5a3c",pool:"#8cc3dd"},
 PW={wall:"#fbe3c4",wallS:"#e1b48f",d1:"#8a78b0",d2:"#4b4a82",arch:"#f0b45a",archD:"#c98a3a",win:"#8a5a6a",gold:"#f4bd5c",far:"#c9a2b0",h1:"#8d6c98",h2:"#554f82",tree:"#3b4a3c",pool:"#f2b27a"},
 PN={wall:"#2a3763",wallS:"#1b2548",d1:"#2e3f78",d2:"#16224a",arch:"#4a4a82",archD:"#2f2f62",win:"#ffd98a",gold:"#d6ad52",far:"#17234a",h1:"#111b3b",h2:"#0a1230",tree:"#070d1f",pool:"#0c1a3c"};
var lastMin=-1;
function heroBuild(){var st="",i,ar="",px;
 for(i=0;i<56;i++)st+='<circle cx="'+(i*97%400)+'" cy="'+((i*53%210)-40)+'" r="'+(i%5==0?1.7:1)+'" fill="#fff" opacity="'+(.4+(i%4)*.15)+'"/>';
 for(i=0;i<5;i++){px=252+i*12;ar+='<path class="cwin" d="M'+px+' 202v-9a2.5 2.5 0 0 1 5 0v9z"/>'}
 function mn(x){return '<rect class="cw" x="'+(x-6)+'" y="176" width="12" height="124"/><rect class="cs" x="'+(x-9)+'" y="198" width="18" height="5"/><rect class="cs" x="'+(x-9)+'" y="240" width="18" height="4"/><path fill="url(#gd)" d="M'+(x-8)+' 176L'+x+' 146L'+(x+8)+' 176z"/><rect class="cg" x="'+(x-.8)+'" y="134" width="1.6" height="14"/><circle class="cg" cx="'+x+'" cy="132" r="3"/><path class="cwin" d="M'+(x-2.2)+' 228v-11a2.2 2.2 0 0 1 4.4 0v11z"/><path class="cwin" d="M'+(x-2.2)+' 274v-11a2.2 2.2 0 0 1 4.4 0v11z"/>'}
 var mq='<rect class="cw" x="215" y="250" width="120" height="50"/><rect class="cg" x="213" y="246" width="124" height="5"/>'
  +'<path fill="url(#gd)" d="M222 246a18 18 0 0 1 36 0z"/><path fill="url(#gd)" d="M292 246a18 18 0 0 1 36 0z"/><circle class="cg" cx="240" cy="226" r="2"/><circle class="cg" cx="310" cy="226" r="2"/>'
  +'<path class="cwin" d="M222 292v-12a4 4 0 0 1 8 0v12z"/><path class="cwin" d="M234 292v-12a4 4 0 0 1 8 0v12z"/><path class="cwin" d="M308 292v-12a4 4 0 0 1 8 0v12z"/><path class="cwin" d="M320 292v-12a4 4 0 0 1 8 0v12z"/>'
  +'<rect class="cw" x="248" y="216" width="54" height="84"/><rect class="cg" x="246" y="214" width="58" height="5"/><rect class="cw" x="252" y="192" width="46" height="24"/>'+ar
  +'<path fill="url(#gd)" d="M250 194C250 166 266 156 275 138C284 156 300 166 300 194z"/><rect class="cg" x="274" y="114" width="2" height="26"/><path class="cg" d="M275 104a6 6 0 1 0 5 9a5 5 0 1 1-5-9z"/>'
  +'<path class="carch" d="M262 300V270a13 13 0 0 1 26 0V300z"/><path class="carchD" d="M268 300V272a7 7 0 0 1 14 0V300z"/>'+mn(205)+mn(345);
 var H1="M-400 300Q-320 280 -230 298T-60 292T110 300T280 292T450 300T620 294T800 300V420H-400z",
     H2="M-400 322Q-300 304 -200 320T0 316T200 324T400 314T600 322T800 316V420H-400z",
     PT="M-20 352Q110 326 205 318T268 301";
 var sv='<svg viewBox="0 -40 400 400" preserveAspectRatio="xMidYMax meet"><defs><linearGradient id="hs" gradientUnits="userSpaceOnUse" x1="0" y1="-40" x2="0" y2="326"><stop id="hs0" offset="0" stop-color="#3d9be0"/><stop id="hs1" offset="1" stop-color="#aee0f5"/></linearGradient><radialGradient id="hsg"><stop offset="0" stop-color="#fff7cf"/><stop offset=".35" stop-color="#ffe27a" stop-opacity=".85"/><stop offset="1" stop-color="#ffd966" stop-opacity="0"/></radialGradient><radialGradient id="hmg"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="hmk"><rect x="-30" y="-30" width="60" height="60" fill="#fff"/><circle cx="8" cy="-4" r="13" fill="#000"/></mask><linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--d1)"/><stop offset="1" style="stop-color:var(--d2)"/></linearGradient><linearGradient id="gpa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe9a8" stop-opacity="0"/><stop offset=".55" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset="1" stop-color="#ffd07a"/></linearGradient><filter id="gl" x="-20%" y="-300%" width="140%" height="700%"><feGaussianBlur stdDeviation="3"/></filter><linearGradient id="gv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".5" stop-color="#000" stop-opacity="0"/></linearGradient></defs>'
  +'<rect x="-400" y="-300" width="1200" height="900" fill="url(#hs)"/><g id="hst">'+st+'</g>'
  +'<g id="hsun"><circle r="58" fill="url(#hsg)"/><circle id="hsc" r="19" fill="#fff3b0"/></g><g id="hmoon"><circle r="46" fill="url(#hmg)"/><g mask="url(#hmk)"><circle r="17" fill="#f6f1de"/></g></g>'
  +'<g class="cl" id="hcl" fill="#fff"><ellipse cx="70" cy="128" rx="34" ry="11"/><ellipse cx="94" cy="119" rx="22" ry="12"/><ellipse cx="330" cy="168" rx="30" ry="9"/><ellipse cx="350" cy="160" rx="18" ry="10"/><ellipse cx="190" cy="196" rx="26" ry="8"/></g>'
  +'<g class="bd" id="hbd" fill="none" stroke="#2a3a5a" stroke-width="1.6" stroke-linecap="round"><path d="M250 150q6-6 12 0q6-6 12 0"/><path d="M276 162q5-5 10 0q5-5 10 0"/><path d="M232 168q4-4 8 0q4-4 8 0"/></g>'
  +'<g transform="translate(0,26)"><path class="cf" opacity=".55" d="M-400 268Q-330 244 -250 262T-90 252T80 264T250 250T420 262T600 252T800 266V330H-400z"/>'
  +'<g transform="translate(275 300) scale(.8) translate(-275 -300)">'+mq+'</g>'
  +'<path fill="#000" opacity=".1" transform="translate(0 -5)" d="'+H1+'"/><path class="ch1" d="'+H1+'"/>'
  +'<path fill="#000" opacity=".12" transform="translate(0 -5)" d="'+H2+'"/><path class="ch2" d="'+H2+'"/>'
  +'<path d="'+PT+'" stroke="url(#gpa)" stroke-width="8" fill="none" stroke-linecap="round" filter="url(#gl)" opacity=".85"/><path d="'+PT+'" stroke="url(#gpa)" stroke-width="3" fill="none" stroke-linecap="round"/></g>'
  +'<rect x="-400" y="-300" width="1200" height="900" fill="url(#gv)"/></svg>'
  +'<svg class="hlan" id="hlan" viewBox="0 0 44 110" aria-hidden="true"><defs><radialGradient id="lng"><stop offset="0" stop-color="#ffd98a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs><circle class="lgl" cx="22" cy="68" r="36" fill="url(#lng)"/><path d="M22 0v30" stroke="#c9a54a" stroke-width="1.4"/><circle cx="22" cy="32" r="3" fill="none" stroke="#c9a54a" stroke-width="1.6"/><path d="M12 47c0-8 4-12 10-14 6 2 10 6 10 14z" fill="#c9a54a"/><path d="M11 47h22l3 11v17l-7 11H15l-7-11V58z" fill="#1b2748" stroke="#c9a54a" stroke-width="1.4" stroke-linejoin="round"/><path class="lw" d="M16 52h12l2 8v13l-4 7h-8l-4-7V60z" fill="#ffd98a"/><path d="M22 52v28M16 52l-2 8v13l4 7M28 52l2 8v13l-4 7" stroke="#1b2748" stroke-width="1" fill="none" opacity=".55"/><path d="M15 86h14l-2 7h-10z" fill="#c9a54a"/></svg>'
  +'<div class="hov3"><button class="hloc" id="hloc" data-pts="1"><svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg><span id="hlt" translate="no"></span></button>'
  +'<div class="hmid"><div class="hl" id="hl"></div><div class="hcdw"><div class="ht"><b id="hch" translate="no">00</b><small>ساعة</small></div><i>:</i><div class="ht"><b id="hcm" translate="no">00</b><small>دقيقة</small></div><i>:</i><div class="ht"><b id="hcs" translate="no">00</b><small>ثانية</small></div></div>'
  +'<div class="hnt" id="hntw"><span>موعد الأذان</span><b id="hnt" translate="no"></b><span class="hpb"><u id="hpb"></u></span></div></div></div>'
  +'<div class="hram" id="hram" style="display:none"><b id="hrn"></b><span id="hrt"></span></div>';
 document.getElementById("hero").innerHTML=sv}

function warmF(h){return Math.max(0,1-Math.abs(h-6.2)/1.3,1-Math.abs(h-17.9)/1.4)}
function lcm(a,b,t){var x=hx(a),y=hx(b);return "rgb("+x.map(function(v,i){return Math.round(v+(y[i]-v)*t)}).join(",")+")"}
function heroTick(){var hr=document.getElementById("hero");if(!hr||hr.style.display=="none"||document.hidden||!document.getElementById("hs0"))return;
 var $=function(i){return document.getElementById(i)},N=null,P=data.pt,h,d=new Date();
 try{N=ptNext()}catch(e){N=null}
 h=N?N.loc.h:d.getHours()+d.getMinutes()/60+d.getSeconds()/3600;
 var n=nightF(h),mn=Math.floor(h*60);
 if(mn!==lastMin){lastMin=mn;var sk=skyAt(h),w=warmF(h);$("hs0").setAttribute("stop-color",sk[0]);$("hs1").setAttribute("stop-color",sk[1]);
  for(var k in PD){hr.style.setProperty("--"+k,lcm(lcm(PD[k],PW[k],w*.85),PN[k],n))}
  $("hst").style.opacity=n;$("hcl").style.opacity=(.92-n*.7).toFixed(2);$("hbd").style.opacity=((1-n)*.7).toFixed(2);$("hlan").style.setProperty("--ln",n.toFixed(2))}
 var t=(h-6)/12,sv=t>-.04&&t<1.04,tc=Math.max(0,Math.min(1,t)),en=LANG=="en",mx=function(x){return en?400-x:x};
 $("hsun").setAttribute("transform","translate("+mx(20+150*t).toFixed(1)+","+(326-240*Math.sin(Math.PI*tc)).toFixed(1)+")");$("hsun").style.opacity=sv?1:0;
 $("hsc").setAttribute("fill",lcm("#ff8a3c","#fff3b0",Math.min(1,Math.sin(Math.PI*tc)*2.4)));
 var tm=(h>=18?h-18:h+6)/12,mv=h>=17.7||h<=6.3;
 $("hmoon").setAttribute("transform","translate("+mx(20+150*tm).toFixed(1)+","+(326-225*Math.sin(Math.PI*Math.min(1,tm))).toFixed(1)+")");$("hmoon").style.opacity=mv?Math.min(1,n*1.6):0;
 var $t=function(id,v){var el=$(id);if(el&&el.textContent!==v)el.textContent=v};
 if(N){$t("hl",PNAMES[N.k]+" بعد");$t("hch",pad2(Math.floor(N.sec/3600)));$t("hcm",pad2(Math.floor(N.sec%3600/60)));$t("hcs",pad2(N.sec%60));
  var pv=N.i>0?N.T[PKEYS[N.i-1]]:N.T.isha-24,fr=Math.max(0,Math.min(1,(N.loc.h-pv)/(N.t-pv)));
  $t("hnt",nf(fm(N.t)));$("hpb").style.width=(fr*100).toFixed(1)+"%";$("hntw").style.display=""}
 else{$t("hl","الوقت الآن");$t("hch",pad2(d.getHours()));$t("hcm",pad2(d.getMinutes()));$t("hcs",pad2(d.getSeconds()));$("hntw").style.display="none"}

 var lt=P&&P.lat!=null?((P.city||(LANG=="en"?"My location":"موقعي"))+(P.co?(LANG=="en"?", ":"، ")+P.co:"")):(LANG=="en"?"Set your location":"حدّد موقعك");
 if($("hlt").textContent!==lt)$("hlt").textContent=lt;
 var rd=ramDays(),hm=$("hram");
 if(rd){hm.style.display="";$("hrn").textContent=nf(rd.n);var tt=rd.in?(LANG=="en"?"of Ramadan":"من رمضان"):(LANG=="en"?"days until Ramadan":"يومًا على رمضان");if($("hrt").textContent!==tt)$("hrt").textContent=tt}else hm.style.display="none";
 var sig=N?(N.i+"|"+N.loc.d+"|"+LANG):"x";if(sig!==ptSig){ptSig=sig;if(view==10)render()}
 var k2=d.toDateString()+LANG+(data.hadj||0);if(k2!==dKey){dKey=k2;if(view==10)render()}}
function heroSync(){var hr=document.getElementById("hero");if(!hr)return;hr.style.display=view==10?"":"none";if(view==10){lastMin=-1;heroTick()}}
Object.assign(EN,{"الرئيسية":"Home","الجدول":"Tracker","الفجر":"Fajr","الظهر":"Dhuhr","العصر":"Asr","المغرب":"Maghrib","العشاء":"Isha","الفجر بعد":"Fajr in","الظهر بعد":"Dhuhr in","العصر بعد":"Asr in","المغرب بعد":"Maghrib in","العشاء بعد":"Isha in","الوقت الآن":"Time now","التالية":"Next","غدًا":"Tomorrow","مواقيت الصلاة":"Prayer times","حدّد موقعك لتظهر مواقيت الصلاة بدقة حسب مدينتك.":"Set your location to see accurate prayer times for your city.","📍 استخدم موقعي":"📍 Use my location","🔎 اختر المدينة":"🔎 Choose a city","إعدادات المواقيت":"Prayer settings","الموقع":"Location","📍 استخدم موقعي (GPS)":"📍 Use my location (GPS)","ابحث عن مدينة":"Search a city","بحث":"Search","طريقة الحساب":"Calculation method","تلقائي":"Auto","شافعي (ظل مثل الشيء)":"Shafi (shadow = 1×)","حنفي (ظل مثلان)":"Hanafi (shadow = 2×)","تعديل الدقائق":"Minute adjustment","نظام الساعة":"Clock format","١٢ ساعة":"12-hour","٢٤ ساعة":"24-hour","إعادة ضبط الإعدادات":"Reset settings","لا توجد نتائج":"No results","تعذّر البحث. تأكد من اتصالك بالإنترنت.":"Search failed. Check your internet connection.","جارٍ تحديد موقعك…":"Locating you…","تم رفض إذن الموقع. فعّله من إعدادات المتصفح أو اختر المدينة يدويًا.":"Location permission denied. Enable it in browser settings or choose a city manually.","تعذّر تحديد موقعك. اختر المدينة يدويًا.":"Could not get your location. Choose a city manually.","جهازك لا يدعم تحديد الموقع. اختر المدينة يدويًا.":"Your device doesn't support location. Choose a city manually.","تم تحديد الإحداثيات لكن تعذّر معرفة المدينة والدولة، فاختر المدينة يدويًا لضبط طريقة الحساب.":"Coordinates found, but the city/country couldn't be resolved. Choose your city manually to set the calculation method."});
/* ===== v6: night extras + qibla ===== */
function ptDay(y,m,d,k){var t=new Date(Date.UTC(y,m-1,d+k));return ptTimes(t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate())}
function ptExtras(N){var P=data.pt,L=N.loc,T=N.T,end=P.mn==1?"sunrise":"fajr",mg,en,pre=L.h<T.fajr,Z=N.T2||(N.i>=5?ptDay(L.y,L.m,L.d,1):null);
 if(pre){var Y=ptDay(L.y,L.m,L.d,-1);mg=Y.maghrib-24;en=T[end]}else{Z=Z||ptDay(L.y,L.m,L.d,1);mg=T.maghrib;en=Z[end]+24}
 var night=en-mg;return{sr:N.i>=5?Z.sunrise:T.sunrise,srPast:N.i<5&&L.h>T.sunrise,mid:pfh(mg+night/2),l3:pfh(mg+night*2/3)}}
function xtrHtml(N){var x;try{x=ptExtras(N)}catch(e){return ""}
 var ic=['<svg viewBox="0 0 24 24"><path d="M4 18h16M7 18a5 5 0 0 1 10 0M12 5v3M5.6 9.6l1.8 1.4M18.4 9.6l-1.8 1.4"/></svg>','<svg viewBox="0 0 24 24"><path d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.5 6.5 0 0 0 10 10z"/></svg>','<svg viewBox="0 0 24 24"><path d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.5 6.5 0 0 0 10 10zM17 4l.6 1.4L19 6l-1.4.6L17 8l-.6-1.4L15 6l1.4-.6z"/></svg>'];
 function tile(i,n,t,ps){return '<div class="xt'+(ps?" ps":"")+'">'+ic[i]+'<small>'+n+'</small><b translate="no">'+nf(fm(t))+'</b></div>'}
 return '<div class="xtr">'+tile(0,"الشروق",x.sr,x.srPast)+tile(1,"منتصف الليل",x.mid,false)+tile(2,"الثلث الأخير",x.l3,false)+'</div>'}
