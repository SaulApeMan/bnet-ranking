(function(){
var B=window.PB,t=B.t,num=B.num,esc=B.esc,app=document.getElementById("app"),code=(B.QS.get("p")||"").toLowerCase(),P=null,CH={},tab="",want=null,pick_={},race_={},row_={},team=0,fil="All";
var $=function(s){return document.querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))};
var ORN='<svg class="orn" viewBox="0 0 190 56" aria-hidden="true"><path d="M2 40C34 40 44 14 70 14c17 0 24 20 9 25-10 3-17-9-8-14M62 40c30 6 42-30 74-28 20 1 25 24 8 28-12 2-18-12-7-16M130 42c22 6 36-6 56-34"/><path d="M96 24c6-10 4-16-2-20M160 32c10 2 16 8 18 18M44 26c-6-6-14-8-20-6"/><circle cx="71" cy="27" r="2.4"/><circle cx="138" cy="28" r="2.4"/></svg>';
function lab(m){return m==="All"?t("all"):m.replace("-arranged"," AT")}
function isAT(m){return m.indexOf("arranged")>0}
function rn(i){return'<em style="color:'+B.RC[i]+'">'+esc(B.race(i))+"</em>"}
function day(c,i){var d=B.dt(c.d0);d.setUTCDate(d.getUTCDate()+i);return d}
function est(c,i){return!!c.es&&c.es.indexOf(i)>=0}
function gms(c,i,n){var r=c.rec;return(est(c,i)?"≈ ":"")+B.gm(n)+(r&&r.length>2&&day(c,i).toISOString().slice(0,10)===r[1]?" (≥ "+r[0]+")":"")}
function steps(lo,hi,n,whole){var r=(hi-lo)/n||1,p=Math.pow(10,Math.floor(Math.log(r)/Math.LN10)),s=[1,2,5,10].map(function(k){return k*p}).filter(function(k){return k>=r*.999})[0];return whole?Math.max(1,s):s}
function draw(box,c,k){
  var W=box.clientWidth,H=box.clientHeight,n=c.games.length,bars=k==="games",flip=k==="place";
  if(!W||!H)return;
  var v=c[k];
  var has=[];v.forEach(function(x,i){if(x!==null)has.push(i)});
  if(!has.length){box.innerHTML='<p class="nt">'+t("few")+"</p>";return}
  var val=has.map(function(i){return v[i]}),lo=Math.min.apply(0,val),hi=Math.max.apply(0,val),tp=14,b=22,r=bars?62:k==="mmr"||flip?50:12;
  var nt=Math.max(2,Math.floor((H-tp-b)/42)),a,z,st;
  if(bars){a=0;st=steps(0,Math.max(4,hi),nt,1);z=Math.ceil(Math.max(4,hi)/st)*st}
  else if(flip){st=steps(lo,Math.max(hi,lo+1),nt,1);a=Math.max(1,Math.floor(lo/st)*st);z=Math.max(a+1,Math.ceil(hi/st)*st)}
  else{st=steps(lo,Math.max(hi,lo+20),nt,1);a=Math.floor(lo/st)*st;z=Math.ceil(Math.max(hi,lo+20)/st)*st}
  var tk=[],q;for(q=a;q<=z+1e-9;q+=st){tk.push(q);if(flip&&q===1&&st>1)q=0}
  var name=function(x){return flip?"#"+num(x):String(x)};
  var l=10+7*Math.max.apply(0,tk.map(function(x){return name(x).length})),w=(W-l-r)/n;
  var X=function(i){return l+w*(i+.5)},Y=function(x){var f=(x-a)/(z-a);return flip?tp+f*(H-tp-b):H-b-f*(H-tp-b)},f1=function(x){return x.toFixed(1)};
  var s="";
  tk.forEach(function(x){s+='<line class="gl" x1="'+l+'" x2="'+(W-r)+'" y1="'+f1(Y(x))+'" y2="'+f1(Y(x))+'"/><text x="'+(l-7)+'" y="'+f1(Y(x)+4)+'" text-anchor="end">'+name(x)+"</text>"});
  var per=[1,2,7,14,28,56].filter(function(p){return p*w>=62})[0]||84;
  for(q=0;q<n;q+=per)if(X(q)+18<W)s+='<text x="'+f1(X(q))+'" y="'+(H-4)+'" text-anchor="middle">'+esc(B.dl(day(c,q)))+"</text>";
  if(bars){
    var bw=Math.max(1,Math.min(24,w-2));
    v.forEach(function(x,i){if(!x)return;var y=Y(x),h=H-b-y,rr=Math.min(3,h,bw/2),x0=X(i)-bw/2;
      s+='<path class="br"'+(est(c,i)?' opacity=".5"':"")+' data-i="'+i+'" d="M'+f1(x0)+" "+f1(H-b)+"v"+f1(rr-h)+"q0 "+f1(-rr)+" "+f1(rr)+" "+f1(-rr)+"h"+f1(bw-2*rr)+"q"+f1(rr)+" 0 "+f1(rr)+" "+f1(rr)+"v"+f1(h-rr)+'z"/>'});
    var av=v.reduce(function(p,x){return p+x},0)/n,ay=Y(av);
    s+='<line class="rf" x1="'+l+'" x2="'+(W-r)+'" y1="'+f1(ay)+'" y2="'+f1(ay)+'"/><text class="v" x="'+(W-r+5)+'" y="'+f1(ay+4)+'">'+t("av")+" "+(av>=10?Math.round(av):B.dec(av,1))+"</text>"
  }else{
    var seg=[],cur=null;
    v.forEach(function(x,i){if(x===null)return;if(!cur){cur=[];seg.push(cur)}cur.push(i)});
    seg.forEach(function(g){var d="";g.forEach(function(i,j){d+=j?(flip?"H"+f1(X(i)-w/2)+"V"+f1(Y(v[i]))+"H"+f1(X(i)):"L"+f1(X(i))+" "+f1(Y(v[i]))):"M"+f1(X(i))+" "+f1(Y(v[i]))});
      if(g.length<2)s+='<circle class="dt" r="4" cx="'+f1(X(g[0]))+'" cy="'+f1(Y(v[g[0]]))+'"/>';
      else{if(k==="mmr")s+='<path class="ar" d="'+d+"V"+(H-b)+"H"+f1(X(g[0]))+'z"/>';s+='<path class="ln" d="'+d+'"/>'}});
    var e=has[has.length-1];
    if(k==="mmr"){
      var li=v.indexOf(lo),hn=v.lastIndexOf(hi),mark=function(i,c1,up){var x=X(i),y=Y(v[i]),low=!up&&y+20>H-b-3;s+='<circle class="dt '+c1+'" r="5" cx="'+f1(x)+'" cy="'+f1(y)+'"/><text class="v" x="'+f1(low?(x>W/2?x-10:x+10):Math.max(l+18,Math.min(W-r-14,x)))+'" y="'+f1(up?Math.max(11,y-10):low?y-1:y+20)+'" text-anchor="'+(low?(x>W/2?"end":"start"):"middle")+'">'+v[i]+"</text>"};
      if(hi!==lo){mark(hn,"up",1);mark(li,"dn",0)}
    }
    if(flip||k==="mmr"&&(hi===lo||e!==v.lastIndexOf(hi)&&e!==v.indexOf(lo)))s+='<circle class="dt" r="4" cx="'+f1(X(e))+'" cy="'+f1(Y(v[e]))+'"/><text class="v" x="'+f1(X(e)+9)+'" y="'+f1(Y(v[e])+4)+'">'+name(v[e])+"</text>"
  }
  s+='<g class="hv"></g><rect x="'+l+'" y="0" width="'+f1(W-l-r)+'" height="'+(H-b)+'" fill="transparent"/>';
  var say=k==="mmr"?"MMR":t({place:"ranking",games:"gpd"}[k]);
  box.innerHTML='<svg viewBox="0 0 '+W+" "+H+'" tabindex="0" role="img" aria-label="'+esc(say+", "+B.dl(day(c,0))+" – "+B.dl(day(c,n-1))+", "+name(lo)+" – "+name(hi))+'">'+s+'</svg><div class="gtip" hidden></div>';
  var svg=box.firstChild,tip=box.lastChild,g=svg.querySelector(".hv"),at=-1;
  function off(){at=-1;tip.hidden=true;g.innerHTML="";[].forEach.call(svg.querySelectorAll(".on"),function(x){x.classList.remove("on")})}
  function show(i){
    off();i=Math.max(0,Math.min(n-1,i));while(i&&v[i]===null&&has[0]<i)i--;at=i;var x=v[i],d=day(c,i),m;
    if(bars)m=x?gms(c,i,x):t("nogames");
    else m=x===null?t("noscan"):k==="mmr"?"MMR "+x:"#"+num(x);
    tip.innerHTML="<b>"+m+"</b><small>"+esc(B.wk(d)+", "+B.dl(d))+"</small>";
    if(bars){var o=svg.querySelector('[data-i="'+i+'"]');if(o)o.classList.add("on")}
    else g.innerHTML='<line class="cr" x1="'+f1(X(i))+'" x2="'+f1(X(i))+'" y1="'+tp+'" y2="'+(H-b)+'"/>'+(x===null?"":'<circle class="dt" r="5" cx="'+f1(X(i))+'" cy="'+f1(Y(x))+'"/>');
    tip.hidden=false;var tw=tip.offsetWidth;tip.style.left=(X(i)+12+tw>W?Math.max(0,X(i)-12-tw):X(i)+12)+"px"
  }
  svg.onpointermove=svg.onpointerdown=function(ev){var p=svg.getBoundingClientRect();show(Math.floor((ev.clientX-p.left-l)/w))};
  svg.onpointerleave=svg.onblur=off;
  svg.onkeydown=function(ev){var s=ev.key==="ArrowLeft"?-1:ev.key==="ArrowRight"?1:0;if(s){ev.preventDefault();var i=at<0?n-1:at+s;if(at>=0&&!bars)while(i>=0&&i<n&&v[i]===null)i+=s;if(i>=0&&i<n)show(i)}}
}
function full(x){if(!x||!x.r)return x;var o=[],i,k;for(i=0;i<x.r.length;i+=2)for(k=0;k<x.r[i+1];k++)o.push(x.r[i]);return o}
function data(){
  var c=CH[tab];if(Array.isArray(c))c=c[team=pick_[tab]||0];else if(c&&c.s&&race_[tab]!=null)c=mine(race_[tab])[row_[tab+race_[tab]]||0];
  if(c&&!c.games){["cn","mmr","place"].forEach(function(k){c[k]=full(c[k])});c.games=c.cn.slice(Math.round((B.dt(c.d0)-B.dt(c.cb))/864e5)).map(function(x){return x||0})}
  return c
}
function heat(c){
  var top=Math.max.apply(0,[5].concat(c.cn.map(function(x){return x||0}))),C=[[0,"#2a231a","#a39477"],[1,"#4a3a17","#e8dcc2"],[top*.25,"#70551a","#fff3d6"],[top*.45,"#a37c1d","#14110d"],[top*.65,"#d9a521","#14110d"],[top*.85,"#ffd76a","#14110d"]];
  var b=B.dt(c.cb),off=c.cn.length-c.games.length,sh=(b.getUTCDay()+6)%7,s='<div class="cs" tabindex="0" role="region" aria-label="'+esc(t("gpd"))+'"><div class="cal"><span class="hd"></span>',i,k;
  for(k=1;k<8;k++)s+='<span class="hd">'+esc(B.wk(new Date(Date.UTC(2026,10,1+k))))+"</span>";
  for(i=-sh;i<c.cn.length;i+=7){
    s+='<span class="cw">'+esc(B.dl(new Date(b.getTime()+i*864e5)))+"</span>";
    for(k=i;k<i+7;k++){
      var n=c.cn[k];if(n==null){s+="<i></i>";continue}
      var z=C.filter(function(q){return n>=q[0]}).pop(),d=new Date(b.getTime()+k*864e5);
      s+='<b style="background:'+z[1]+";color:"+z[2]+'" title="'+esc(B.wk(d)+", "+B.dl(d)+": "+(n?gms(c,k-off,n):t("nogames")))+'">'+(n||"–")+"</b>"
    }
  }
  return s+"</div></div>"
}
function cols(x,say){
  var top=Math.max.apply(0,x.map(function(y){return y[1]}).concat(.001));
  return '<div class="cg" role="img" aria-label="'+esc(say+": "+x.map(function(y){return y[3]}).join(", "))+'">'+x.map(function(y){return '<div title="'+esc(y[3])+'"'+(y[1]===top?' class="top"':"")+"><b>"+y[2]+'</b><u><i style="height:'+(y[1]?Math.max(1.5,100*y[1]/top):0).toFixed(1)+'%"></i></u><span>'+esc(y[0])+"</span></div>"}).join("")+"</div>"
}
function modes(c){return cols(c.md.map(function(y){var p=100*y[1]/c.g;return[lab(y[0]),y[1],num(y[1])+"<small>"+(p<1?"<1":Math.round(p))+"%</small>",lab(y[0])+": "+B.gm(y[1])]}),t("modes"))}
function week(c){
  var s=[0,0,0,0,0,0,0],n=[0,0,0,0,0,0,0],o=c.cn.length-c.games.length;
  c.games.forEach(function(x,i){if(c.cn[i+o]==null)return;var k=(day(c,i).getUTCDay()+6)%7;s[k]+=x;n[k]++});
  return cols(s.map(function(x,k){var a=n[k]?x/n[k]:0,z=a>=10?String(Math.round(a)):a?B.dec(Math.max(a,.1),1):"0",d=B.wk(new Date(Date.UTC(2026,10,2+k)));return[d,a,z,d+": "+z]}),t("wdays")+", "+t("gpd"))
}
function mine(r){return CH[tab].s.filter(function(s){return s.x[1]===r})}
function races(){
  var S=CH[tab].s,on=race_[tab],R=[0,1,2,3,4].filter(function(i){return S.some(function(s){return s.x[1]===i})}),x=on==null?[]:mine(on);
  return '<div class="tb rcs"><button type="button" data-r="" aria-pressed="'+(on==null)+'">'+esc(t("all"))+"</button>"+R.map(function(i){return '<button type="button" data-r="'+i+'" style="--c:'+B.RC[i]+'" aria-pressed="'+(i===on)+'">'+esc(B.race(i))+"</button>"}).join("")+"</div>"+
    (x.length>1?'<div class="tb rws">'+x.map(function(s,i){return '<button type="button" data-w="'+i+'" aria-pressed="'+(i===(row_[tab+on]||0))+'"><b>'+(s.x[2]==null?"–":s.x[2])+"</b> #"+num(s.x[0])+"</button>"}).join("")+"</div>":"")
}
function menu(){
  var A=CH[tab],x=A[team].t;
  return '<div class="ts"><button class="tsb" type="button" aria-haspopup="listbox" aria-expanded="false"'+(A.length<2?" disabled":"")+' title="'+esc(x[1])+'"><span><b>'+esc(t("withx",{x:x[1]}))+"</b><small>"+B.gm(x[2])+'</small></span><strong>#'+num(x[0])+'</strong><svg viewBox="0 0 14 9"><path d="M1 1l6 6 6-6"/></svg></button><div class="tsl" role="listbox" aria-label="'+esc(t("team"))+'" hidden>'+
    A.map(function(c,i){var y=c.t;return '<button type="button" role="option" data-i="'+i+'" aria-selected="'+(i===team)+'" title="'+esc(y[1])+'"><b>#'+num(y[0])+"</b><span>"+esc(y[1])+"</span><small>"+B.gm(y[2])+"</small></button>"}).join("")+"</div></div>"
}
function chart(){
  var c=data(),bs=all(".vw button"),on=bs.filter(function(b){return b.dataset.v===want})[0]||bs[0],g=$(".gb");if(!g||!c)return;
  bs.forEach(function(b){b.setAttribute("aria-pressed",b===on)});
  $(".esn").hidden=on.dataset.v!=="games"||!c.games.some(function(x,i){return x&&est(c,i)});
  if(on.dataset.v==="modes"||on.dataset.v==="wdays")g.innerHTML=(on.dataset.v==="modes"?modes:week)(c);
  else if(on.dataset.v==="heat"){g.innerHTML=heat(c);all(".cs").forEach(function(x){x.scrollTop=x.scrollHeight})}else draw(g,c,on.dataset.v)
}
function tiles(c){
  var G=c.games,n=G.length,g=c.g,played=G.filter(function(x){return x}).length,d0=B.dl(day(c,0)),cur=0,best=0,run=0,x=g/n,mm,i;
  while(cur<n&&G[n-1-cur])cur++;G.forEach(function(y){run=y?run+1:0;best=Math.max(best,run)});
  if(c.fm){
    mm=[[t("favm"),lab(c.fm[0]),t("pog",{p:c.fm[1]})],[t("wr"),c.w+c.l?Math.floor(100*c.w/(c.w+c.l))+"%":"–",B.wl(c.w,c.l)]];
    if(c.fr)mm.push([t("favr"),rn(c.fr[0]),t(c.at?"pogat":"pog",{p:c.fr[1]})])
  }else{
    var h=[];c.mmr.forEach(function(y,i){if(y!==null)h.push([y,i])});
    var lo=h.reduce(function(a,b){return!a||b[0]<a[0]?b:a},null),hi=h.reduce(function(a,b){return!a||b[0]>=a[0]?b:a},null),r=c.r==null?"":" · "+rn(c.r);
    var ex=function(k,o){var y=c[k];return y?[t(k==="lo"?"low":"high"),y[0],B.dl(B.dt(y[1]))+(y[2]==null?"":" · "+B.race(y[2]))+(y[3]==null?"":" #"+num(y[3]))]:[t(k==="lo"?"low":"high"),o[0],B.dl(day(c,o[1]))]};
    mm=h.length?[ex("lo",lo),[t("avg")+r,Math.round(h.reduce(function(a,b){return a+b[0]},0)/h.length),t("since",{d:d0})],ex("hi",hi)]:[[t("low"),"–",""],[t("avg"),"–",""],[t("high"),"–",""]]
  }
  var cl=["lo","av1","hi"],rec=c.rec&&B.dt(c.rec[1]);
  var tl=[[t("gpd"),x>=10?Math.round(x):g?B.dec(Math.max(x,.1),1):"0",t("gin",{g:B.gm(g),n:B.dn(n)})],[t("dwg"),Math.floor(100*played/n)+"%",t("ofd",{a:played,n:B.dn(n)})],
    [t("row"),B.dn(cur,1),t("longest",{d:d0,x:best})],[t("most"),c.rec?(c.rec.length>2?"≥ ":"")+c.rec[0]:"–",rec?B.wk(rec)+", "+B.dl(rec):g?"":t("nosince",{d:d0})]];
  return '<div class="mm'+(c.fm?" aa":"")+'"'+(mm.length<3?' style="grid-template-columns:1fr 1fr"':"")+">"+mm.map(function(y,i){return '<div class="'+(c.fm?"":cl[i])+'"><span>'+y[0]+"</span><b>"+y[1]+"</b><small>"+esc(y[2])+"</small></div>"}).join("")+'</div><div class="tls">'+
    tl.map(function(y){return '<div class="tl"><span>'+y[0]+"</span><b>"+y[1]+"</b><small>"+esc(y[2])+"</small></div>"}).join("")+"</div>"+
    (c.wd?'<div class="tl wd"><span>'+(tab==="All"?t("mactall"):t("mact",{m:lab(tab)}))+"</span><b>"+(c.wd[0]?"#"+num(c.wd[0]):"–")+"</b><small>"+(c.wd[0]?t("ofp",{n:num(c.wd[1])}):t("nogames"))+"</small></div>":"")
}
function view(){
  var p=$(".am"),c=p&&data();if(!c)return;
  var V=(c.mmr?[["mmr","MMR"],["place",t("ranking")]]:[]).concat([["games",t("games")]],c.md?[["modes",t("modes")]]:[["wdays",t("wdays")]],[["heat",t("heat")]]);
  p.innerHTML=(Array.isArray(CH[tab])?menu():CH[tab].s?races():"")+tiles(c)+'<div class="bx cb"><div class="tb vw">'+V.map(function(x){return '<button type="button" data-v="'+x[0]+'">'+x[1]+"</button>"}).join("")+'</div><div class="gb"></div><p class="nt esn" hidden>'+esc(t("estb"))+"</p></div>";
  all(".vw button").forEach(function(b){b.onclick=function(){want=b.dataset.v;chart()}});
  all(".rcs button").forEach(function(b){b.onclick=function(){var r=b.dataset.r;race_[tab]=r===""?null:+r;view();$('.rcs [data-r="'+r+'"]').focus()}});
  all(".rws button").forEach(function(b){b.onclick=function(){var w=b.dataset.w;row_[tab+race_[tab]]=+w;view();$('.rws [data-w="'+w+'"]').focus()}});
  var o=p.querySelector(".tsb"),l=p.querySelector(".tsl");
  if(o){
    var open=function(x){l.hidden=!x;o.setAttribute("aria-expanded",x);if(x){var a=l.children[team];l.scrollTop=a.offsetTop-l.clientHeight/2+20;a.focus({preventScroll:true})}};
    o.onclick=function(){open(l.hidden)};
    l.onclick=function(ev){var b=ev.target.closest("button");if(b){pick_[tab]=+b.dataset.i;view();$(".tsb").focus()}};
    l.onkeydown=function(ev){
      var a=document.activeElement,n=ev.key==="ArrowDown"?a.nextElementSibling:ev.key==="ArrowUp"?a.previousElementSibling:null;
      if(ev.key==="Escape"){open(false);o.focus()}
      if(ev.key==="ArrowDown"||ev.key==="ArrowUp"){ev.preventDefault();if(n)n.focus()}
    }
  }
  chart()
}
function chips(names,on){return [false,true].map(function(at){var x=names.filter(function(m){return isAT(m)===at});return x.length?'<span class="grp">'+x.map(function(m){return '<button type="button" data-m="'+m+'" aria-pressed="'+(m===on)+'">'+esc(lab(m))+"</button>"}).join("")+"</span>":""}).join("")}
function mates(r){
  var n=String(r[1]).split(", "),c=r[7];
  if(!c||c.length!==n.length)return esc(t("withx",{x:r[1]}));
  return esc(t("withx",{x:"\u0001"})).split("\u0001").join(n.map(function(y,i){return /^[0-9a-f]{8}$/.test(c[i])?'<a class="plk" href="player.html?p='+c[i]+'">'+esc(y)+"</a>":esc(y)}).join(", "))
}
function rank(){
  var LG=B.C.leagues,ms=P.rk.map(function(x){return x[0]});
  if(fil!=="All"&&ms.indexOf(fil)<0)fil="All";
  return '<div class="pf rk"><div class="bx tt"><h1>'+t("ranking")+"</h1>"+ORN+"</div>"+(ms.length>1?'<div class="tb fl">'+chips(["All"].concat(ms),fil)+"</div>":"")+'<div class="rl" tabindex="0" role="region" aria-label="'+esc(t("ranking"))+'">'+
    P.rk.map(function(x){return '<div class="md" data-g="'+x[0]+'"'+(fil==="All"||fil===x[0]?"":" hidden")+"><h3>"+esc(lab(x[0]))+"</h3><ul>"+x[1].map(function(r){
      var g=LG[r[6]],w=isAT(x[0])?'<span class="wh">'+mates(r)+"</span>":'<span class="wh">'+(r[1]==null?"?":rn(r[1]))+"</span>";
      return "<li>"+(g&&g.img?'<img src="'+esc(g.img)+'" alt="" title="'+esc(B.lname(g)||"")+'">':"<i></i>")+"<div>"+w+'<span class="nb"><b>#'+num(r[0])+"</b> MMR "+(r[2]==null?"–":r[2])+'</span><span class="wl">'+(r[3]==null||r[4]==null?"–":B.wl(r[3],r[4]))+'</span></div><span class="lv"><small>'+t("level")+"</small>"+(r[5]==null?"–":r[5])+"</span></li>"}).join("")+"</ul></div>"}).join("")+"</div></div>"
}
function icons(){
  var IC=B.C.icons,Z=P.life,ks=Object.keys(IC),seen=P.seen,h;
  function by(f){return ks.filter(function(k){return f(IC[k])}).sort(function(a,b){return IC[a].n-IC[b].n||(a<b?-1:1)})}
  function one(k,on,sub){return '<figure class="ik'+(on?"":" off")+'"><img src="icons-large/'+k+'.png" alt="" loading="lazy"><figcaption>'+esc(B.lname(IC[k]))+"<small>"+esc(sub)+"</small></figcaption></figure>"}
  function grp(title,x,on,sub){if(!x.length)return"";return "<h3>"+title+" <span>"+x.filter(on).length+" / "+x.length+'</span></h3><div class="ig">'+x.map(function(k){return one(k,on(k),sub(k))}).join("")+"</div>"}
  h=IC[P.ic]?"<h3>"+t("now")+'</h3><div class="ig">'+one(P.ic,true,"")+"</div>":"";
  if(Z){
    B.RN.map(function(r,i){return[Z[2*i]||0,r,i]}).sort(function(a,b){return b[0]-a[0]}).forEach(function(x){
      if(x[0])h+=grp(esc(t("rwins",{r:B.race(x[2])})),by(function(v){return v.cat==="wins"&&v.sub===x[1]}),function(k){return IC[k].n<=x[0]},function(k){return t("nwins",{n:num(IC[k].n)})})});
    if(Z[12]!=null)h+=grp(t("tourns"),by(function(v){return v.cat==="tournament"}),function(k){return IC[k].n<=Z[12]},function(k){return t("nwins",{n:num(IC[k].n)})})
  }
  return h+grp(t("special"),by(function(v){return v.cat==="special"}),function(k){return seen.indexOf(k)>=0},function(k){return t(seen.indexOf(k)>=0?"seen":"unseen")})
}
function life(){
  var Z=P.life,f=function(x){return x==null?"–":num(x)},row=function(n,w,l,c,k){return '<tr class="'+(k||"")+'"><td style="color:'+c+'">'+esc(n)+"</td><td>"+f(w)+"</td><td>"+f(l)+"</td><td>"+(w==null||l==null||!(w+l)?"–":Math.floor(100*w/(w+l))+"%")+"</td></tr>"};
  return '<div class="bx ls"><h2>'+t("life")+"</h2><p>"+esc(Z?t("scanned",{d:B.dl(B.dt(P.sd),{year:"numeric"})}):P.lz?t(P.lz[1]?"allzero":"again",{d:B.dl(B.dt(P.lz[0]),{year:"numeric"})}):t("notread"))+"</p></div>"+(Z?'<div class="bx"><table><tr><th>'+t("race")+"</th><th>"+t("wins")+"</th><th>"+t("losses")+"</th><th>"+t("winp")+"</th></tr>"+
    [0,1,2,3,4].map(function(i){return row(B.race(i),Z[2*i],Z[2*i+1],B.RC[i])}).join("")+row(t("total"),Z[10],Z[11],"var(--ink)","total")+row(t("tourn"),Z[12],Z[13],"#f0c93a")+"</table></div>":"")
}
function fit(){var n=$(".id h2"),z=27;if(!n)return;n.style.lineHeight="1.2";n.style.fontSize=z+"px";while(n.offsetHeight>z*1.9&&z>17)n.style.fontSize=--z+"px"}
function tabs(){
  var x=$(".ac .tt"),b=x&&x.querySelector(".mny"),o=x&&x.querySelector(".orn");if(!b)return;b.classList.remove("two");o.style.display="";if(innerWidth<821)return;
  var w=0,free=x.clientWidth-32-x.querySelector("h1").offsetWidth-10,g=b.querySelectorAll(".grp");[].forEach.call(g,function(y){w+=y.offsetWidth+4});
  if(g.length>1&&w>free-128){b.classList.add("two");w=Math.max(g[0].offsetWidth,g[1].offsetWidth)}if(w>free-128)o.style.display="none"
}
function idle(){
  var z=P.z||[3],d=z[1]&&B.dl(B.dt(z[1]),{year:"numeric"});
  return '<div class="bx idle"><b>'+esc(z[0]===3?t("zout"):t(z[0]===1?"zlast":"zno",{d:String(d).split(" ").join(String.fromCharCode(160))}))+"</b><span>"+esc(t(["zstart","zafter","zfirst","zback"][z[0]]))+"</span></div>"
}
function head(){
  var add=function(n,a){var e=document.createElement(n);for(var k in a)e.setAttribute(k,a[k]);document.head.appendChild(e)};
  if(!P)return add("meta",{name:"robots",content:"noindex"});
  document.title=P.n+" · Battle.net Warcraft 3 Player Profile · SaulApeMan";
  var set=function(s,v){var e=$(s);if(e)e.setAttribute("content",v)};
  set("meta[property=\"og:title\"]",document.title);
  set("meta[name=description]","Follow "+P.n+" on the Warcraft 3 ladder: current rank, MMR, wins and losses, and how it all changed day by day. Unofficial fan site.");
  add("link",{rel:"canonical",href:"https://saulapeman.com/bnet-ranking/player.html?p="+code})
}
function page(){
  if(!P){app.innerHTML='<div class="pw"><div class="pf"><div class="bx tt"><h1>'+t("profile")+"</h1></div><p>"+esc(t("missing"))+'</p><p><a href="ranking.html">'+t("ranking")+"</a></p></div></div>";return}
  var ks=Object.keys(CH);if(!CH[tab])tab=ks[0]||"";
  app.innerHTML='<div class="pw"><div><div class="pf"><div class="bx tt"><h1>'+t("profile")+"</h1>"+ORN+'</div><div class="bx id"><button class="av" type="button" aria-label="'+esc(t("show"))+'" title="'+esc(t("show"))+'"><img src="icons-large/'+P.ic+'.png" alt=""><span><svg viewBox="0 0 12 12"><path d="M0 0h5v5H0zM7 0h5v5H7zM0 7h5v5H0zM7 7h5v5H7z"/></svg></span></button><h2>'+esc(P.n)+"</h2></div>"+life()+'</div><button class="bk" type="button">'+t("back")+"</button></div>"+
    rank()+(ks.length?'<div class="pf ac"><div class="bx tt"><h1>'+t("activity")+'</h1><div class="tb'+(ks.length>1?" mny":"")+'">'+chips(ks,tab)+"</div>"+ORN+'</div><div class="am"></div></div>':'<div class="pf ac"><div class="bx tt"><h1>'+t("activity")+"</h1>"+ORN+"</div>"+idle()+"</div>")+
    '</div><dialog aria-label="'+esc(t("icons"))+'"><div class="dh"><h2>'+esc(P.n)+": "+t("icons")+'</h2><button type="button" aria-label="'+esc(t("close"))+'">&times;</button></div><div class="dbd"></div></dialog>';
  var d=$("dialog"),im=$(".av img");im.onerror=function(){im.onerror=null;im.src="assets/favicon.png"};
  $(".av").onclick=function(){$(".dbd").innerHTML=icons();d.showModal()};$(".dh button").onclick=function(){d.close()};d.onclick=function(ev){if(ev.target===d)d.close()};
  $(".bk").onclick=function(){if(history.length>1&&document.referrer.indexOf(location.origin)===0)history.back();else location.href="ranking.html"};
  all(".rk .fl button").forEach(function(b){b.onclick=function(){fil=b.dataset.m;all(".rk .fl button").forEach(function(x){x.setAttribute("aria-pressed",x===b)});all(".rk .md").forEach(function(x){x.hidden=fil!=="All"&&x.dataset.g!==fil});$(".rl").scrollTop=0}});
  all(".ac .tt .tb button").forEach(function(b){b.onclick=function(){tab=b.dataset.m;all(".ac .tt .tb button").forEach(function(x){x.setAttribute("aria-pressed",x===b)});view()}});
  fit();tabs();view()
}
document.addEventListener("click",function(ev){var l=$(".tsl");if(l&&!l.hidden&&!ev.target.closest(".ts")){l.hidden=true;$(".tsb").setAttribute("aria-expanded",false)}});
addEventListener("resize",function(){fit();tabs();chart()});
function go(){P=(window.PROFILES||{})[code]||null;CH=P?P.ch:{};head();B.start(page)}
if(/^[0-9a-f]{8}$/.test(code)){var s=document.createElement("script");s.src="data/p/"+code.slice(0,2)+".js?v="+(document.body.getAttribute("data-v")||"");s.onload=s.onerror=go;document.head.appendChild(s)}else go();
})();
