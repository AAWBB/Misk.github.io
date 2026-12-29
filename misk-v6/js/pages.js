/* ===== pages / tasbeeh / mushaf pages / language ===== */
var pm=10,adCat=-1,adIdx=0,adKeep=false,tgt=data.ttgt||33,PG=[],QPg=null,qpg=data.qpg||1,qjmp=false;
var ICO=["🌅","🌙","🕌","⏰","🛏️","🚪"];
var JN=["الأول","الثاني","الثالث","الرابع","الخامس","السادس","السابع","الثامن","التاسع","العاشر","الحادي عشر","الثاني عشر","الثالث عشر","الرابع عشر","الخامس عشر","السادس عشر","السابع عشر","الثامن عشر","التاسع عشر","العشرون","الحادي والعشرون","الثاني والعشرون","الثالث والعشرون","الرابع والعشرون","الخامس والعشرون","السادس والعشرون","السابع والعشرون","الثامن والعشرون","التاسع والعشرون","الثلاثون"];
function ph(t,x){return '<div class="ph"><button data-pb="1" aria-label="back"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><b>'+t+'</b><span>'+(x||"")+'</span></div>'}
function adh(a){var h;
 if(adCat<0){h=ph("الأذكار");
  ADH.forEach(function(c,ci){var d=0;c.i.forEach(function(it,ii){if((cnt[ci+"-"+ii]||0)>=it[1])d++});
   h+='<div class="ac" data-ad="'+ci+'"><div class="ic">'+ICO[ci]+'</div><div><b>'+c.t+'</b><small>'+nf(c.i.length)+' أذكار</small></div><em>'+nf(d)+'/'+nf(c.i.length)+'</em></div>'});
  a.innerHTML=h;window.scrollTo(0,0);return}
 var c=ADH[adCat],it=c.i[adIdx],k=adCat+"-"+adIdx,r=Math.min(cnt[k]||0,it[1]),tot=0,dn=0,all=true;
 c.i.forEach(function(x,ii){tot+=x[1];var v=Math.min(cnt[adCat+"-"+ii]||0,x[1]);dn+=v;if(v<x[1])all=false});
 h=ph(c.t,'<small>'+nf(adIdx+1)+'/'+nf(c.i.length)+'</small>');
 h+='<div class="dc" translate="no">'+esc(it[0])+'</div>';
 if(all&&c.m)h+='<button class="rs" data-ar="'+c.m+'">تسجيل «'+c.t+'» في جدولي اليوم</button>';
 h+='<div class="dnv"><button data-adn="-1"'+(adIdx==0?" disabled":"")+'>السابق</button><button data-adn="1"'+(adIdx==c.i.length-1?" disabled":"")+'>التالي</button></div>';
 var cir=2*Math.PI*52,f=r/it[1];
 h+='<div class="dp"><div class="ci"><span>إجمالي الأذكار</span><b>'+nf(dn)+'/'+nf(tot)+'</b></div><button class="rb" data-adc="1"><svg viewBox="0 0 128 128"><circle cx="64" cy="64" r="52" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="10"/><circle cx="64" cy="64" r="52" fill="none" stroke="#e8b84a" stroke-width="10" stroke-linecap="round" stroke-dasharray="'+(f*cir).toFixed(1)+' '+cir.toFixed(1)+'" transform="rotate(-90 64 64)"/><circle cx="64" cy="64" r="40" fill="#0d1a33" stroke="#e8b84a" stroke-opacity=".5"/><text x="64" y="76" text-anchor="middle" font-size="34" font-weight="700" fill="#f4d58a">'+(r>=it[1]?"✓":nf(r))+'</text></svg></button><div class="ci"><span>عدد مرات الذكر</span><b>'+nf(it[1])+'</b></div></div>';
 a.innerHTML=h;if(!adKeep)window.scrollTo(0,0);adKeep=false}
function tfr(n){var r=n%tgt;return n>0&&r==0?1:r/tgt}
function tinf(n){return "الدورة "+nf(Math.floor(n/tgt)+1)+" — "+nf(n%tgt)+" من "+nf(tgt)}

