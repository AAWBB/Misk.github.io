/* ===== accounts (email) =====
   لتفعيل حفظ الحساب على السحابة وتزامنه بين الأجهزة: أنشئ مشروع Firebase مجانيًا، فعّل
   Authentication ← Email/Password وأنشئ Firestore، ثم ضع apiKey و projectId هنا.
   قواعد Firestore: match /users/{uid} { allow read, write: if request.auth!=null && request.auth.uid==uid; }
   بدون هذه القيم يُحفظ الحساب على هذا الجهاز فقط. */
var FB={apiKey:"",projectId:""};
function CLOUD(){return !!(FB&&FB.apiKey&&FB.projectId)}
var AK="misk-auth";
function aGet(){try{return JSON.parse(localStorage.getItem(AK)||"null")}catch(e){return null}}
function aSet(o){try{if(o)localStorage.setItem(AK,JSON.stringify(o));else localStorage.removeItem(AK)}catch(e){}}
function cleanData(){var o=JSON.parse(JSON.stringify(data));delete o.auth;delete o.theme;return o}
function fbPost(url,body){return fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error((j.error&&j.error.message)||"ERR");return j})})}
function fbErr(m){m=String(m||"");
 if(m.indexOf("EMAIL_EXISTS")>=0)return "هذا البريد مسجّل مسبقًا، جرّب تسجيل الدخول";
 if(m.indexOf("INVALID_EMAIL")>=0)return "البريد الإلكتروني غير صحيح";
 if(m.indexOf("WEAK_PASSWORD")>=0)return "كلمة المرور ضعيفة (٦ أحرف على الأقل)";
 if(m.indexOf("EMAIL_NOT_FOUND")>=0||m.indexOf("INVALID_PASSWORD")>=0||m.indexOf("INVALID_LOGIN")>=0||m.indexOf("INVALID_CREDENTIAL")>=0)return "البريد أو كلمة المرور غير صحيحة";
 if(m.indexOf("TOO_MANY")>=0)return "محاولات كثيرة، حاول لاحقًا";
 if(m.indexOf("USER_DISABLED")>=0)return "هذا الحساب موقوف";
 if(m.indexOf("OPERATION_NOT_ALLOWED")>=0)return "تسجيل الدخول بالبريد غير مفعّل في إعدادات المشروع";
 if(/fetch|network|Load failed/i.test(m))return "تعذّر الاتصال بالإنترنت";
 return "حدث خطأ، حاول مرة أخرى"}
function fbSign(kind,em,pw){return fbPost("https://identitytoolkit.googleapis.com/v1/accounts:"+(kind=="up"?"signUp":"signInWithPassword")+"?key="+FB.apiKey,{email:em,password:pw,returnSecureToken:true}).then(function(j){var a={uid:j.localId,email:j.email,idToken:j.idToken,refresh:j.refreshToken,exp:Date.now()+(+j.expiresIn-60)*1000};aSet(a);return a})}
function fbTok(){var a=aGet();if(!a)return Promise.reject(new Error("NOAUTH"));if(Date.now()<a.exp)return Promise.resolve(a);
 return fetch("https://securetoken.googleapis.com/v1/token?key="+FB.apiKey,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:"grant_type=refresh_token&refresh_token="+encodeURIComponent(a.refresh)}).then(function(r){return r.json()}).then(function(j){if(!j.id_token)throw new Error("EXPIRED");a.idToken=j.id_token;a.refresh=j.refresh_token;a.exp=Date.now()+(+j.expires_in-60)*1000;aSet(a);return a})}
function fbDoc(a){return "https://firestore.googleapis.com/v1/projects/"+FB.projectId+"/databases/(default)/documents/users/"+a.uid}
function cloudOn(){return CLOUD()&&data.auth&&data.auth.t=="email"&&!data.auth.local&&!!aGet()}
function cloudPull(){return fbTok().then(function(a){return fetch(fbDoc(a),{headers:{Authorization:"Bearer "+a.idToken}}).then(function(r){if(r.status==404)return null;return r.json().then(function(j){if(!r.ok)throw new Error("PULL");try{return JSON.parse(j.fields.json.stringValue)}catch(e){return null}})})})}
function cloudPush(){if(!cloudOn())return Promise.resolve();
 return fbTok().then(function(a){return fetch(fbDoc(a)+"?updateMask.fieldPaths=json&updateMask.fieldPaths=t",{method:"PATCH",headers:{"Content-Type":"application/json",Authorization:"Bearer "+a.idToken},body:JSON.stringify({fields:{json:{stringValue:JSON.stringify(cleanData())},t:{integerValue:String(Date.now())}}})})}).catch(function(){})}
