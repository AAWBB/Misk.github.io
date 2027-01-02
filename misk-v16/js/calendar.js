/* ===== calendar (Gregorian + Hijri) ===== */
function L2(a,e){return LANG=="en"?e:a}
var kM="g",kA=new Date(),kSel=dk(new Date());
var HMN=["محرم","صفر","ربيع الأول","ربيع الآخر","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"],
 HME=["Muharram","Safar","Rabi' I","Rabi' II","Jumada I","Jumada II","Rajab","Sha'ban","Ramadan","Shawwal","Dhu al-Qi'dah","Dhu al-Hijjah"],
 HMS=["محرم","صفر","ربيع١","ربيع٢","جمادى١","جمادى٢","رجب","شعبان","رمضان","شوال","القعدة","الحجة"],
 HMSE=["Muh","Saf","RbI","RbII","JmI","JmII","Raj","Sha","Ram","Shw","DhQ","DhH"];
var hjF=null,hjC={};
function hj(t){var k=t.getFullYear()*10000+t.getMonth()*100+t.getDate()+"|"+(data.hadj||0);if(hjC[k])return hjC[k];
 var r={y:0,m:1,d:1};
 try{if(!hjF)hjF=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{day:"numeric",month:"numeric",year:"numeric"});
  var u=new Date(t.getFullYear(),t.getMonth(),t.getDate(),12);u=new Date(u.getTime()+(data.hadj||0)*864e5);
  hjF.formatToParts(u).forEach(function(p){if(p.type=="day")r.d=+p.value;else if(p.type=="month")r.m=+p.value;else if(p.type=="year")r.y=+p.value})}catch(e){}
 return hjC[k]=r}
function hjN(m){return LANG=="en"?HME[m-1]:HMN[m-1]}
function gLoc(){return LANG=="en"?"en-GB":"ar"}
function gMon(t,w){try{return t.toLocaleDateString(gLoc(),{month:w||"long",calendar:"gregory"})}catch(e){return ""}}
function kHjLen(s){for(var i=29;i<=30;i++){if(hj(addD(s,i)).d==1)return i}return 30}
function kMonth(){var s,n,ti,sub;
 if(kM=="g"){var y=kA.getFullYear(),m=kA.getMonth();s=new Date(y,m,1);n=new Date(y,m+1,0).getDate();
  var a=hj(s),b=hj(new Date(y,m,n));
  ti=nf(gMon(s)+" "+y);
  sub=a.m==b.m?hjN(a.m)+" "+nf(a.y):hjN(a.m)+(a.y!=b.y?" "+nf(a.y):"")+" – "+hjN(b.m)+" "+nf(b.y);
  sub+=L2(" هـ"," AH")}
 else{var h0=hj(kA);s=addD(kA,-(h0.d-1));n=kHjLen(s);
  ti=hjN(h0.m)+" "+nf(h0.y)+L2(" هـ"," AH");
  var e=addD(s,n-1);sub=gMon(s)==gMon(e)?nf(gMon(s)+" "+s.getFullYear()):nf(gMon(s)+(s.getFullYear()!=e.getFullYear()?" "+s.getFullYear():"")+" – "+gMon(e)+" "+e.getFullYear());
  sub+=L2(" م"," CE")}
 return{s:s,n:n,ti:ti,sub:sub}}
function kNav(n){if(kM=="g")kA=new Date(kA.getFullYear(),kA.getMonth()+n,1);
 else{var a=hj(kA),s=addD(kA,-(a.d-1));kA=n>0?addD(s,kHjLen(s)):addD(s,-1)}
 render()}
function kEv(t){var h=hj(t),o=[],m=h.m,d=h.d,w=t.getDay();
 if(m==1&&d==1)o.push([L2("رأس السنة الهجرية","Islamic New Year"),1]);
 if(m==1&&d==9)o.push([L2("تاسوعاء — يُستحب صيامه","Tasu'a — fasting recommended"),1]);
 if(m==1&&d==10)o.push([L2("يوم عاشوراء — يُستحب صيامه","Ashura — fasting recommended"),1]);
 if(m==9&&d==1)o.push([L2("أول أيام شهر رمضان","First day of Ramadan"),1]);
 if(m==9&&d>=21)o.push([L2("من العشر الأواخر — تحرَّ ليلة القدر","Last ten days — seek Laylat al-Qadr"),0]);
 if(m==10&&d==1)o.push([L2("عيد الفطر المبارك","Eid al-Fitr"),1]);
 if(m==12&&d<=9)o.push([L2("من أيام عشر ذي الحجة","Among the ten days of Dhul-Hijjah"),0]);
 if(m==12&&d==9)o.push([L2("يوم عرفة — يُستحب صيامه لغير الحاج","Day of Arafah — fasting recommended"),1]);
 if(m==12&&d==10)o.push([L2("عيد الأضحى المبارك","Eid al-Adha"),1]);
 if(m==12&&d>=11&&d<=13)o.push([L2("من أيام التشريق","Days of Tashreeq"),1]);
 if(d>=13&&d<=15&&m!=9)o.push([L2("من الأيام البيض — يُستحب صيامها","White days — fasting recommended"),0]);
 if((w==1||w==4)&&m!=9)o.push([w==1?L2("الإثنين — يُستحب صيامه","Monday — fasting recommended"):L2("الخميس — يُستحب صيامه","Thursday — fasting recommended"),0]);
 if(w==5)o.push([L2("يوم الجمعة","Friday"),0]);
 return o}
