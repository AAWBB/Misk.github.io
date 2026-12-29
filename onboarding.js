/* خطوات البداية: اللغة ثم الدخول ثم الموقع */
var LANGS=[["ar","العربية"],["en","English"],["zh","中文"],["hi","हिन्दी"],["es","Español"],["fr","Français"],["bn","বাংলা"],["pt","Português"],["ur","اردو"],["id","Indonesia"]];
var TRK=["أهلًا بك في مسك","إنشاء حساب بالبريد الإلكتروني","تسجيل الدخول","المتابعة كضيف","أو","ابدأ","الرئيسية","الجدول","السبحة","المصحف","الأذكار","الفجر","الظهر","العصر","المغرب","العشاء","موعد الأذان","اختر موقعك","استخدم موقعي","ابحث عن مدينة","بحث","تخطَّ الآن","متابعة","طريقة الحساب","التاريخ الهجري"];
var TR={
zh:"欢迎使用 Misk|使用邮箱注册|登录|以访客身份继续|或|开始|首页|记录|念珠|古兰经|记主词|晨礼|晌礼|晡礼|昏礼|宵礼|宣礼时间|选择位置|使用我的位置|搜索城市|搜索|暂时跳过|继续|计算方法|伊历日期",
hi:"Misk में आपका स्वागत है|ईमेल से खाता बनाएँ|लॉग इन|अतिथि के रूप में जारी रखें|या|शुरू करें|होम|ट्रैकर|तस्बीह|क़ुरआन|अज़कार|फ़ज्र|ज़ुहर|अस्र|मग़रिब|इशा|अज़ान का समय|अपना स्थान चुनें|मेरा स्थान उपयोग करें|शहर खोजें|खोजें|अभी छोड़ें|जारी रखें|गणना विधि|हिजरी तारीख",
es:"Bienvenido a Misk|Crear cuenta con correo|Iniciar sesión|Continuar como invitado|o|Empezar|Inicio|Registro|Tasbih|Corán|Adhkar|Fayr|Dhuhr|Asr|Magrib|Isha|Hora del adhan|Elige tu ubicación|Usar mi ubicación|Buscar ciudad|Buscar|Omitir por ahora|Continuar|Método de cálculo|Fecha hégira",
fr:"Bienvenue sur Misk|Créer un compte par e-mail|Se connecter|Continuer en invité|ou|Commencer|Accueil|Suivi|Tasbih|Coran|Adhkar|Fajr|Dhouhr|Asr|Maghrib|Icha|Heure de l’adhan|Choisissez votre lieu|Utiliser ma position|Chercher une ville|Chercher|Passer|Continuer|Méthode de calcul|Date hégirienne",
bn:"Misk-এ স্বাগতম|ইমেইল দিয়ে অ্যাকাউন্ট খুলুন|লগ ইন|অতিথি হিসেবে চালিয়ে যান|অথবা|শুরু করুন|হোম|ট্র্যাকার|তাসবিহ|কুরআন|আযকার|ফজর|যোহর|আসর|মাগরিব|ইশা|আযানের সময়|আপনার অবস্থান বাছুন|আমার অবস্থান ব্যবহার করুন|শহর খুঁজুন|খুঁজুন|এখন বাদ দিন|চালিয়ে যান|হিসাব পদ্ধতি|হিজরি তারিখ",
pt:"Bem-vindo ao Misk|Criar conta com e-mail|Entrar|Continuar como visitante|ou|Começar|Início|Registo|Tasbih|Alcorão|Adhkar|Fajr|Dhuhr|Asr|Maghrib|Isha|Hora do adhan|Escolha o local|Usar a minha localização|Procurar cidade|Procurar|Ignorar por agora|Continuar|Método de cálculo|Data da Hégira",
ur:"Misk میں خوش آمدید|ای میل سے اکاؤنٹ بنائیں|لاگ اِن|مہمان کے طور پر جاری رکھیں|یا|شروع کریں|ہوم|ٹریکر|تسبیح|قرآن|اذکار|فجر|ظہر|عصر|مغرب|عشاء|اذان کا وقت|اپنا مقام منتخب کریں|میرا مقام استعمال کریں|شہر تلاش کریں|تلاش|ابھی چھوڑیں|جاری رکھیں|حساب کا طریقہ|ہجری تاریخ",
id:"Selamat datang di Misk|Buat akun dengan email|Masuk|Lanjut sebagai tamu|atau|Mulai|Beranda|Catatan|Tasbih|Al-Qur’an|Zikir|Subuh|Zuhur|Asar|Magrib|Isya|Waktu azan|Pilih lokasi|Gunakan lokasi saya|Cari kota|Cari|Lewati dulu|Lanjut|Metode perhitungan|Tanggal Hijriah"};
var EXTRA={"اختر موقعك":"Choose your location","استخدم موقعي":"Use my location","ابحث عن مدينة":"Search for a city","تخطَّ الآن":"Skip for now","متابعة":"Continue","طريقة الحساب":"Calculation method","التاريخ الهجري":"Hijri date"};
var TZCC={"Asia/Muscat":"OM","Asia/Riyadh":"SA","Asia/Dubai":"AE","Asia/Qatar":"QA","Asia/Kuwait":"KW","Asia/Bahrain":"BH","Asia/Aden":"YE","Asia/Baghdad":"IQ","Asia/Amman":"JO","Africa/Cairo":"EG","Africa/Algiers":"DZ","Africa/Tunis":"TN","Africa/Casablanca":"MA","Europe/Istanbul":"TR","Asia/Tehran":"IR","Asia/Karachi":"PK","Asia/Kolkata":"IN","Asia/Dhaka":"BD","Asia/Jakarta":"ID","Asia/Kuala_Lumpur":"MY","Europe/Paris":"FR"};
var UL=data.ul||"",obOn=false;
function obDir(){if(UL){var d=document.documentElement;d.lang=UL;d.dir=(UL=="ar"||UL=="ur")?"rtl":"ltr"}}
Object.assign(EN,EXTRA);
if(TR[UL]){TR[UL].split("|").forEach(function(v,i){EN[TRK[i]]=v});data.lang="en";LANG="en"}
var obSet=setLang;setLang=function(l,init){if(!init&&UL!=l&&(l=="ar"||l=="en")){UL=data.ul=l;save()}obSet(l,init);obDir()};
function obShow(h){var w=wl$();document.getElementById("main").style.display="none";document.getElementById("bn").style.display="none";w.style.display="";w.className="wel";w.onclick=null;document.body.classList.add("wl");w.innerHTML='<div class="wc">'+h+'</div>';if(LANG=="en")xl(w);return w}
function drawLang(){var w=obShow('<div class="wt" translate="no">اختر لغتك<br>Choose your language</div><div class="obg" translate="no">'+LANGS.map(function(l){return '<button class="g2'+(UL==l[0]?" on":"")+'" lang="'+l[0]+'" data-ul="'+l[0]+'">'+l[1]+'</button>'}).join("")+'</div>');
 w.onclick=function(e){var b=e.target.closest("[data-ul]");if(!b)return;data.ul=b.dataset.ul;data.lang=data.ul=="ar"?"ar":"en";save();location.reload()}}