function strand(n){return '<div class="strand" data-tp="1"><div class="beads" id="bds" style="background-position:'+(n*-68)+'px 50%,'+(n*-68)+'px 50%"></div><i class="mk"></i></div><div class="sn" id="tpn">'+nf(n)+'</div>'}
function tpTap(){data.tsb=data.tsb||{};var n=(data.tsb[tlab]||0)+1;data.tsb[tlab]=n;save();try{navigator.vibrate&&navigator.vibrate(10)}catch(e){}
 var e1=document.getElementById("tpn");if(e1){e1.textContent=nf(n);if(e1.getAttribute("font-size"))e1.setAttribute("font-size",String(n).length>4?44:60)}
 var ar=document.getElementById("tpa");if(ar)ar.setAttribute("stroke-dasharray",(tfr(n)*678.6).toFixed(1)+" 678.6");
 var bd=document.getElementById("bds");if(bd)bd.style.backgroundPosition=(n*-68)+"px 50%,"+(n*-68)+"px 50%";
 var ti=document.getElementById("tinf");if(ti)ti.textContent=tinf(n);
 var pb=document.querySelector(".tp,.strand");if(pb){pb.classList.remove("pr");void pb.offsetWidth;pb.classList.add("pr")}}

function qbuild(){PG=[];if(!QPg)return;QPg.forEach(function(pa,si){pa.forEach(function(p,i){(PG[p]=PG[p]||[]).push([si+1,i+1])})})}
function pgOf(s,a){return QPg&&QPg[s-1]&&QPg[s-1][a-1]||1}
function juzOf(s,a){var j=1;qj.forEach(function(x){if(x.s<s||(x.s==s&&x.a<=a))j=x.j});return j}
idb("get").then(function(v){if(v&&v.p&&v.s&&v.s.length==114){Q=v.s;qj=v.j||[];QPg=v.p;qbuild();if(view>=7)render()}});
function qdl(){if(qbusy)return;qbusy=true;qmsg="";render();
 fetch("https://api.alquran.cloud/v1/quran/quran-uthmani").then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
  var S=j.data.surahs,tot=0,J=[],seen={},P=[],mx=0;if(S.length!=114)throw 1;
  var out=S.map(function(s){tot+=s.ayahs.length;var pa=[];var a=s.ayahs.map(function(x,i){if(!seen[x.juz]){seen[x.juz]=1;J.push({j:x.juz,s:s.number,a:x.numberInSurah})}
   pa.push(x.page);if(x.page>mx)mx=x.page;
   var t=x.text;if(s.number!=1&&i==0){var w=t.split(" ");if(w.slice(0,4).map(nz).join(" ")=="بسم الله الرحمن الرحيم")t=w.slice(4).join(" ")}return t});
   P.push(pa);return{n:s.number,t:s.name,r:s.revelationType,a:a}});
  if(tot!=6236||J.length!=30||mx!=604)throw 2;J.sort(function(x,y){return x.j-y.j});
  return idb("put",{s:out,j:J,p:P}).then(function(){Q=out;qj=J;QPg=P;qbuild();qbusy=false;render()})
 }).catch(function(){qbusy=false;qmsg="تعذّر التحميل أو التحقق من النص. تأكد من اتصالك بالإنترنت وحاول مرة أخرى.";render()})}