function cloudMerge(){return cloudPull().then(function(rem){
 if(rem&&rem.d){var loc=data,m=Object.assign({},loc,rem);m.d=Object.assign({},loc.d,rem.d);m.auth=loc.auth;if(loc.theme)m.theme=loc.theme;if(!m.name&&loc.name)m.name=loc.name;
  data=m;ITEMS=data.items||DEF;if(!data.cuts||!data.cuts.length)data.cuts=loc.cuts||[];save();if(data.lang&&data.lang!==LANG)setLang(data.lang,true)}
 return cloudPush()})}
function cloudBoot(){if(cloudOn())cloudMerge().then(function(){if(view==10||view==1)render()}).catch(function(){});
 document.addEventListener("visibilitychange",function(){if(document.hidden&&cloudOn()){clearTimeout(pushT);cloudPush()}})}
/* local fallback accounts (device only) */
function hsh(s){try{return crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)).then(function(h){return Array.prototype.map.call(new Uint8Array(h),function(x){return("0"+x.toString(16)).slice(-2)}).join("")})}catch(e){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return Promise.resolve("d"+(h>>>0).toString(16))}}
function lAcc(){try{return JSON.parse(localStorage.getItem("misk-accts")||"{}")}catch(e){return{}}}
function lSignup(em,pw){var A=lAcc();if(A[em])return Promise.reject(new Error("EMAIL_EXISTS"));var salt=Math.random().toString(36).slice(2);return hsh(salt+pw).then(function(h){A[em]={s:salt,h:h};try{localStorage.setItem("misk-accts",JSON.stringify(A))}catch(e){}return{email:em}})}
function lLogin(em,pw){var A=lAcc(),r=A[em];if(!r)return Promise.reject(new Error("INVALID_LOGIN_CREDENTIALS"));return hsh(r.s+pw).then(function(h){if(h!==r.h)throw new Error("INVALID_LOGIN_CREDENTIALS");return{email:em}})}
function setMsg(t,ok){authMsg=t||"";authOk=!!ok;var m=document.getElementById("amsg");if(m){m.textContent=authMsg;m.className="amsg"+(ok?" ok":"")}}
function btnBusy(b){var x=document.getElementById("ago");if(x){x.disabled=b;x.classList.toggle("ld",b)}}
function doAuth(){if(busy)return;var su=stage=="signup",
 em=((document.getElementById("ae")||{}).value||"").trim().toLowerCase(),pw=(document.getElementById("ap")||{}).value||"",nm=((document.getElementById("an")||{}).value||"").trim();
 if(su&&!nm){setMsg("اكتب اسمك");return}
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){setMsg("اكتب بريدًا إلكترونيًا صحيحًا");return}
 if(pw.length<6){setMsg("كلمة المرور ٦ أحرف على الأقل");return}
 busy=true;btnBusy(true);setMsg("");
 var cl=CLOUD(),p=cl?fbSign(su?"up":"in",em,pw):(su?lSignup(em,pw):lLogin(em,pw));
 p.then(function(){data.auth={t:"email",email:em,local:!cl};if(su&&nm)data.name=nm;save();
  if(cl)return su?cloudPush():cloudMerge()})
 .then(function(){busy=false;authMsg="";stage="";editN=false;enter()})
 .catch(function(e){busy=false;btnBusy(false);setMsg(fbErr(e&&e.message))})}
