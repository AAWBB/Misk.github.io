/* تصيير واقعي للخرز والعداد: ضوء وانعكاس لكل نقطة */
var LUX={};
function hsh3(x,y,z){var h=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return h-Math.floor(h)}
function noise(x,y,z){var i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),a=x-i,b=y-j,c=z-k;a*=a*(3-2*a);b*=b*(3-2*b);c*=c*(3-2*c);
 var m=function(p,q,t){return p+(q-p)*t},v=function(u,w){return m(hsh3(i,j+u,k+w),hsh3(i+1,j+u,k+w),a)};return m(m(v(0,0),v(1,0),b),m(v(0,1),v(1,1),b),c)}
function fbm(x,y,z){return noise(x,y,z)*.55+noise(x*2.1,y*2.1,z*2.1)*.3+noise(x*4.3,y*4.3,z*4.3)*.15}
function sm(a,b,x){var t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
/* استوديو تصوير: مصباح ناعم أعلى اليسار وشريط ضوء يمينًا */
function env(x,y,z){var box=sm(.13,.05,Math.abs(x+.48))*sm(.2,.11,Math.abs(y-.56)),strip=sm(.3,0,Math.abs(x-.8))*sm(.8,0,Math.abs(y))*.4,sky=sm(-.1,.9,y)*.45,floor=sm(-.35,-.95,y)*.3;return box*1.5+strip*.7+sky+floor+.06}
var STONE=[[14,52,128],[4,104,76],[226,196,190],[120,66,8],[232,228,218],[82,40,130]];
function stone(t,x,y,z){var c=STONE[t].slice(),n=fbm(x*2.6+t,y*2.6,z*2.6),i;
 if(t==3){var b=Math.pow(.5+.5*Math.sin((y*2.2+x*.7+n*2.2)*5),2);c=[52+190*b,24+120*b,4+16*b]}
 else if(t==2||t==4){var s=(n-.5)*30+(1-z)*3;c=[c[0]+s+8*Math.sin((1-z)*9),c[1]+s+7*Math.sin((1-z)*9+2),c[2]+s+9*Math.sin((1-z)*9+4)]}
 else{for(i=0;i<3;i++)c[i]*=.45+1.15*n;if(t==0&&hsh3(Math.floor(x*46),Math.floor(y*46),Math.floor(z*46))>.985)c=[225,185,90]}
 return c}
function sphere(d,S,cx,cy,R,t){var x0=Math.floor(cx-R-1),y0=Math.floor(cy-R-1),px,py,k;
 for(py=y0;py<=cy+R+1;py++)for(px=x0;px<=cx+R+1;px++){var x=(px-cx)/R,y=(cy-py)/R,r=Math.sqrt(x*x+y*y),a=Math.min(1,(1-r)*R+.5);if(a<=0)continue;
  var z=Math.sqrt(Math.max(0,1-r*r)),c=stone(t,x,y,z),dif=Math.max(0,-.45*x+.55*y+.7*z),F=.05+.95*Math.pow(1-z,4),e=env(2*z*x,2*z*y,2*z*z-1),
   glow=Math.pow(Math.max(0,.6*x-.75*y),2)*z*(t==2||t==4?.25:1.3),sp=Math.pow(Math.max(0,-.3*x+.45*y+.84*z),90)*.9,o=(py*S+px)*4;
  for(k=0;k<3;k++){var v=c[k]*(.2+.85*dif+glow)+255*(e*(F*.9+.13)+sp);v=255*(1-Math.exp(-v/190))*1.12;d[o+k]=d[o+k]*(1-a)+Math.min(255,v)*a}
  d[o+3]=Math.max(d[o+3],255*a)}}
function ball(t){if(LUX["b"+t])return LUX["b"+t];var c=document.createElement("canvas");c.width=c.height=192;var g=c.getContext("2d"),m=g.createImageData(192,192);sphere(m.data,192,96,96,94,t);g.putImageData(m,0,0);return LUX["b"+t]=c.toDataURL()}
function dial(t){if(LUX["d"+t])return LUX["d"+t];var S=600,h=300,c=document.createElement("canvas");c.width=c.height=S;var g=c.getContext("2d"),m=g.createImageData(S,S),d=m.data,px,py,k;
 for(py=0;py<S;py++)for(px=0;px<S;px++){var x=(px-h)/h,y=(h-py)/h,r=Math.sqrt(x*x+y*y),a=Math.min(1,(.985-r)*h+.5),o=(py*S+px)*4,col;if(a<=0)continue;
  var ux=x/r||0,uy=y/r||0;
  if(r>.83||(r>.585&&r<.64)){var u=r>.83?(r-.907)/.078:(r-.612)/.028;u=Math.max(-1,Math.min(1,u));var nz=Math.sqrt(1-u*u*.92),nx=ux*u,ny=uy*u,e=env(2*nz*nx,2*nz*ny,2*nz*nz-1),ang=Math.atan2(y,x),
     L=.2+.55*Math.max(0,-.45*nx+.55*ny+.7*nz)+e*.75+.22*Math.pow(Math.abs(Math.cos(ang-2.2)),6)+(noise(r*420,0,0)-.5)*.1;
    col=[255*L*1.02,205*L*.98,112*L*.9];if(L>.85){var w=(L-.85)*220;col[1]+=w*.6;col[2]+=w}}
  else{var q=Math.atan2(y,x),gu=Math.sin(q*72+Math.sin(r*90)*2.2)*3+Math.sin(r*260)*2,sh=14*Math.pow(Math.max(0,Math.cos(q-2.3)),3);col=[7+gu*.5+sh*.5,26+gu+sh,33+gu+sh]}
  for(k=0;k<3;k++)d[o+k]=Math.max(0,Math.min(255,col[k]));d[o+3]=255*a}
 sphere(d,S,h,h,.58*h,t);g.putImageData(m,0,0);return LUX["d"+t]=c.toDataURL()}

strand=function(n){var t=data.tstyle||0,u=ball(t),g="",i;for(i=0;i<11;i++)g+='<g><ellipse cx="7" cy="36" rx="22" ry="7" fill="#000" opacity=".4" filter="url(#bl)"/><ellipse cx="-26" rx="4" ry="10" fill="url(#au)"/><ellipse cx="26" rx="4" ry="10" fill="url(#au)"/><image href="'+u+'" x="-26" y="-26" width="52" height="52"/></g>';
 setTimeout(function(){sbDraw(0)});
 return '<div class="strand" data-tp="1"><svg viewBox="0 0 360 190" direction="ltr"><defs><linearGradient id="au" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4a14"/><stop offset=".3" stop-color="#fff3c4"/><stop offset=".55" stop-color="#c7953a"/><stop offset="1" stop-color="#4a300a"/></linearGradient><filter id="bl" x="-1" y="-2" width="3" height="5"><feGaussianBlur stdDeviation="4"/></filter></defs><path d="M-20 45Q180 205 380 45" fill="none" stroke="#5c4318" stroke-width="3.5"/><path d="M-20 44Q180 204 380 44" fill="none" stroke="#f0d48a" stroke-width="1.2" stroke-dasharray="3 2"/><g id="sbg">'+g+'</g></svg></div><div class="sn" id="tpn">'+nf(n)+'</div>'};
tsvg=function(n){return '<svg viewBox="0 0 300 300" class="tsv"><defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffbe6"/><stop offset=".5" stop-color="#e0ac45"/><stop offset="1" stop-color="#ffeaa8"/></linearGradient></defs><image href="'+dial(data.tstyle||0)+'" width="300" height="300"/><circle id="tpa" cx="150" cy="150" r="108" fill="none" stroke="url(#gg)" stroke-width="7" stroke-linecap="round" transform="rotate(-90 150 150)" stroke-dasharray="'+(tfr(n)*678.6).toFixed(1)+' 678.6" style="filter:drop-shadow(0 0 5px #ffd97a)"/><text id="tpn" x="150" y="171" text-anchor="middle" fill="#fff" font-weight="300" style="text-shadow:0 2px 8px rgba(0,0,0,.7)" font-size="'+(String(n).length>4?44:60)+'">'+nf(n)+'</text></svg>'};
var lxT=tsb;tsb=function(a){lxT(a);document.querySelectorAll(".tpl .dot").forEach(function(b){b.style.background="url("+ball(+b.dataset.ts)+") center/cover"})};
sbX=function(s){return s<4?s*52-18:s*52+14};