function mlist(a){var h=ph("المصحف الشريف");
 if(!Q||!QPg){h+='<div class="gd" style="max-width:none"><b>المصحف الشريف</b><div style="margin:8px 0;line-height:1.9">'+(Q&&!QPg?"تحديث نص المصحف ليُعرض بصفحات المصحف (٦٠٤ صفحة). يحتاج اتصالًا بالإنترنت مرة واحدة.":"يُحمَّل نص المصحف (برواية حفص، بالرسم العثماني) مرة واحدة من الإنترنت، ثم يُحفظ في هاتفك ويعمل دون اتصال.")+'</div>'+(qmsg?'<div style="margin:8px 0;color:var(--no)">'+qmsg+'</div>':'')+'<button class="rs" data-ql="1" style="margin:10px 0 0">'+(qbusy?"جارٍ التحميل…":"تحميل المصحف")+'</button></div>';a.innerHTML=h;return}
 if(data.qpos&&Q[data.qpos.s-1])h+='<button class="rs res" data-qo="'+data.qpos.s+':'+data.qpos.a+'"><small>تابع القراءة</small><b translate="no">'+Q[data.qpos.s-1].t+' · الصفحة '+nf(pgOf(data.qpos.s,data.qpos.a))+'</b></button>';
 var bm=data.qbm||[];if(bm.length){h+='<div class="chs" translate="no">';bm.forEach(function(k){var p=k.split(":");if(Q[p[0]-1])h+='<button class="chp" data-qo="'+k+'">🔖 '+Q[p[0]-1].t.replace(/^[^\s]+\s+/,"")+' '+nf(p[1])+'</button>'});h+='</div>'}
 h+='<div class="sw2 sm"><button data-qt="s" class="'+(qtab=="s"?"on":"")+'">السور</button><button data-qt="j" class="'+(qtab=="j"?"on":"")+'">الأجزاء</button></div>';
 if(qtab=="s"){h+='<input class="mi" id="qf" placeholder="ابحث عن سورة" style="width:100%;margin-bottom:10px">';
  Q.forEach(function(s){h+='<div class="sr" data-qo="'+s.n+':1" data-nm="'+nz(s.t)+'"><span class="no">'+nf(s.n)+'</span><div><b translate="no">'+s.t+'</b><small>'+(s.r=="Meccan"?"مكية":"مدنية")+' · '+nf(s.a.length)+' آية</small></div></div>'})}
 else qj.forEach(function(x){h+='<div class="sr" data-qo="'+x.s+':'+x.a+'"><span class="no">'+nf(x.j)+'</span><div><b translate="no">الجزء '+JN[x.j-1]+'</b><small translate="no">'+Q[x.s-1].t+'</small></div></div>'});
 a.innerHTML=h;window.scrollTo(0,0);var f=document.getElementById("qf");
 if(f)f.oninput=function(){var v=nz(f.value.trim());a.querySelectorAll(".sr").forEach(function(r){r.style.display=!v||r.dataset.nm.indexOf(v)>=0?"":"none"})}}

function qpgGo(d){var n=Math.max(1,Math.min(604,qpg+d));if(n==qpg)return;qpg=n;qa=0;qsel=0;qjmp=false;render();window.scrollTo(0,0)}
function qpos(){}
function qpick(n){qsel=n;document.querySelectorAll(".ay.sel").forEach(function(x){x.classList.remove("sel")});var el=document.querySelector('.ay[data-s="'+qs+'"][data-ay="'+n+'"]');if(el)el.classList.add("sel");data.qpos={s:qs,a:n};save();qbar()}
var tsx=0,tsy=0;
document.addEventListener("touchstart",function(e){var t=e.touches[0];tsx=t.clientX;tsy=t.clientY},{passive:true});
document.addEventListener("touchend",function(e){var t=e.changedTouches[0],dx=t.clientX-tsx,dy=t.clientY-tsy;
 if(Math.abs(dx)<55||Math.abs(dx)<Math.abs(dy)*1.5)return;
 if(view==6&&e.target.closest(".strand"))tpTap();
 else if(view==8&&(data.qmode||0)==1&&e.target.closest(".bkc"))flip(dx>0?1:-1)},{passive:true});
