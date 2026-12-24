// Hall of Fame: rows [name, icon, scan date, ten race numbers, wins, losses, tournament wins, losses, profile code]
(function(){var B=window.PB,P=window.HALL,t=B.t,RC=B.RC,f=B.num,h=B.esc,app=document.getElementById("app"),$=function(s){return app.querySelector(s)};
var pc=function(w,l){return(Math.floor(1000*w/(w+l))/10).toFixed(1)+"%"},day=function(p){return B.dl(B.dt(p[2]))},
W=function(p,r){return r<0?p[13]:p[3+2*r]},L=function(p,r){return r<0?p[14]:p[4+2*r]},K=function(p,r){return W(p,r)!=null&&L(p,r)!=null},G=function(p,r){return W(p,r)+L(p,r)},
rg=function(p){var a=[];for(var i=0;i<5;i++)a.push(K(p,i)?G(p,i):null);return a},wl=function(p,r){return B.wl(W(p,r),L(p,r))},rn=function(i){return'<em style="color:'+RC[i]+'">'+h(B.race(i))+"</em>"};
// a category: g group, t name, s note (keys of the texts), r race filter works, q who counts, v value, b label, d detail
var M=[{g:"g1",t:"a1",s:"b1",r:1,q:function(p,r){return K(p,r)&&G(p,r)>0},v:G,b:function(v){return f(v)},d:wl},
{t:"a2",s:"b2",r:1,q:function(p,r){return K(p,r)&&W(p,r)>0},v:W,b:function(v){return f(v)},d:wl},
{t:"a3",s:"b3",r:1,q:function(p,r){return K(p,r)&&G(p,r)>=1000},v:function(p,r){return W(p,r)/G(p,r)},b:function(v,p,r){return pc(W(p,r),L(p,r))},d:wl},
{t:"a4",s:"b4",r:1,q:function(p,r){return K(p,r)&&W(p,r)>L(p,r)},v:function(p,r){return W(p,r)-L(p,r)},b:function(v){return"+"+f(v)},d:wl},
{t:"a5",s:"b5",r:1,q:function(p,r){return K(p,r)&&L(p,r)>0},v:L,b:function(v){return f(v)},d:wl},
{g:"g2",t:"a6",s:"b6",q:function(p){return rg(p).indexOf(null)<0&&Math.max.apply(0,rg(p))==G(p,-1)},v:function(p){return G(p,-1)},b:function(v){return f(v)},d:function(p){var a=rg(p);return rn(a.indexOf(Math.max.apply(0,a)))+" · "+wl(p,-1)}},
{t:"a7",s:"b7",q:function(p){var a=rg(p);return a.indexOf(null)<0&&Math.min.apply(0,a)>0},v:function(p){return Math.min.apply(0,rg(p))},b:function(v){return f(v)},d:function(p){return rg(p).map(function(n,i){return'<em title="'+h(B.race(i))+'" style="color:'+RC[i]+'">'+f(n)+"</em>"}).join(" · ")}},
{t:"a8",s:"b8",q:function(p){return G(p,-1)>=10000},v:function(p){return-Math.abs(W(p,-1)/G(p,-1)-.5)},b:function(v,p){return(100*W(p,-1)/G(p,-1)).toFixed(2)+"%"},d:function(p){return wl(p,-1)}},
{g:"g3",t:"a9",s:"b9",q:function(p){return p[15]>0},v:function(p){return p[15]},b:function(v){return f(v)},d:function(p){return B.wl(p[15],p[16])}},
{t:"a10",s:"b10",q:function(p){return p[15]!=null&&p[15]+p[16]>=50},v:function(p){return p[15]/(p[15]+p[16])},b:function(v,p){return pc(p[15],p[16])},d:function(p){return B.wl(p[15],p[16])}}];
var C={},m=0,r=-1,me=null,ls=null;
function list(i,r){var k=i+"/"+r;if(C[k])return C[k];var x=M[i],a=P.filter(function(p){return x.q(p,r)}).map(function(p){return[x.v(p,r),p,0]});
a.sort(function(y,z){return z[0]-y[0]||G(z[1],-1)-G(y[1],-1)||(y[1][0]<z[1][0]?-1:1)});a.forEach(function(y,j){y[2]=j&&a[j-1][0]===y[0]?a[j-1][2]:j+1});return C[k]=a}
function ico(p,big){return'<img src="'+(big?"icons-large/p":"icons/icon-p")+("00"+p[1]).slice(-3)+'.png" alt="" loading="lazy">'}
function nm(p){return p[17]?'<a href="player.html?p='+p[17]+'">'+h(p[0])+"</a>":h(p[0])}
function row(y){var x=M[m],p=y[1];return'<li data-p="'+P.indexOf(p)+'"'+(p===me?' class="me"':"")+'><b class="pl">#'+f(y[2])+"</b>"+ico(p)+'<span class="hn"><i>'+nm(p)+"</i><small>"+x.d(p,r)+'</small></span><small class="sd">'+day(p)+'</small><strong>'+x.b(y[0],p,r)+"</strong></li>"}
function draw(go){var x=M[m];if(!x.r)r=-1;var a=list(m,r),o="";
$(".ht").textContent=t(x.t);$(".hs").innerHTML=(r<0?"":rn(r)+" · ")+h(t(r>=0&&m<2?x.s+"r":x.s))+" · <span>"+h(t("players",{n:f(a.length)}))+"</span>";
$(".rf_").innerHTML=x.r?[-1,0,1,2,3,4].map(function(i){return'<button type="button" data-r="'+i+'" aria-pressed="'+(i==r)+'">'+(i<0?t("allr"):h(B.race(i)))+"</button>"}).join(""):"";$(".rf_").hidden=!x.r;
$(".pod").innerHTML=[1,0,2].map(function(i){var y=a[i],p=y[1];return'<div class="p'+(i+1)+(p===me?" me":"")+'" data-p="'+P.indexOf(p)+'"><div class="pi">'+ico(p,1)+"<b>"+y[2]+'</b></div><div class="hn"><i>'+nm(p)+"</i></div><strong>"+x.b(y[0],p,r)+"</strong><small>"+x.d(p,r)+"</small></div>"}).join("");
o=a.slice(3,100).map(row).join("");var j=me?a.findIndex(function(y){return y[1]===me}):-1;
if(j>99)o+='<li class="gap" aria-hidden="true">⋯</li>'+a.slice(Math.max(100,j-2),j+3).map(row).join("");ls.innerHTML=o;
app.querySelectorAll(".mn button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.i==m)});$(".cmb").value=m;
var e=go&&ls.querySelector(".me");ls.scrollTop=e?e.getBoundingClientRect().top-ls.getBoundingClientRect().top-ls.clientHeight/2+24:0}
function page(){app.innerHTML='<div class="pw hf"><div class="pf rk"><div class="bx tt"><h1>'+t("hall")+'</h1></div><div class="mn"></div></div><div class="pf rk"><div class="bx tt hh"><h1 class="ht"></h1><p class="hs"></p></div><select class="cmb" aria-label="'+h(t("cat"))+'"></select><div class="tb rf_" role="group" aria-label="'+h(t("race"))+'"></div><div class="pod"></div><ol class="hl" tabindex="0"></ol></div><div class="pf rk"><div class="bx tt"><h1>'+t("find")+'</h1></div><div class="fd"><input class="fi" type="search" maxlength="40" placeholder="'+h(t("pname"))+'" aria-label="'+h(t("pname"))+'" autocomplete="off"><div class="fr"></div></div><div class="cd" hidden></div><div class="st"></div></div></div>';
ls=$(".hl");
$(".mn").innerHTML=M.map(function(x,i){var y=list(i,-1)[0];return(x.g?"<h3>"+t(x.g)+"</h3>":"")+'<button type="button" data-i="'+i+'"><span>'+t(x.t)+"</span><strong>"+x.b(y[0],y[1],-1)+"</strong><small>"+h(y[1][0])+"</small></button>"}).join("");
$(".cmb").innerHTML=M.map(function(x,i){return(x.g?(i?"</optgroup>":"")+'<optgroup label="'+t(x.g)+'">':"")+'<option value="'+i+'">'+t(x.t)+"</option>"}).join("")+"</optgroup>";
$(".cmb").onchange=function(){m=+this.value;draw()};
$(".mn").onclick=function(e){var b=e.target.closest("button");if(b){m=+b.dataset.i;draw()}};
$(".rf_").onclick=function(e){var b=e.target.closest("button");if(b){r=+b.dataset.r;draw();$('.rf_ [data-r="'+r+'"]').focus()}};
function who(p){me=p;$(".fr").innerHTML="";$(".fi").value="";$(".st").hidden=!!p;$(".cd").hidden=!p;if(p){
$(".cd").innerHTML='<div class="ch">'+ico(p,1)+'<div><b>'+h(p[0])+"</b><small>"+B.gm(G(p,-1))+" · "+h(t("pwins",{p:pc(p[13],p[14])}))+"<br>"+h(t("scan2",{d:day(p)}))+'</small></div><button type="button" aria-label="'+h(t("close"))+'">&times;</button></div>'+(p[17]?'<a class="op" href="player.html?p='+p[17]+'">'+t("openp")+"</a>":"")+
M.map(function(x,i){var a=list(i,-1),y=a.find(function(z){return z[1]===p});return'<button type="button" class="pr" data-i="'+i+'"'+(y?"":" disabled")+"><span>"+t(x.t)+"</span><small>"+(y?h(t("ofp",{n:f(a.length)})):"")+"</small><strong>"+(y?"#"+f(y[2]):"–")+"</strong></button>"}).join("");
$(".cd .ch button").onclick=function(e){e.stopPropagation();who(null);draw()}}}
$(".cd").onclick=function(e){var b=e.target.closest(".pr");if(b){m=+b.dataset.i;r=-1;draw(1)}};
var pickp=function(e){if(e.target.closest("a"))return;var x=e.target.closest("[data-p]");if(x){who(P[x.dataset.p]);var s=ls.scrollTop;draw();ls.scrollTop=s}};ls.onclick=pickp;$(".pod").onclick=pickp;
$(".fi").oninput=function(){var s=this.value.trim().toLowerCase(),a=s?P.filter(function(p){return p[0].toLowerCase().indexOf(s)>=0}):[];
a.sort(function(x,y){var i=x[0].toLowerCase(),j=y[0].toLowerCase();return(j===s)-(i===s)||(j.indexOf(s)===0)-(i.indexOf(s)===0)||G(y,-1)-G(x,-1)});
$(".fr").innerHTML=a.slice(0,7).map(function(p){return'<button type="button" data-p="'+P.indexOf(p)+'">'+ico(p)+"<span>"+h(p[0])+"</span><small>"+B.gm(G(p,-1))+"</small></button>"}).join("")+(s&&!a.length?"<p>"+h(t("nofind"))+"</p>":"")};
$(".fi").onkeydown=function(e){var b=$(".fr button");if(e.key==="Enter"&&b)b.click();if(e.key==="Escape"){this.value="";$(".fr").innerHTML=""}};
$(".fr").onclick=function(e){var b=e.target.closest("button");if(b){who(P[b.dataset.p]);draw(1)}};
// circles and races
var T=[30000,20000,10000,5000,1000].map(function(n){return[n,P.filter(function(p){return G(p,-1)>=n}).length]}),mx=T[4][1];
var S=B.RN.map(function(n,i){var g=0;P.forEach(function(p){if(K(p,i))g+=G(p,i)});return[i,g]}),sg=S.reduce(function(a,x){return a+x[1]},0);S.sort(function(a,b){return b[1]-a[1]});
$(".st").innerHTML='<div class="bx big"><strong>'+f(P.length)+'</strong><small>'+h(t("sofar"))+'</small></div><div class="bx sb"><h3>'+t("circles")+"</h3>"+T.map(function(x){return'<div class="br"><span>'+f(x[0])+'+</span><i><u style="width:'+Math.max(1.5,100*x[1]/mx)+'%"></u></i><b>'+f(x[1])+"</b></div>"}).join("")+
'</div><div class="bx sb"><h3>'+t("byrace")+"</h3>"+S.map(function(x){return'<div class="br"><span>'+rn(x[0])+'</span><i><u style="width:'+100*x[1]/S[0][1]+"%;background:"+RC[x[0]]+'"></u></i><b>'+Math.round(100*x[1]/sg)+"%</b></div>"}).join("")+"</div>";
if(me)who(me);draw()}
window.HOF={M:M,list:list,P:P};B.start(page)})();