function doReset(){var em=((document.getElementById("ae")||{}).value||"").trim().toLowerCase();
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){setMsg("اكتب بريدك الإلكتروني أولًا");return}
 if(!CLOUD()){setMsg("استعادة كلمة المرور تتطلب تفعيل الحساب السحابي");return}
 fbPost("https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key="+FB.apiKey,{requestType:"PASSWORD_RESET",email:em}).then(function(){setMsg("أرسلنا رابط إعادة تعيين كلمة المرور إلى بريدك",true)}).catch(function(e){setMsg(fbErr(e&&e.message))})}
var soArmed=false;
function accountSheet(){var a=data.auth||{},o=document.createElement("div"),cl=cloudOn();soArmed=false;o.className="sheetbg";
 o.innerHTML='<div class="sheet"><div class="sh-ic"><svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c.8-3.6 3.6-5.4 7-5.4s6.2 1.8 7 5.4"/></svg></div><b>'+esc(a.email||"")+'</b><small>'+(cl?"بياناتك محفوظة في حسابك وتتزامن تلقائيًا.":"الحساب محفوظ على هذا الجهاز فقط.")+'</small>'+(cl?'<button class="sbt" id="acs">مزامنة الآن</button>':'')+'<button class="sbt d" id="aco">تسجيل الخروج</button><button class="sbt o" id="acx">إغلاق</button></div>';
 document.body.appendChild(o);
 o.onclick=function(e){if(e.target===o)o.remove()};
 o.querySelector("#acx").onclick=function(){o.remove()};
 var s=o.querySelector("#acs");if(s)s.onclick=function(){s.disabled=true;cloudMerge().then(function(){toast("تمت المزامنة ✓");o.remove();render()}).catch(function(){s.disabled=false;toast("تعذّرت المزامنة")})};
 var so=o.querySelector("#aco");so.onclick=function(){if(!soArmed){soArmed=true;so.textContent=cl?"اضغط للتأكيد (سيُمسح محتوى هذا الجهاز)":"اضغط مرة أخرى للتأكيد";return}
  var keep={mode:"g",d:{},theme:data.theme,lang:data.lang};aSet(null);
  try{if(cl)localStorage.setItem(KEY,JSON.stringify(keep));else{delete data.auth;localStorage.setItem(KEY,JSON.stringify(data))}}catch(e){}
  location.reload()}}
Object.assign(EN,{"خطوة إلى الله كل يوم":"A step towards Allah every day","أهلًا بك في مسك":"Welcome to Misk","إنشاء حساب بالبريد الإلكتروني":"Create an account with email","تسجيل الدخول":"Sign in","أو":"or","المتابعة كضيف":"Continue as guest","الحساب يحفظ تقدّمك ويعيده إليك على أي جهاز.":"Your account saves your progress on any device.","سيُحفظ حسابك على هذا الجهاز فقط.":"Your account will be saved on this device only.","رجوع":"Back","إنشاء حساب جديد":"Create a new account","الاسم":"Name","البريد الإلكتروني":"Email","كلمة المرور":"Password","إنشاء الحساب":"Create account","دخول":"Sign in","نسيت كلمة المرور؟":"Forgot your password?","لديّ حساب بالفعل":"I already have an account","ليس لديك حساب؟ أنشئ حسابًا":"No account? Create one","السلام عليكم ورحمة الله وبركاته":"Peace be upon you","اكتب اسمك للبدء":"Enter your name to start","اكتب اسمك هنا":"Your name here","ابدأ":"Start",
 "التقويم":"Calendar","مواقيت الصلاة":"Prayer times","تعديل الأعمال":"Edit deeds","حسابي":"My account","تغيير الاسم":"Change name","مشاركة التطبيق":"Share app","نسخ الرابط":"Copy link","تثبيت التطبيق":"Install app","اليوم":"Today","ميلادي":"Gregorian","هجري":"Hijri","مناسبة":"Occasion","الأيام البيض":"White days","إنجاز اليوم":"Day progress",
 "السبحة":"Tasbih","المصحف":"Quran","الأذكار":"Adhkar","الرئيسية":"Home","الجدول":"Tracker","ساعة":"hr","دقيقة":"min","ثانية":"sec","موعد الأذان":"Adhan at","مزامنة الآن":"Sync now","تسجيل الخروج":"Sign out","إغلاق":"Close"});