/* ---- language ---- */
var DE=["Friday","Saturday","Sunday","Monday","Tuesday","Wednesday","Thursday"];
var DEED={"الفرائض بتكبيرة الإحرام":"Fard prayers (with opening takbir)","النوافل":"Voluntary prayers","جزء من القرآن":"A juz of Quran","أذكار الصباح كاملة":"Morning adhkar","أذكار المساء كاملة":"Evening adhkar","غض البصر كاملًا":"Lowering the gaze","تقبيل يد الأم والأب":"Kissing parents' hands","طلب الدعاء والرضا منهما":"Asking parents for dua and approval","مرة خدمة الوالدة":"Serving mother","مرة خدمة الوالد":"Serving father","مرة صلة الرحم أسبوعيًا":"Kin ties (weekly)","صيام يومين من الأسبوع":"Fasting 2 days a week","حسن الخلق مع الأشقاء":"Good manners with siblings","قيام ٣ ليالٍ من الأسبوع بجزء":"Night prayer 3 nights a week (a juz)","الخدمة الذاتية":"Self-service"};
var EN={"مسك":"Misk","اليوم":"Today","الأسبوع":"Week","السبحة":"Tasbih","المصحف":"Quran","الأذكار":"Adhkar","الأشهر":"Months",
"مشاركة التطبيق":"Share app","نسخ الرابط":"Copy link","تعديل الأعمال":"Edit deeds","سجل الأشهر":"Months log","تغيير الاسم":"Change name","الوضع الليلي / النهاري":"Dark / Light mode","تثبيت التطبيق":"Install app","تثبيت":"Install","ثبّت التطبيق على هاتفك لتفتحه كأي تطبيق":"Install the app on your phone to open it like any app","تم نسخ الرابط":"Link copied","تم تثبيت التطبيق":"App installed","اضغط زر المشاركة في Safari ثم «إضافة إلى الشاشة الرئيسية»":"Tap Share in Safari, then “Add to Home Screen”","من قائمة المتصفح ⋮ اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»":"From the browser menu ⋮ choose “Install app” or “Add to Home Screen”",
"السلام عليكم ورحمة الله وبركاته":"Assalamu alaikum wa rahmatullahi wa barakatuh","اكتب اسمك للبدء":"Enter your name to begin","اكتب اسمك هنا":"Your name here","ابدأ":"Start",
"→ الأسبوع السابق":"← Previous week","التالي ←":"Next week →","العودة لهذا الأسبوع":"Back to this week","إنهاء الأسبوع وعرض التقرير":"Finish week & view report","العمل":"Deed","الإنجاز":"Progress",
"تقرير الأسبوع":"Weekly report","عرض صورة إنجازي ومشاركتها":"View & share my achievement image","عرض سجل الأشهر":"View months log","ما شاء الله! لا يوجد عمل مقصّر فيه":"Masha'Allah! No neglected deed","صورة إنجازك هذا الأسبوع":"Your achievement this week","مشاركة":"Share","إغلاق":"Close","اضغط مطولًا على الصورة لحفظها":"Long-press the image to save it",
"اكتمل الشهر (٤ أسابيع)":"Month complete (4 weeks)","اختر ما تريد:":"Choose:","حذف سجلات الشهر الماضي وبدء شهر جديد":"Delete last month's records & start a new month","بدء شهر جديد مع الاحتفاظ بالسجل":"Start a new month, keep the records","اضغط مرة أخرى للتأكيد":"Tap again to confirm","اضغط مرة أخرى للحذف":"Tap again to delete","حذف هذا الشهر":"Delete this month","التقويم:":"Calendar:","ميلادي":"Gregorian","هجري":"Hijri","الحالي":"Current","سابق":"Earlier","لا توجد بيانات بعد. ابدأ من شاشة «اليوم».":"No data yet. Start from “Today”.","يبدأ كل شهر جديد تلقائيًا فارغًا، وتبقى الأشهر السابقة هنا.":"Each new month starts empty; previous months stay here.",
"عدّل أسماء الأعمال أو احذفها أو أضف عملًا جديدًا (✓/✗). بياناتك السابقة لا تُحذف.":"Rename or delete deeds, or add a new one (✓/✗). Your past data is kept.","حذف":"Delete","عمل جديد":"New deed","إضافة":"Add","استعادة الأعمال الأصلية":"Restore default deeds","رجوع":"Back","تم التسجيل في جدولك ✓":"Added to your tracker ✓","هذا العمل غير موجود في جدولك":"This deed is not in your tracker",
"أذكار الصباح":"Morning adhkar","أذكار المساء":"Evening adhkar","أذكار بعد الصلاة":"After-prayer adhkar","أذكار الاستيقاظ":"Waking-up adhkar","أذكار النوم":"Sleep adhkar","أذكار الخروج من المنزل":"Leaving-home adhkar","إجمالي الأذكار":"Total","عدد مرات الذكر":"Repetitions","السابق":"Previous","التالي":"Next","أو اكتب ذكرك الخاص":"Or type your own dhikr","تصفير":"Reset","اضغط مرة أخرى للتصفير":"Tap again to reset","العدّاد":"Counter","السبحة العادية":"Classic beads",
"المصحف الشريف":"The Noble Quran","تحميل المصحف":"Download the Quran","تابع القراءة":"Continue reading","السور":"Surahs","الأجزاء":"Juz","ابحث عن سورة":"Search a surah","جارٍ التحميل…":"Downloading…","→ الصفحة السابقة":"← Previous page","الصفحة التالية ←":"Next page →","انتقال":"Go","🔖 علامة":"🔖 Bookmark","إزالة العلامة":"Remove bookmark","✓ ورد اليوم":"✓ Today's reading",
"يُحمَّل نص المصحف (برواية حفص، بالرسم العثماني) مرة واحدة من الإنترنت، ثم يُحفظ في هاتفك ويعمل دون اتصال.":"The Quran text (Hafs, Uthmani script) is downloaded once, saved on your phone, and works offline.","تحديث نص المصحف ليُعرض بصفحات المصحف (٦٠٤ صفحة). يحتاج اتصالًا بالإنترنت مرة واحدة.":"Update the Quran text to show Mushaf pages (604 pages). Needs internet once.","تعذّر التحميل أو التحقق من النص. تأكد من اتصالك بالإنترنت وحاول مرة أخرى.":"Download or verification failed. Check your internet and try again."};
for(var dk0 in DEED)EN[dk0]=DEED[dk0];
var WL=[["الأسبوع ","Week "],["الجزء ","Juz "],["الدورات: ","Rounds: "],["الدورة ","Round "],[" من "," of "],[" أذكار"," adhkar"],[" آية"," ayahs"],["الصفحة ","Page "],["مكية","Meccan"],["مدنية","Medinan"],["الأيام المسجلة: ","Days logged: "],["متوسط الإنجاز: ","Average: "],["أفضل يوم: ","Best day: "],["أكثر عمل تقصيرًا: ","Most neglected: "],[" يومًا مسجلًا"," days logged"],["ما شاء الله","Masha'Allah"],["أهلًا ","Welcome, "],["تسجيل «","Log «"],["» في جدولي اليوم","» in my tracker today"],["٪","%"]];
Object.keys(DEED).forEach(function(k){WL.unshift([k,DEED[k]])});
function tx(s){if(LANG!="en")return s;var t=s.trim();if(!t)return s;var e=EN[t];if(e!==undefined)return s.replace(t,e);
 if(!/[\u0600-\u06FF٪]/.test(s))return s;var r=s;
 DAYS.forEach(function(d,i){r=r.split(d).join(DE[i])});WL.forEach(function(p){r=r.split(p[0]).join(p[1])});
 return r.replace(/[٠-٩]/g,function(c){return "٠١٢٣٤٥٦٧٨٩".indexOf(c)}).replace(/\b1 (days|ayahs)\b/g,function(m,w){return "1 "+w.slice(0,-1)})}