function drawLoc(){obOn=true;var w=obShow('<div class="wt">اختر موقعك</div><button class="gb" data-ob="gps">استخدم موقعي</button><input id="obq" placeholder="ابحث عن مدينة"><button class="g2" data-ob="find">بحث</button><div class="amsg" id="obm" aria-live="polite"></div><div class="obg" id="obr" translate="no"></div><button class="gh" data-ob="skip">تخطَّ الآن</button>');
 w.onclick=function(e){var b=e.target.closest("[data-ob],[data-i]");if(!b)return;
  if(b.dataset.ob=="gps")ptGps();
  else if(b.dataset.ob=="skip"){obOn=false;data.skipLoc=1;save();goApp()}
  else if(b.dataset.ob=="find"){var q=document.getElementById("obq").value.trim(),r=document.getElementById("obr");if(q.length<2)return;r.textContent="…";
   fetch("https://geocoding-api.open-meteo.com/v1/search?count=8&language="+(UL=="ar"?"ar":"en")+"&name="+encodeURIComponent(q)).then(function(x){return x.json()}).then(function(j){ptRes=j.results||[];r.innerHTML=ptRes.map(function(c,i){return '<button class="g2" data-i="'+i+'">'+esc(c.name+", "+(c.country||""))+'</button>'}).join("")||"—"}).catch(function(){r.textContent="—";document.getElementById("obm").textContent=UL=="ar"?"تعذّر البحث. تأكد من الإنترنت.":"Search failed. Check your connection."})}
  else if(b.dataset.i)ptPick(+b.dataset.i)}}
function drawConfirm(){var P=data.pt,auto=C2M[P.cc]||"mwl",cur=P.m||auto,n=ptLoc(P.tz),T=ptTimes(n.y,n.m,n.d),
  hj=new Intl.DateTimeFormat((UL||"ar")+"-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).format(new Date(Date.now()+(data.hadj||0)*864e5));
 var w=obShow('<div class="wt" translate="no">'+esc((P.city||"📍")+(P.co?", "+P.co:""))+'</div><div class="ws">طريقة الحساب</div><select id="obs" translate="no">'+Object.keys(PMETH).map(function(k){return '<option value="'+k+'"'+(k==cur?" selected":"")+'>'+(UL=="ar"?PMETH[k].n:PMETH[k].e)+'</option>'}).join("")+'</select><div class="obt">'+PKEYS.map(function(k,i){return '<div><span>'+PNAMES[i]+'</span><b translate="no">'+fm(T[k])+'</b></div>'}).join("")+'</div><div class="ws">التاريخ الهجري</div><div class="obh" translate="no"><button class="g2" data-h="-1">−</button><b>'+hj+'</b><button class="g2" data-h="1">+</button></div><button class="gb" data-h="ok">متابعة</button>');
 document.getElementById("obs").onchange=function(){P.m=this.value==auto?null:this.value;save();drawConfirm()};
 w.onclick=function(e){var b=e.target.closest("[data-h]");if(!b)return;if(b.dataset.h=="ok"){obOn=false;ptSig="";dKey="";goApp();return}data.hadj=Math.max(-2,Math.min(2,(data.hadj||0)+ +b.dataset.h));save();drawConfirm()}}
var obDone=ptDone;ptDone=function(){var P=data.pt;if(P&&!P.cc){P.cc=TZCC[P.tz]||"";save()}if(!obOn)return obDone();if(P&&P.lat!=null)drawConfirm()};
var obRen=ptRender;ptRender=function(){if(!obOn)return obRen();var m=document.getElementById("obm");if(m){m.textContent=ptMsg;if(LANG=="en")xl(m)}};
var obGo=goApp;goApp=function(){if(!data.skipLoc&&!(data.pt&&data.pt.lat!=null))return drawLoc();obGo()};
var obEnter=enter;enter=function(go){if(!data.ul)return drawLang();obEnter(go)};
document.addEventListener("click",function(e){if(e.target.closest("#ml,#mll")){e.stopPropagation();e.preventDefault();drawLang()}},true);
obDir();
