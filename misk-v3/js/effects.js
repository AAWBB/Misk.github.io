/* ===== v4: effects, deed types, live hero ===== */
var fxKey=null,newType=0,dKey="";
function fxRun(){if(!fxKey)return;var k=fxKey;fxKey=null;
 var bt=document.querySelector('[data-i="'+k.i+'"][data-a="'+k.a+'"]');if(!bt)return;
 if(k.a=="y"||k.a=="n"){bt.classList.add(k.a=="y"?"fxy":"fxn");burst(bt,k.a);var row=bt.closest(".row");if(row)row.classList.add(k.a=="y"?"rwy":"rwn");
  try{navigator.vibrate&&navigator.vibrate(k.a=="y"?18:[16,40,16])}catch(e){}}
 else{var sp=bt.closest(".num"),sn=sp&&sp.querySelector("span");if(sn){sn.classList.add("bmp")}}}
function burst(bt,t){var n=t=="y"?9:6;for(var i=0;i<n;i++){var p=document.createElement("i");p.className="sp "+t;var an=Math.PI*2*i/n+Math.random()*.5,r=26+Math.random()*16;
  p.style.setProperty("--dx",(Math.cos(an)*r).toFixed(1)+"px");p.style.setProperty("--dy",(t=="y"?Math.sin(an)*r:Math.abs(Math.sin(an))*r+6).toFixed(1)+"px");bt.appendChild(p)}
 setTimeout(function(){bt.querySelectorAll(".sp").forEach(function(x){x.remove()})},700)}
function ntChips(){return '<div class="pt" style="text-align:start;margin-top:10px">نوع العمل الجديد</div><div class="chs">'+[[0,"صح / خطأ"],[10,"عدّاد "+nf(10)],[100,"عدّاد "+nf(100)],[1000,"عدّاد "+nf(1000)]].map(function(x){return '<button class="chp'+(newType==x[0]?" on":"")+'" data-nt="'+x[0]+'">'+x[1]+'</button>'}).join("")+'</div>'}
var SK=[[0,"#050b1f","#0f1d44"],[4.5,"#0a1330","#1a2a5c"],[5.6,"#2a3a78","#8b6f9c"],[6.4,"#4a5fa5","#f4a860"],[7.6,"#5aa9e6","#f8dba6"],[9,"#3d9be0","#9fd8f3"],[15,"#3d9be0","#aee0f5"],[16.8,"#5a8fd0","#f7d9a0"],[17.9,"#7a7fc0","#f59e5b"],[18.7,"#2e3a7c","#c46a6c"],[19.5,"#131c47","#4a3a6b"],[21,"#070d24","#12214a"],[24,"#050b1f","#0f1d44"]];

function lc(a,b,t){var x=hx(a),y=hx(b);return "rgb("+x.map(function(v,i){return Math.round(v+(y[i]-v)*t)}).join(",")+")"}
function skyAt(h){for(var i=0;i<SK.length-1;i++){if(h<=SK[i+1][0]){var t=(h-SK[i][0])/(SK[i+1][0]-SK[i][0]);return[lc(SK[i][1],SK[i+1][1],t),lc(SK[i][2],SK[i+1][2],t)]}}return[SK[0][1],SK[0][2]]}
function nightF(h){if(h<5||h>=20)return 1;if(h<6.5)return 1-(h-5)/1.5;if(h<17.5)return 0;if(h<19.5)return(h-17.5)/2;return 1}

function dstrs(){var d=new Date(),L=LANG=="en"?"en-GB":"ar",g="",hh="";
 try{g=d.toLocaleDateString(L,{weekday:"long",day:"numeric",month:"long",year:"numeric"})}catch(e){g=d.toDateString()}
 try{hh=new Intl.DateTimeFormat((LANG=="en"?"en":"ar")+"-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).format(new Date(d.getTime()+(data.hadj||0)*864e5))}catch(e){hh=""}
 return[nf(g),nf(hh)]}
function mhSet(){var a=data.hadj||0,m=document.getElementById("mhl")||document.getElementById("mh");if(m)m.textContent=(LANG=="en"?"Hijri ":"الهجري ")+(a>0?"+":"")+a}


Object.assign(EN,{"الصباح":"Morning","الظهيرة":"Midday","بعد الظهر":"Afternoon","المساء":"Evening","الليل":"Night","نوع العمل الجديد":"New deed type","صح / خطأ":"Yes / No"});
WL.unshift(["عدّاد ","Counter "]);