function xt(n){var p=n.parentNode;if(p&&p.closest&&p.closest('[translate="no"],script,style'))return;
 if(LANG=="en"){var o=n.__ar;if(o===undefined||n.nodeValue!==n.__en)o=n.nodeValue;var t=tx(o);if(p&&p.matches&&p.matches(".days button"))t=t.slice(0,3);if(t!==o){n.__ar=o;n.__en=t;n.nodeValue=t}}
 else if(n.__ar!==undefined){n.nodeValue=n.__ar;delete n.__ar;delete n.__en}}
function xl(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n,a=[];while(n=w.nextNode())a.push(n);a.forEach(xt);
 if(root.querySelectorAll)root.querySelectorAll("[placeholder]").forEach(function(e){if(e.__ph===undefined)e.__ph=e.getAttribute("placeholder");e.setAttribute("placeholder",LANG=="en"?tx(e.__ph):e.__ph)})}
function setLang(l,init){LANG=l;data.lang=l;if(!init)save();var d=document.documentElement;d.lang=l;d.dir=l=="en"?"ltr":"rtl";document.title=l=="en"?"Misk":"مسك";
 var m=document.getElementById("mll")||document.getElementById("ml");if(m)m.textContent=l=="en"?"العربية":"English";
 if(!EN_OBS){EN_OBS=new MutationObserver(function(ms){if(LANG!="en")return;ms.forEach(function(x){x.addedNodes.forEach(function(nd){if(nd.nodeType==1)xl(nd);else if(nd.nodeType==3)xt(nd)})})});EN_OBS.observe(document.body,{childList:true,subtree:true})}
 xl(document.body);if(!init){render();hi()}}