function openCal(){kA=new Date();kSel=dk(kA);view=12;render();window.scrollTo(0,0)}
function kGo(){var t=pd(kSel);wo=Math.round((fri(t)-fri(today))/6048e5);day=(t.getDay()+2)%7;view=1;render();window.scrollTo(0,0)}
function calv(a){
 var M=kMonth(),en=LANG=="en",h=ph("التقويم",'<button class="chp" data-kt="1">اليوم</button>'),tk=dk(new Date()),evs=[],
  CH='<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',CH2='<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>';
 h+='<div class="kl-seg"><button data-km="g" class="'+(kM=="g"?"on":"")+'">ميلادي</button><button data-km="h" class="'+(kM=="h"?"on":"")+'">هجري</button></div>';
 h+='<div class="kl-card"><div class="kl-nav"><button data-kn="-1" aria-label="previous">'+CH+'</button><div class="kl-t" translate="no"><b>'+M.ti+'</b><small>'+M.sub+'</small></div><button data-kn="1" aria-label="next">'+CH2+'</button></div>';
 var WD=en?["Sat","Sun","Mon","Tue","Wed","Thu","Fri"]:["سبت","أحد","إثنين","ثلاثاء","أربعاء","خميس","جمعة"];
 h+='<div class="kl-w" translate="no">'+WD.map(function(x,i){return '<span'+(i==6?' class="fr"':'')+'>'+x+'</span>'}).join("")+'</div><div class="kl-g">';
 for(var i=0,off=(M.s.getDay()+1)%7;i<off;i++)h+='<i></i>';
 for(var d=0;d<M.n;d++){var t=addD(M.s,d),k=dk(t),hh=hj(t),ev=kEv(t),big=ev.filter(function(x){return x[1]}),wh=hh.d>=13&&hh.d<=15&&hh.m!=9,
   p1=kM=="g"?nf(t.getDate()):nf(hh.d),
   p2=kM=="g"?(hh.d==1?(en?HMSE:HMS)[hh.m-1]:nf(hh.d)):(t.getDate()==1?gMon(t,"short"):nf(t.getDate())),
   pc=data.d[k]?pct(k):null;
  h+='<button class="kl-d'+(k==tk?" td":"")+(k==kSel?" sel":"")+(t.getDay()==5?" fr":"")+'" data-kd="'+k+'" translate="no"><b>'+p1+'</b><small>'+p2+'</small>'+(big.length?'<u class="e1"></u>':wh?'<u class="e2"></u>':'')+(pc!=null?'<i style="width:'+Math.max(8,pc*.6)+'%"></i>':'')+'</button>';
  if(big.length)evs.push([t,hh,big])}
 h+='</div></div>';
 h+='<div class="kl-lg"><span><u class="e1"></u>مناسبة</span><span><u class="e2"></u>الأيام البيض</span><span><i></i>إنجاز اليوم</span></div>';
 var st=pd(kSel),hs=hj(st),ev2=kEv(st),pc2=data.d[kSel]?pct(kSel):null;
 h+='<div class="kl-sel"><div class="kl-sd" translate="no"><b>'+nf(st.toLocaleDateString(gLoc(),{weekday:"long",day:"numeric",month:"long",year:"numeric",calendar:"gregory"}))+'</b><span>'+nf(hs.d)+" "+hjN(hs.m)+" "+nf(hs.y)+L2(" هـ"," AH")+'</span></div>';
 if(ev2.length)h+='<div class="kl-chips" translate="no">'+ev2.map(function(x){return '<span'+(x[1]?' class="m"':'')+'>'+x[0]+'</span>'}).join("")+'</div>';
 if(pc2!=null)h+='<div class="kl-pr"><span>'+L2("إنجاز اليوم","Day progress")+'</span><span class="bar"><u style="width:'+pc2+'%"></u></span><b translate="no">'+nf(pc2)+'٪</b></div>';
 if(st<=new Date())h+='<button class="rs kl-go" data-kgo="1">'+L2("سجّل أعمال هذا اليوم","Log this day's deeds")+'</button>';
 h+='</div>';
 if(evs.length){h+='<div class="kl-sel"><div class="sxt">'+L2("مناسبات هذا الشهر","This month's occasions")+'</div>'+evs.map(function(x){return '<div class="kl-ev" translate="no"><b>'+nf(x[0].getDate())+" "+gMon(x[0],"short")+" · "+nf(x[1].d)+" "+hjN(x[1].m)+'</b><span>'+x[2].map(function(y){return y[0]}).join(" · ")+'</span></div>'}).join("")+'</div>'}
 h+='<div class="kl-note">'+L2("التاريخ الهجري بحسب تقويم أم القرى، وقد يختلف يومًا عن رؤية الهلال. يمكنك تعديله من القائمة ← «تعديل الهجري».","Hijri dates follow the Umm al-Qura calendar and may differ by a day from moon sighting. Adjust it from the menu → “Hijri adjust”.")+'</div>';
 a.innerHTML=h;window.scrollTo(0,window.scrollY)}