/* ===== v3: palettes, mushaf modes, year ===== */
var PAL=[{n:"ذهبي",c:"#f6dd8e",a:"#e0b050",b:"#9a6d1c",d:"#0b1530",e:"#1d3563"},{n:"زيتوني",c:"#d3e6c8",a:"#9dbf8e",b:"#5e8556",d:"#0f1f17",e:"#1c3a2b"},{n:"أزرق",c:"#d6e8f7",a:"#8fb9e0",b:"#4f7fae",d:"#0c1626",e:"#1b3552"},{n:"رملي",c:"#f1e6d2",a:"#d6c3a0",b:"#9b8760",d:"#1a1712",e:"#3a3226"},{n:"بنفسجي",c:"#e6def6",a:"#b1a3dd",b:"#7567a8",d:"#14112a",e:"#2b2552"},{n:"وردي",c:"#f7ded5",a:"#dba596",b:"#a86f60",d:"#231416",e:"#44262c"}];
function pal(){return PAL[data.tstyle||0]||PAL[0]}
function tsvg(n){var P=pal(),t="",i;
 for(i=0;i<60;i++){var an=i*6*Math.PI/180,r1=i%5==0?122:126,x1=150+r1*Math.sin(an),y1=150-r1*Math.cos(an),x2=150+133*Math.sin(an),y2=150-133*Math.cos(an);
  t+='<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" stroke="url(#gg)" stroke-width="'+(i%5==0?2.4:1)+'" opacity=".7"/>'}
 return '<svg viewBox="0 0 300 300" class="tsv"><defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+P.c+'"/><stop offset=".45" stop-color="'+P.a+'"/><stop offset=".8" stop-color="'+P.b+'"/><stop offset="1" stop-color="'+P.a+'"/></linearGradient><radialGradient id="gf" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="'+P.e+'"/><stop offset="1" stop-color="'+P.d+'"/></radialGradient></defs><circle cx="150" cy="150" r="147" fill="url(#gg)"/><circle cx="150" cy="150" r="140" fill="'+P.d+'"/>'+t+'<circle cx="150" cy="150" r="108" fill="none" stroke="rgba(255,255,255,.09)" stroke-width="13"/><circle id="tpa" cx="150" cy="150" r="108" fill="none" stroke="url(#gg)" stroke-width="13" stroke-linecap="round" stroke-dasharray="'+(tfr(n)*678.6).toFixed(1)+' 678.6" transform="rotate(-90 150 150)"/><circle cx="150" cy="150" r="84" fill="url(#gf)" stroke="url(#gg)" stroke-width="2.5"/><text id="tpn" x="150" y="172" text-anchor="middle" font-size="'+(String(n).length>4?44:60)+'" font-weight="700" fill="'+P.c+'" font-family="system-ui,Arial">'+nf(n)+'</text></svg>'}
function tsb(a){var n=tcount(),m=data.tmode||0,labs=TP.concat(data.tl||[]),P=pal();
 var h=ph("السبحة")+'<div class="tsw"><button data-tmo="0" class="'+(m==0?"on":"")+'">العدّاد</button><button data-tmo="1" class="'+(m==1?"on":"")+'">السبحة العادية</button></div>';
 h+='<div class="tpl"><small>اللون</small>'+PAL.map(function(p,i){return '<button class="dot'+((data.tstyle||0)==i?" on":"")+'" data-ts="'+i+'" aria-label="'+p.n+'" style="background:linear-gradient(135deg,'+p.c+','+p.a+' 55%,'+p.b+')"></button>'}).join("")+'</div>';
 h+='<div class="tdh" translate="no">'+esc(tlab)+'</div><div class="chs sc2" translate="no">';
 labs.forEach(function(l,i){h+='<button class="chp'+(l==tlab?" on":"")+'" data-tl="'+i+'">'+esc(l)+'</button>'});
 h+='</div><div class="cus"><input class="mi" id="tc" maxlength="40" placeholder="أو اكتب ذكرك الخاص"><button id="tcb">إضافة</button></div>';
 h+='<div class="tsa" style="--b1:'+P.c+';--b2:'+P.a+';--b3:'+P.b+';--b4:'+P.d+'">'+(m==0?'<div class="tp" data-tp="1" id="tpb">'+tsvg(n)+'</div>':strand(n))+'</div>';
 h+='<div class="tinf" id="tinf">'+tinf(n)+'</div><div class="tgs">'+[33,99,100].map(function(v){return '<button class="chp'+(tgt==v?" on":"")+'" data-tt="'+v+'">'+nf(v)+'</button>'}).join("")+'</div>';
 h+='<button class="rs'+(armed=="ts"?" c":"")+'" data-tz="1">'+(armed=="ts"?"اضغط مرة أخرى للتصفير":"تصفير")+'</button>';
 a.innerHTML=h;window.scrollTo(0,0)}
var bkBusy=false,qio=null,scrT=0;

function pageHtml(p){var L=PG[p]||[],fs=data.qf||24,bm=data.qbm||[],f=L[0]||[1,1],names=[],run="",body="";
 L.forEach(function(x){var nm=Q[x[0]-1].t;if(names.indexOf(nm)<0)names.push(nm)});
 function flush(){if(run){body+='<p class="qt">'+run+'</p>';run=""}}
 L.forEach(function(x){var s=x[0],i=x[1],S=Q[s-1];
  if(i==1){flush();body+='<div class="sbn">'+S.t+'</div>';if(s!=1&&s!=9)body+='<div class="bsm">'+esc(Q[0].a[0].trim())+'</div>'}
  run+='<span class="ay'+(qs==s&&qsel==i?" sel":"")+(bm.indexOf(s+":"+i)>=0?" bm":"")+'" data-s="'+s+'" data-ay="'+i+'">'+esc(S.a[i-1])+' <i class="an">﴿'+nf(i)+'﴾</i></span> '});
 flush();
 return '<div class="mp" data-pg="'+p+'"><div class="mpi"><div class="mph" translate="no"><span>الجزء '+JN[juzOf(f[0],f[1])-1]+'</span><span>'+names.join(" · ")+'</span></div><div class="mpb" translate="no" style="font-size:'+fs+'px">'+body+'</div><div class="mpf"><span class="pn" data-qj="1">'+nf(p)+'</span></div></div></div>'}
function fillPg(el){if(el.dataset.f)return;var p=+el.dataset.p,bh=el.offsetHeight;el.innerHTML=pageHtml(p);el.dataset.f=1;el.style.minHeight="0";var ah=el.offsetHeight;if(el.getBoundingClientRect().bottom<=0&&ah!==bh)window.scrollBy(0,ah-bh)}
function rdr(a){if(!Q||!QPg){view=7;mlist(a);return}
 if(qa){qpg=pgOf(qs,qa);if(qa>1)qsel=qa;qa=0}
 qpg=Math.max(1,Math.min(604,qpg));data.qpg=qpg;var md=data.qmode||0,f=(PG[qpg]||[[1,1]])[0];data.qpos={s:f[0],a:f[1]};save();
 var h='<div class="stk"><div class="ph"><button data-pb="1"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><b id="rt" translate="no">'+Q[f[0]-1].t+'</b><span><button data-rm="1">'+(md?"↕":"📖")+'</button><button data-fs="-1">أ−</button><button data-fs="1">أ+</button></span></div>'+(qjmp?'<div class="jmp"><input class="mi" id="qjv" type="number" min="1" max="604" value="'+qpg+'"><button class="chp" data-qjg="1">انتقال</button></div>':'')+'</div>';
 if(md==0){h+='<div id="scr">';for(var p=1;p<=604;p++)h+='<div class="ph0" data-p="'+p+'"></div>';h+='</div>';a.innerHTML=h;
  if(qio)qio.disconnect();
  var tg=a.querySelector('.ph0[data-p="'+qpg+'"]');[qpg-1,qpg,qpg+1].forEach(function(q){var el=a.querySelector('.ph0[data-p="'+q+'"]');if(el)fillPg(el)});
  qio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)fillPg(e.target)})},{rootMargin:"1400px 0px"});
  a.querySelectorAll(".ph0").forEach(function(x){qio.observe(x)});
  if(tg)tg.scrollIntoView({block:"start"})}
 else{h+='<div class="bkc" id="bkc"><div>'+pageHtml(qpg)+'</div></div><div class="mnv"><button class="chp" data-qg="-1">الصفحة السابقة</button><button class="chp" data-qg="1">الصفحة التالية</button></div>';a.innerHTML=h;window.scrollTo(0,0)}
 var qb=document.getElementById("qbar");if(qb)qb.style.display="none"}
function flip(dir){var n=qpg+dir;if(n<1||n>604||bkBusy)return;var c=document.getElementById("bkc");if(!c)return;bkBusy=true;
 var cur=pageHtml(qpg),nx=pageHtml(n);
 c.innerHTML='<div>'+(dir>0?nx:cur)+'</div><div class="bkf"><div>'+(dir>0?cur:nx)+'</div><div class="bfb"></div></div>';
 var fl=c.querySelector(".bkf");fl.style.transform=dir>0?"rotateY(0deg)":"rotateY(180deg)";void fl.offsetWidth;
 fl.style.transform=dir>0?"rotateY(180deg)":"rotateY(0deg)";
 setTimeout(function(){qpg=n;qsel=0;qa=0;qjmp=false;bkBusy=false;render();window.scrollTo(0,0)},780)}
window.addEventListener("scroll",function(){if(view!=8||(data.qmode||0)!=0||scrT)return;scrT=requestAnimationFrame(function(){scrT=0;
 var el=document.elementFromPoint(innerWidth/2,innerHeight*.55),mp=el&&el.closest&&el.closest(".mp"),h0=el&&el.closest&&el.closest(".ph0");var p=mp?+mp.dataset.pg:(h0?+h0.dataset.p:0);
 if(p&&p!=qpg){qpg=p;data.qpg=p;var f=(PG[p]||[])[0];if(f){data.qpos={s:f[0],a:f[1]};var t=document.getElementById("rt");if(t)t.textContent=Q[f[0]-1].t}save()}})},{passive:true});
var yrSel=new Date().getFullYear();
function seg3(){return '<div class="tsw sm3">'+[[1,"اليوم"],[2,"الأسابيع"],[3,"الأشهر"],[9,"السنة"]].map(function(x){return '<button data-sv="'+x[0]+'" class="'+(view==x[0]?"on":"")+'">'+x[1]+'</button>'}).join("")+'</div>'}
function yrv(a){var h=seg3(),ms=[],i,dn=0,sm=0;for(i=0;i<12;i++)ms.push({s:0,n:0});
 Object.keys(data.d).forEach(function(k){if(+k.slice(0,4)!=yrSel)return;var m=+k.slice(5,7)-1,p=pct(k);ms[m].s+=p;ms[m].n++;dn++;sm+=p});
 h+='<div class="wn"><button data-yn="-1">→ السنة السابقة</button><span>'+nf(yrSel)+'</span><button data-yn="1">السنة التالية ←</button></div><div class="yc" translate="no">';
 var best=-1,bv=-1;
 ms.forEach(function(x,i){var v=x.n?Math.round(x.s/x.n):0;if(x.n&&v>bv){bv=v;best=i}
  h+='<div class="yb"><em>'+(x.n?nf(v):"")+'</em><u style="height:'+Math.max(v,0)*.78+'%"></u><span>'+new Date(yrSel,i,1).toLocaleDateString(LANG,{month:"short"})+'</span></div>'});
 h+='</div><div class="gd" style="max-width:none"><b>ملخص السنة</b><ul><li>الأيام المسجلة: '+nf(dn)+'</li><li>متوسط الإنجاز: '+nf(dn?Math.round(sm/dn):0)+'٪</li>'+(best>=0?'<li>أفضل شهر: '+new Date(yrSel,best,1).toLocaleDateString(LANG,{month:"long"})+' ('+nf(bv)+'٪)</li>':'')+'</ul></div>';
 a.innerHTML=h}
Object.assign(EN,{"خطوةٌ كل يوم نحو الله":"A step every day toward Allah","الأسابيع":"Weeks","السنة":"Year","اللون":"Color","→ السنة السابقة":"← Previous year","السنة التالية ←":"Next year →","ملخص السنة":"Year summary","↕ تمرير الصفحات":"↕ Scroll pages","📖 كتاب":"📖 Book","الصفحة السابقة":"Previous page","الصفحة التالية":"Next page"});
WL.unshift(["أفضل شهر: ","Best month: "]);
