(function(){
var D=window.SITE_DATA,TR=window.I18N||{},LANGS=['en','zh','ko','pl','de'],L='';
try{L=localStorage.getItem('lang')||''}catch(e){}
if(LANGS.indexOf(L)<0)L='en';
var QS=new URLSearchParams(location.search);
if(LANGS.indexOf(QS.get('lang'))>=0)L=QS.get('lang');
var T=function(pl,en){return L=='pl'?pl:L=='en'?en:((TR[en]||{})[L]||en)};
function ins(s,v){return s.replace(/\{(\w+)(?:\|([^|}]*)\|([^|}]*)\|([^}]*))?\}/g,function(_,k,a,b,c){var n=v[k];if(a===undefined)return typeof n=='number'?snf(n):n;return n==1?a:n%10>1&&n%10<5&&(n%100<12||n%100>14)?b:c})}
function un(m,n){return m.indexOf('arranged')>=0?ins(T('{n|drużyna|drużyny|drużyn}','teams'),{n:n}):ins(T('{n|wpis|wpisy|wpisów}','ladder entries'),{n:n})}
var RC={Human:'Human','Orc':'Orc','Undead':'Undead','Night Elf':'NightElf','Random':'Random'};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function rn(r){return r?((D.race_names[L]||{})[r]||r):'—'}
function icon(id){var i=D.icons[id];if(!i)return '';return '<img class="ic" src="icons/icon-'+id+'.png" alt="" title="'+esc(i[L]||i.en)+'" loading="lazy">'}
function iname(id){var i=D.icons[id];return i?(i[L]||i.en):id}
function nm(n,img,rk){if(n!=null)return esc(n);if(img)return '<img class="nm" src="'+esc(img)+'" alt="'+esc(T('nazwa (obrazek)','name (picture)'))+'" title="'+esc(T('nazwa (obrazek)','name (picture)'))+'" loading="lazy">';return '<span class="dim">—</span>'}
var PWAIT={},NEED=[];
function part(k){var P=window.SITE_PARTS||{};if(!P[k])return false;if(k=='w3c'){D.w3c=P[k].w3c;D.w3c_rt=P[k].w3c_rt}else D.modes[k]=P[k];return true}
function has(ks){
 NEED=ks;
 var miss=ks.filter(function(k){return !part(k)}),root=document.getElementById('app');if(!miss.length){root.classList.remove('wait');return true}
 if(root.firstChild)root.classList.add('wait');else root.innerHTML='<p class="dim">…</p>';
 miss.forEach(function(k){if(PWAIT[k])return;PWAIT[k]=1;(function go(n){
  if(NEED.indexOf(k)<0){PWAIT[k]=0;return}
  var s=document.createElement('script');s.src='data/'+(k=='w3c'?k:'m-'+k)+'.js?v='+(document.body.getAttribute('data-v')||'')+(n?'&r='+n:'');
  s.onload=s.onerror=function(){s.remove();
   if(NEED.indexOf(k)<0){PWAIT[k]=0;return}
   if((window.SITE_PARTS||{})[k]){PWAIT[k]=0;if(NEED.every(function(x){return window.SITE_PARTS[x]})){render();anchor()}return}
   if(n<3)return setTimeout(function(){go(n+1)},800*(n+1));
   PWAIT[k]=0;root.classList.remove('wait');root.innerHTML='<p><button type="button" class="again">⟳</button></p>';root.querySelector('.again').onclick=function(){root.innerHTML='';render()}};
  document.head.appendChild(s)})(0)});
 return false}
function anchor(){if(location.hash){var h=document.getElementById(location.hash.slice(1));if(h)h.scrollIntoView()}}
function pls(m){var x=(window.PROFILE_LINKS||{})[m];return x&&D.modes[m]&&x.d==D.modes[m].date?x.r:null}
function pfc(m,k){var x=pls(m);if(!x)return '';x=x[k];return '<td class="pfc">'+(x?'<a class="pfb" href="player.html?p='+x+'" title="'+esc(T('Otwórz profil gracza','Open the player profile'))+'">P</a>':'<span class="pfb off" title="'+esc(T('Profil jeszcze niezeskanowany','Profile not scanned yet'))+'">P</span>')+'</td>'}
function plink(m,k,h){var x=pls(m);x=x&&x[k];return x?'<a class="plk" href="player.html?p='+x+'">'+h+'</a>':h}
function rc(r){return '<span class="'+(RC[r]||'')+'">'+esc(rn(r))+'</span>'}
function sgn(v){return '<span class="'+(v>0?'up':v<0?'down':'dim')+'">'+(v>0?'+':'')+v+'</span>'}
function modeLabel(m){return m}
function setLang(l){L=l;try{localStorage.setItem('lang',l)}catch(e){}render()}
function chrome(){
 document.querySelectorAll('[data-pl]').forEach(function(e){e.innerHTML=T(e.getAttribute('data-pl'),e.getAttribute('data-en'))});
 document.documentElement.lang=L=='zh'?'zh-Hans':L;
 document.querySelectorAll('.lang button[data-l]').forEach(function(b){var on=b.dataset.l==L;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')});
}
function hist(el,m,race){
 var h=D.modes[m].hist,idx=race?D.races.indexOf(race)+2:1,mx=0;
 h.forEach(function(r){mx=Math.max(mx,r[idx])});
 var w=Math.max(h.length*22+50,320),H=200,s='<svg viewBox="0 0 '+w+' '+(H+30)+'" width="100%" role="img">';
 h.forEach(function(r,i){var bh=mx?Math.round(r[idx]/mx*(H-10)):0,x=40+i*22;
  s+='<rect x="'+x+'" y="'+(H-bh)+'" width="19" height="'+bh+'" fill="'+(race?'var(--'+RC[race]+')':'var(--gold)')+'"><title>'+r[0]+(r[0]<0?' – ':'-')+(r[0]+D.bin-1)+': '+r[idx]+'</title></rect>';
  if(i%3==0)s+='<text x="'+(x+9)+'" y="'+(H+14)+'" text-anchor="middle">'+r[0]+'</text>'});
 s+='<text x="2" y="12">'+mx+'</text><text x="2" y="'+H+'">0</text></svg>';el.innerHTML=s}
function games(r){return r[4]==null||r[5]==null?null:r[4]+r[5]}
function qv(v){return v==null?'<span class="dim" title="'+esc(T('nie udało się odczytać ze zrzutu','could not be read from the screenshot'))+'">?</span>':v}
function qa(r){return r&&r[10]?'<span class="qa" title="'+esc(T('odczyt do sprawdzenia','reading to be checked'))+'"></span>':''}
var SORTS={rank:function(r){return r[0]},mmr:function(r){return r[3]},games:games,wins:function(r){return r[4]},losses:function(r){return r[5]},wr:function(r){var g=games(r);return g?r[4]/g:0},level:function(r){return r[6]||0}};
function lgname(id){var l=D.leagues[id];if(!l)return '?';var nm=l[L=='en'?'name':L]||l.name;return nm||T('Dywizja ','Division ')+l.n}
function lgopt(id){var l=D.leagues[id];return l&&l.name?lgname(id)+' ('+T('Dywizja ','Division ')+l.n+')':lgname(id)}
function lgcell(id){var l=D.leagues[id];if(!l)return '<span class="dim">–</span>';return (l.img?'<img class="lg" src="'+esc(l.img)+'" alt="'+esc(lgname(id))+'" title="'+esc(lgname(id))+'" loading="lazy">':'')+'<span class="lgn">'+esc(lgname(id))+'</span>'}
function knownMap(m){var k={};(m.known||[]).forEach(function(x){(k[x[0]]=k[x[0]]||[]).push(x)});return k}
function knownBadge(ks,name){return (ks||[]).map(function(k){return knownBadge1(k,name)}).join('')}
function knownBadge1(k,name){if(!k)return '';var same=name&&name.toLowerCase()==k[2].toLowerCase();
 return ' <span class="kn '+(k[1]=='p'?'kp':'kf')+'" title="'+esc(k[1]=='p'?T('Zawodowiec – czołówka rankingu Elo warcraft3.info','Pro player – top of the warcraft3.info Elo ranking'):T('Znany gracz','Famous player'))+': '+esc(k[2])+'">'+(k[1]=='p'?'PRO':'★')+(same?'':' · '+esc(k[2]))+'</span>'}
function pgSlice(st,rows){st.pn=Math.max(1,Math.ceil(rows.length/100));st.pg=Math.min(Math.max(0,st.pg||0),st.pn-1);return rows.slice(st.pg*100,st.pg*100+100)}
function pgBar(st,rows,F,all,b){
 var nf=function(v){return v.toLocaleString(locFor())},R=pgSlice(st,rows),a=st.pg*100+1,z=a+R.length-1;
 function B(k,to,ch,lab,off){return '<button type="button" class="pgb" data-k="'+k+(b?'b':'t')+'" data-pg="'+to+'" aria-label="'+esc(lab)+'" title="'+esc(lab)+'"'+(off?' disabled':'')+'>'+ch+'</button>'}
 return '<div class="pgr'+(b?' bot':'')+'"><div class="pgn">'+B('f',0,'«',T('pierwsza strona','first page'),!st.pg)+B('p',st.pg-1,'‹',T('poprzednia strona','previous page'),!st.pg)+
  '<label>'+T('Strona','Page')+' <input class="pgi" inputmode="numeric" autocomplete="off" value="'+(st.pg+1)+'"></label><span class="dim">/ '+nf(st.pn)+'</span>'+
  B('n',st.pg+1,'›',T('następna strona','next page'),st.pg>=st.pn-1)+B('l',st.pn-1,'»',T('ostatnia strona','last page'),st.pg>=st.pn-1)+
  '<span class="dim pgc">'+(R.length?nf(a)+'–'+nf(z):'0')+T(' z ',' of ')+nf(rows.length)+'</span></div>'+
  (b?'':'<div class="pgj"><label>'+T('Skocz do','Jump to')+' <input id="pj" autocomplete="off" placeholder="'+esc(T('miejsce # albo gracz','rank # or player'))+'"></label><div id="pjl" class="pjl" hidden></div></div>')+'</div>'}
function pgHl(st,r){return st.hl!=null&&st.hl==r?' class="jhl" id="jhl"':''}
function pgBind(st,rows,F,draw){
 var pj=document.getElementById('pj'),pl=document.getElementById('pjl');
 function go(p,hl,key){st.pg=p;st.hl=hl==null?null:hl;draw();var x=document.getElementById('jhl'),k=key&&document.querySelector('.pgb[data-k="'+key+'"]');
  if(x)x.scrollIntoView({block:'center',behavior:'instant'});else if(!key||key.slice(-1)=='b')document.querySelector('.pgr').scrollIntoView({block:'start',behavior:'instant'});
  if(k&&!k.disabled)k.focus({preventScroll:true})}
 function toRank(n){if(!rows.length)return;for(var i=0,b=0;i<rows.length;i++)if(Math.abs(F.rank(rows[i])-n)<Math.abs(F.rank(rows[b])-n))b=i;go(Math.floor(b/100),F.rank(rows[b]))}
 function num(v){v=v.trim().replace(/^#/,'').replace(/[ .,]/g,'');return /^[0-9]+$/.test(v)?+v:null}
 function hits(){var v=pj.value.trim().toLowerCase();if(!v||num(v)!=null&&v.charAt(0)=='#')return [];
  var w=function(r){var x=F.find(r).toLowerCase();return x==v||x.split(' ')[0]==v?0:x.indexOf(v)==0?1:2};
  return rows.filter(function(r){return F.find(r).toLowerCase().indexOf(v)>=0}).map(function(r){return [w(r),F.rank(r),r]}).sort(function(a,b){return a[0]-b[0]||a[1]-b[1]}).map(function(x){return x[2]})}
 function list(){var h=hits();pl.innerHTML=h.slice(0,8).map(function(r){return '<button type="button" data-r="'+F.rank(r)+'"><b>#'+F.rank(r).toLocaleString(locFor())+'</b>'+F.row(r)+'</button>'}).join('')+(h.length>8?'<span class="dim">+ '+(h.length-8).toLocaleString(locFor())+'</span>':'');
  pl.hidden=!h.length;pl.querySelectorAll('button').forEach(function(a){a.onclick=function(){toRank(+a.dataset.r)}})}
 document.querySelectorAll('.pgb').forEach(function(b){b.onclick=function(){go(+b.dataset.pg,null,b.dataset.k)}});
 document.querySelectorAll('.pgi').forEach(function(x){x.onfocus=function(){x.select()};x.onchange=function(){var n=num(x.value);go(n==null?st.pg:n-1)}});
 pj.oninput=list;pj.onfocus=list;
 pj.onkeydown=function(e){if(e.key=='Escape'){pl.hidden=true;return}if(e.key=='ArrowDown'){var f=pl.querySelector('button');if(f){e.preventDefault();f.focus()}return}
  if(e.key!='Enter')return;e.preventDefault();var n=num(pj.value),a=pl.querySelector('button');if(n!=null)toRank(n);else if(a)toRank(+a.dataset.r)};
 pl.onkeydown=function(e){var A=[].slice.call(pl.querySelectorAll('button')),i=A.indexOf(document.activeElement);
  if(e.key=='ArrowDown'&&A[i+1])A[i+1].focus();else if(e.key=='ArrowUp')(A[i-1]||pj).focus();else if(e.key=='Escape'){pj.focus();pl.hidden=true}else return;e.preventDefault()};
 pj.parentNode.parentNode.addEventListener('focusout',function(e){if(!this.contains(e.relatedTarget))pl.hidden=true})}
function rankingPage(){
 var root=document.getElementById('app'),ms=Object.keys(D.modes);
 var st=window._st=window._st||{m:QS.get('mode')||'1v1',race:QS.get('race')||'',icon:QS.get('icon')||'',league:QS.get('league')||'',q:QS.get('q')||'',sort:SORTS[QS.get('sort')]?QS.get('sort'):'rank',dir:QS.get('dir')=='-1'?-1:1,min:+QS.get('min')||0,pg:0,who:QS.get('who')||''};
 if(!D.modes[st.m])st.m='1v1';
 if(!has([st.m]))return;
 var m=D.modes[st.m];
 var sopts=[['rank',T('miejsce w rankingu','ladder rank')],['mmr','MMR'],['games',T('liczba gier','games played')],['wins',T('wygrane','wins')],['losses',T('przegrane','losses')],['wr',T('% wygranych','win %')],['level',T('poziom','level')]];
 var o='<div class="ctl"><label>'+T('Tryb','Mode')+' <select id="fm">'+ms.map(function(x){return'<option'+(x==st.m?' selected':'')+'>'+x+'</option>'}).join('')+'</select></label>';
 o+='<label>'+T('Rasa','Race')+' <select id="fr"><option value="">'+T('wszystkie','all')+'</option>'+D.races.map(function(r){return'<option class="'+(RC[r]||'')+'" value="'+r+'"'+(r==st.race?' selected':'')+'>'+esc(rn(r))+'</option>'}).join('')+'</select></label>';
 var ICS=m.icons.slice().sort(function(x,y){return iname(x[0]).localeCompare(iname(y[0]),locFor())});
 o+='<label>'+T('Ikona','Icon')+' <span class="isel"><select id="fi" hidden><option value="">'+T('wszystkie','all')+'</option>'+ICS.map(function(i){return'<option value="'+i[0]+'"'+(i[0]==st.icon?' selected':'')+'>'+esc(iname(i[0]))+' ('+i[1]+')</option>'}).join('')+'</select><button type="button" id="fib" class="isb" aria-haspopup="listbox" aria-expanded="false" aria-controls="fil">'+(st.icon&&D.icons[st.icon]?icon(st.icon)+esc(iname(st.icon)):T('wszystkie','all'))+'<b>▾</b></button><div id="fil" class="isl" role="listbox" aria-label="'+esc(T('Ikona','Icon'))+'" hidden><a role="option" tabindex="-1" aria-selected="'+(st.icon?'false':'true')+'" data-v="">'+T('wszystkie','all')+'</a>'+ICS.map(function(i){return'<a role="option" tabindex="-1" aria-selected="'+(i[0]==st.icon)+'" data-v="'+i[0]+'"'+(i[0]==st.icon?' class="on"':'')+'>'+icon(i[0])+esc(iname(i[0]))+' <span class="dim">('+i[1]+')</span></a>'}).join('')+'</div></span></label>';
 o+='<label>'+T('Liga','League')+' <select id="fl"><option value="">'+T('wszystkie','all')+'</option>'+Object.keys(D.leagues).map(function(k){return'<option value="'+k+'"'+(k==st.league?' selected':'')+'>'+lgopt(k)+'</option>'}).join('')+'</select></label>';
 o+='<label>'+T('Gracze','Players')+' <select id="fk">'+[['',T('wszyscy','all')],['p',T('zawodowcy','pro players')],['f',T('znani','famous')],['pf',T('zawodowcy i znani','pro + famous')]].map(function(x){return'<option value="'+x[0]+'"'+(x[0]==st.who?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select></label>';
 o+='<label>'+T('Szukaj','Search')+' <input id="fq" value="'+esc(st.q)+'" placeholder="'+T('nazwa','name')+'"></label>';
 o+='<label>'+T('Sortuj','Sort')+' <select id="fs">'+sopts.map(function(x){return'<option value="'+x[0]+'"'+(x[0]==st.sort?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select></label>';
 o+='<label><select id="fd"><option value="1"'+(st.dir==1?' selected':'')+'>'+T('rosnąco','ascending')+'</option><option value="-1"'+(st.dir==-1?' selected':'')+'>'+T('malejąco','descending')+'</option></select></label>';
 o+='<label>'+T('Min. gier','Min. games')+' <input id="fg" type="number" min="0" value="'+st.min+'" style="width:80px"></label></div>';
 var KN=knownMap(m),MV=null,DZ=null;
 function dzc(v){if(v==null)return '<td class="n dz"><span class="dim">–</span></td>';
  var gt=typeof v!='number',n=gt?parseInt(String(v).replace(/[^0-9]/g,''),10):v;
  var c=(n===0&&!gt)?' d0':(gt?n>=14:n>14)?' d14':(gt?n>=7:n>7)?' d7':'';return '<td class="n dz'+c+'">'+esc(String(v))+'</td>'}
 if(m.days){DZ={};m.top.forEach(function(r,i){DZ[r[0]]=m.days[i]})}
 if(st.sort=='rank'&&m.moves){MV={};m.moves.r.forEach(function(x){MV[x[0]]=x[1]})}
 function mvc(r){if(!MV)return '';if(r[0]>100)return '<i class="mv"></i>';var p=MV[r[0]];
  if(p===undefined)return '<i class="mv un" title="'+esc(T('brak pary w porównywanym skanie - poprzednie miejsce nieznane','no match in the compared scan - previous place unknown'))+'">?</i>';
  if(p===0)return '<i class="mv nw" title="'+esc(T('nowy w rankingu','new on the ladder'))+'">'+T('NOWY','NEW')+'</i>';
  var d=p-r[0],t=' title="'+esc(T('poprzednio #','previously #')+p+' · '+T('skan ','scan ')+sdd(m.moves.from))+'"';
  return d>0?'<i class="mv up"'+t+'>▲'+d+'</i>':d<0?'<i class="mv dn"'+t+'>▼'+(-d)+'</i>':'<i class="mv eq"'+t+'>–</i>'}
 var rows=m.top.filter(function(r){var k=KN[r[0]]||[];return(!st.race||r[2]==st.race)&&(!st.icon||r[7]==st.icon)&&(!st.league||r[9]==st.league)
  &&(!st.who||k.some(function(x){return st.who.indexOf(x[1])>=0}))
  &&(!st.q||((r[1]||'')+' '+k.map(function(x){return x[2]}).join(' ')).toLowerCase().indexOf(st.q.toLowerCase())>=0)&&games(r)>=st.min});
 var f=SORTS[st.sort];rows=rows.slice().sort(function(a,b){return(f(a)-f(b))*st.dir||a[0]-b[0]});
 if(m.sample||m.partial)o+='<p class="small">'+(m.sample?T('Próbka: tylko pierwsze strony rankingu.','Sample: first pages of the ladder only.'):'')+(m.partial?(m.sample?' ':'')+'<b class="down">'+(function(w){return w.charAt(0).toUpperCase()+w.slice(1)})(T('skan niepełny – część rankingu','incomplete scan – part of the ladder only'))+'</b>':'')+'</p>';
 if(MV){var ma=D.activity[st.m],mvd=dd(m.moves.from);if(mvd==dd(m.date)&&ma&&ma.from==m.moves.from&&ma.t0)mvd+=' '+hm(ma.t0[1])}
 var PGF={rank:function(r){return r[0]},find:function(r){return (r[1]||'')+' '+(KN[r[0]]||[]).map(function(x){return x[2]}).join(' ')},row:function(r){return icon(r[7])+'<span class="pjn">'+nm(r[1],r[8],r[0])+'</span>'+rc(r[2])+'<i>'+(r[3]==null?'':r[3]+' MMR')+'</i>'}};
 if(MV&&rows.some(function(r){return r[0]<=100}))o+='<p class="dim small mvn"'+(pgSlice(st,rows).some(function(r){return r[0]<=100})?'':' style="visibility:hidden" aria-hidden="true"')+'>'+T('▲▼ zmiana miejsca względem skanu z ','▲▼ change of place since the scan of ')+esc(mvd)+T(', tylko top 100.',', top 100 only.')+'</p>';
 var PF=!!pls(st.m);
 o+=pgBar(st,rows,PGF,m.top.length);
 o+='<div class="tw"><table class="'+(DZ?'hdz':'')+(PF?' hpf':'')+'"><tr><th class="rk">#</th>'+(DZ?'<th class="n dz" title="'+esc(T('Ile dni temu ten wpis (ten tryb, ta rasa) ostatnio grał. >59 = ani jednej gry przez 59 dni, odkąd go śledzimy; >0 = widzimy go od dziś. – = brak danych.','Days since this ladder entry (this mode, this race) last played. >59 = no game in the 59 days we have followed it; >0 = first seen today. – = unknown.'))+'">'+T('Dni','Days')+'</th>':'')+(PF?'<th class="pfc"><span class="pfh">'+T('Profil','Profile')+'</span></th>':'')+'<th>'+T('Gracz','Player')+'</th>'+(Object.keys(D.leagues).length?'<th>'+T('Liga','League')+'</th>':'')+'<th class="n">'+T('Lvl','Lvl')+'</th><th>'+T('Rasa','Race')+'</th><th class="n">MMR</th><th class="n">'+T('Wygr.','Wins')+'</th><th class="n">'+T('Przegr.','Losses')+'</th><th class="n">'+T('Gry','Games')+'</th><th class="n">%</th>'+'</tr>';
 pgSlice(st,rows).forEach(function(r){var g=games(r);o+='<tr'+pgHl(st,r[0])+'><td class="rk"><b class="rn">'+r[0]+'</b>'+mvc(r)+'</td>'+(DZ?dzc(DZ[r[0]]):'')+pfc(st.m,r[0])+'<td class="pn">'+icon(r[7])+plink(st.m,r[0],nm(r[1],r[8],r[0]))+qa(r)+knownBadge(KN[r[0]],r[1])+'</td>'+(Object.keys(D.leagues).length?'<td>'+lgcell(r[9])+'</td>':'')+'<td class="n">'+(r[6]==null?'<span class="dim">–</span>':r[6])+'</td><td>'+rc(r[2])+'</td><td class="n">'+qv(r[3])+'</td><td class="n">'+qv(r[4])+'</td><td class="n">'+qv(r[5])+'</td><td class="n">'+qv(g)+'</td><td class="n">'+(g==null?qv(null):(g?Math.round(100*r[4]/g):0))+'</td>'+'</tr>'});
 o+='</table></div>'+pgBar(st,rows,PGF,m.top.length,1);
 var at=st.m.indexOf('arranged')>=0;
 o+='<h2>'+T('Rozkład MMR','MMR distribution')+'</h2><div class="'+(at?'':'grid2')+'"><div id="h1" class="card"></div>'+(at?'':'<div id="h2" class="card"></div>')+'</div>';
 root.innerHTML=o;
 hist(document.getElementById('h1'),st.m,'');
 if(!at){var r2=st.race||'Orc';document.getElementById('h2').insertAdjacentHTML('afterbegin','<b class="'+RC[r2]+'">'+esc(rn(r2))+'</b>');
  var w=document.createElement('div');document.getElementById('h2').appendChild(w);hist(w,st.m,r2)}
 function rd(){st.league=document.getElementById('fl').value;st.who=document.getElementById('fk').value;st.m=document.getElementById('fm').value;st.race=document.getElementById('fr').value;st.sort=document.getElementById('fs').value;st.dir=+document.getElementById('fd').value;st.min=+document.getElementById('fg').value||0;st.pg=0;st.hl=null}
 ['fm','fr','fs','fd','fg','fi','fl','fk'].forEach(function(id){document.getElementById(id).onchange=function(){var pm=st.m;rd();st.icon=(id=='fm'&&pm!=st.m)?'':document.getElementById('fi').value;rankingPage()}});
 (function(){var fb=document.getElementById('fib'),fl=document.getElementById('fil'),fi=document.getElementById('fi');
  function items(){return [].slice.call(fl.querySelectorAll('a'))}
  function open(f){fl.hidden=false;fb.setAttribute('aria-expanded','true');var a=fl.querySelector('.on')||items()[0];(f||a).focus();(f||a).scrollIntoView({block:'nearest'})}
  function close(back){fl.hidden=true;fb.setAttribute('aria-expanded','false');if(back)fb.focus()}
  function pick(a){close(false);fi.value=a.getAttribute('data-v');fi.onchange();var n=document.getElementById('fib');if(n)n.focus()}
  fb.onclick=function(e){e.preventDefault();e.stopPropagation();fl.hidden?open():close(true)};
  fb.onkeydown=function(e){if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();open()}};
  fl.onclick=function(e){var a=e.target.closest('a');if(!a)return;e.preventDefault();pick(a)};
  fl.onkeydown=function(e){var L=items(),k=L.indexOf(document.activeElement),j=k;
   if(e.key=='ArrowDown')j=Math.min(L.length-1,k+1);else if(e.key=='ArrowUp')j=Math.max(0,k-1);else if(e.key=='Home')j=0;else if(e.key=='End')j=L.length-1;
   else if(e.key=='PageDown')j=Math.min(L.length-1,k+10);else if(e.key=='PageUp')j=Math.max(0,k-10);
   else if(e.key=='Enter'||e.key==' '){e.preventDefault();if(k>=0)pick(L[k]);return}
   else if(e.key=='Escape'){e.preventDefault();close(true);return}
   else if(e.key=='Tab'){close(false);return}
   else if(e.key.length==1&&/\S/.test(e.key)){var c=e.key.toLowerCase();for(var n=1;n<=L.length;n++){var x=L[(k+n)%L.length];if(x.textContent.trim().toLowerCase().indexOf(c)==0){j=(k+n)%L.length;break}}}
   else return;e.preventDefault();if(L[j]){L[j].focus();L[j].scrollIntoView({block:'nearest'})}};
  document.addEventListener('click',function c(e){if(!fl.isConnected){document.removeEventListener('click',c);return}if(!fl.contains(e.target)&&!fb.contains(e.target))close(false)})})();
 var q=document.getElementById('fq');q.oninput=function(){st.q=q.value;st.pg=0;st.hl=null;var p=q.selectionStart;rankingPage();var n=document.getElementById('fq');n.focus();n.setSelectionRange(p,p)};
 pgBind(st,rows,PGF,rankingPage);
}
function best(rows,f,dir,n){var c=function(a,b){return(f(b)-f(a))*dir||a[0]-b[0]};if(n>1)return rows.slice().sort(c).slice(0,n);return rows.length?[rows.reduce(function(a,b){return c(b,a)<0?b:a})]:[]}
function recRow(label,r,val){return r?'<tr><td>'+label+'</td><td>'+icon(r[7])+nm(r[1],r[8],r[0])+qa(r)+' <span class="dim">#'+r[0]+'</span></td><td class="n">'+val+'</td></tr>':''}
function recordsPage(){
 var root=document.getElementById('app'),ms=Object.keys(D.modes);
 var st=window._sr=window._sr||{m:'1v1',min:100};if(!D.modes[st.m])st.m='1v1';
 if(!has([st.m]))return;
 var m=D.modes[st.m],all=m.top;
 var o='<div class="ctl"><label>'+T('Tryb','Mode')+' <select id="rm">'+ms.map(function(x){return'<option'+(x==st.m?' selected':'')+'>'+x+'</option>'}).join('')+'</select></label><label>'+T('Min. gier do % wygranych','Min. games for win %')+' <input id="rg" type="number" min="1" value="'+st.min+'" style="width:80px"></label></div>';
 if(m.sample||m.partial)o+='<p class="small">'+(m.sample?T('Próbka pierwszych stron, rekordy dotyczą tylko jej.','Sample of the first pages, records cover it only.'):'')+(m.partial?(m.sample?' ':'')+'<b class="down">'+(function(w){return w.charAt(0).toUpperCase()+w.slice(1)})(T('skan niepełny – rekordy dotyczą tylko odczytanej części','incomplete scan – records cover the read part only'))+'</b>':'')+'</p>';
 var groups=[['',T('Wszystkie rasy','All races')]].concat(D.races.map(function(r){return[r,rn(r)]}));
 o+='<div class="grid2">';
 groups.forEach(function(g){
  var rs=g[0]?all.filter(function(r){return r[2]==g[0]}):all;if(!rs.length)return;
  var wr=rs.filter(function(r){return games(r)>=st.min});
  var avg=Math.round(rs.reduce(function(a,r){return a+r[3]},0)/rs.length);
  var lv=best(rs,SORTS.level,1,1)[0],hi=best(rs,SORTS.mmr,1,1)[0],lo=best(rs,SORTS.mmr,-1,1)[0],mg=best(rs,games,1,1)[0],mw=best(rs,SORTS.wins,1,1)[0],ml=best(rs,SORTS.losses,1,1)[0];
  var bw=wr.length?best(wr,SORTS.wr,1,1)[0]:null,ww=wr.length?best(wr,SORTS.wr,-1,1)[0]:null;
  o+='<div><h2 class="'+(RC[g[0]]||'')+'">'+esc(g[1])+' · '+rs.length.toLocaleString(locFor())+'</h2><div class="tw"><table>'
   +recRow(T('Najwyższy MMR','Highest MMR'),hi,hi[3])
   +recRow(T('Najniższy MMR','Lowest MMR'),lo,lo[3])
   +recRow(T('Najwięcej gier','Most games'),mg,games(mg))
   +recRow(T('Najwięcej wygranych','Most wins'),mw,mw[4])
   +recRow(T('Najwięcej przegranych','Most losses'),ml,ml[5])
   +(bw?recRow(T('Najlepszy % wygranych','Best win %'),bw,(Math.round(SORTS.wr(bw)*1000)/10).toLocaleString(locFor())+'%'):'')
   +(ww?recRow(T('Najgorszy % wygranych','Worst win %'),ww,(Math.round(SORTS.wr(ww)*1000)/10).toLocaleString(locFor())+'%'):'')
   +(lv&&lv[6]?recRow(T('Najwyższy poziom','Highest level'),lv,lv[6]):'')
   +'<tr><td>'+T('Średni MMR','Average MMR')+'</td><td></td><td class="n">'+avg+'</td></tr></table></div></div>'});
 o+='</div>';
 var pr=window._sp=window._sp||'';
 var pool=all.filter(function(r){return r[5]==0&&r[4]>0&&(!pr||r[2]==pr)});
 pool.sort(function(a,b){return b[4]-a[4]||b[3]-a[3]});
 o+='<h2>'+T('Bilanse bez porażki','Perfect records (no losses)')+'</h2><div class="ctl"><label>'+T('Rasa','Race')+' <select id="pr"><option value="">'+T('wszystkie','all')+'</option>'+D.races.map(function(r){return'<option class="'+(RC[r]||'')+'" value="'+r+'"'+(r==pr?' selected':'')+'>'+esc(rn(r))+'</option>'}).join('')+'</select></label><span class="dim">'+ins(T('{n} {n|wiersz|wiersze|wierszy} bez przegranej','{n} rows with no losses'),{n:pool.length})+'</span></div>';
 o+='<div class="tw"><table><tr><th class="n">#</th><th>'+T('Gracz','Player')+'</th><th>'+T('Rasa','Race')+'</th><th class="n">'+T('Wygrane','Wins')+'</th><th class="n">MMR</th><th class="n">'+T('Miejsce','Ladder rank')+'</th></tr>';
 pool.slice(0,10).forEach(function(r,i){o+='<tr><td class="n">'+(i+1)+'</td><td>'+icon(r[7])+nm(r[1],r[8],r[0])+qa(r)+'</td><td>'+rc(r[2])+'</td><td class="n">'+r[4]+'</td><td class="n">'+r[3]+'</td><td class="n">'+r[0]+'</td></tr>'});
 o+='</table></div><p class="dim">'+T('Kolejność: najwięcej wygranych bez porażki, potem wyższy MMR. Ta sama osoba może mieć kilka wierszy (po jednym na rasę i bramę).','Order: most wins without a loss, then higher MMR. The same person can have several rows (one per race and gateway).')+'</p>';
 o+='<p><a href="icons.html">'+T('Wszystkie ikony →','All icons →')+'</a></p>';
 var OM=D.omni||{all:[],modes:{}},omodes=Object.keys(OM.modes);
 if(OM.all.length){var AB={'Human':'HU','Orc':'ORC','Undead':'UD','Night Elf':'NE','Random':'RND'};
  var ok=window._so||'all';if(ok!='all'&&!OM.modes[ok])ok='all';var allv=ok=='all',list=allv?OM.all:OM.modes[ok];
  o+='<h2 id="omni">'+T('Wszędzie w rankingu','Everywhere on the ladder')+'</h2><p class="dim">'+(allv?T('BattleTagi z największą liczbą wpisów we wszystkich rankingach Battle.net razem (1v1, 2v2, 3v3, 4v4, FFA i drużyny zgrane – każda drużyna to jeden wpis; ostatnie pełne skany z odczytanymi tagami).','BattleTags with the most entries in all Battle.net ladders together (1v1, 2v2, 3v3, 4v4, FFA and arranged teams – each team is one entry; latest complete scans with tags read).'):T('BattleTagi z największą liczbą wpisów w rankingu ','BattleTags with the most entries in the ')+esc(ok)+T(' (osobny wpis na każdą rasę i bramę; najwyżej 15 = 5 ras × 3 bramy), ostatni pełny skan.',' ladder (a separate entry per race and gateway; at most 15 = 5 races × 3 gateways), latest complete scan.'))+'</p>';
  o+='<div class="ctl"><label>'+T('Tryb','Mode')+' <select id="om"><option value="all"'+(allv?' selected':'')+'>'+T('wszystkie tryby','all modes')+'</option>'+omodes.map(function(x){return'<option'+(x==ok?' selected':'')+'>'+x+'</option>'}).join('')+'</select></label>'+(omodes.length<5?'<span class="dim">'+T('Tagi odczytane na razie w: ','Tags read so far in: ')+esc(omodes.join(', '))+'</span>':'')+'</div>';
  o+='<div class="tw"><table><tr><th class="n">#</th><th>BattleTag</th><th class="n">'+T('Wpisy','Entries')+'</th><th>'+(allv?T('Tryby','Modes'):T('Rasy','Races'))+'</th><th class="n">'+T('Najlepszy MMR','Best MMR')+'</th>'+(allv?'':'<th class="n">'+T('Najlepsze miejsce','Best rank')+'</th>')+'</tr>';
  list.forEach(function(x,i){var det=allv?Object.keys(x.modes).map(function(k){return esc(k)+'×'+x.modes[k]}).join(', '):D.races.filter(function(r){return x.races[r]}).map(function(r){return '<span class="'+(RC[r]||'')+'" title="'+esc(rn(r))+'">'+AB[r]+'×'+x.races[r]+'</span>'}).join(', ');
   o+='<tr><td class="n">'+(i+1)+'</td><td>'+esc(x.tag)+'</td><td class="n">'+x.n+'</td><td>'+det+'</td><td class="n">'+x.mmr+'</td>'+(allv?'':'<td class="n">'+x.rank+'</td>')+'</tr>'});
  o+='</table></div>'}
 var TR=D.teams_rec||{top:[]};
 if(TR.top.length){
  o+='<h2 id="teams">'+T('W ilu drużynach','How many teams')+'</h2><p class="dim">'+T('BattleTagi grające w największej liczbie różnych składów w rankingach drużyn zgranych (arranged team). Ci sami gracze w innej kolejności to w grze osobna drużyna z własnym bilansem; tutaj liczą się raz w każdym trybie. Liczymy tylko graczy, których BattleTag znamy. Kont w co najmniej jednej drużynie: ','BattleTags that play in the most different line-ups on the arranged team ladders. The game lists the same players in another order as a separate team with its own record; here they count once in each mode. Only players whose BattleTag we know count. Accounts in at least one team: ')+TR.n.toLocaleString(locFor())+'.</p>';
  o+='<div class="tw"><table><tr><th class="n">#</th><th>BattleTag</th><th class="n">'+T('Drużyny','Teams')+'</th>'+TR.cols.map(function(c){return'<th class="n">'+esc(c)+'</th>'}).join('')+'<th>'+T('Najlepsza drużyna','Best team')+'</th></tr>';
  TR.top.forEach(function(x,i){var b=x.best,bm=D.modes[b[0]],br=bm?x.row:null;
   o+='<tr><td class="n">'+(i+1)+'</td><td>'+esc(x.tag)+'</td><td class="n"><b>'+x.n+'</b></td>'+TR.cols.map(function(c){return'<td class="n">'+(x.modes[c]||0)+'</td>'}).join('')+'<td class="small">'+(br?esc(b[0])+' #'+b[1]+' · '+nm(br[1],br[8],br[0])+' · MMR '+b[2]:'')+'</td></tr>'});
  o+='</table></div>'}
 root.innerHTML=o;
 document.getElementById('rm').onchange=function(){st.m=this.value;recordsPage()};var _om=document.getElementById('om');if(_om)_om.onchange=function(){window._so=this.value;recordsPage();var h=document.getElementById('omni');if(h)h.scrollIntoView()};document.getElementById('pr').onchange=function(){window._sp=this.value;recordsPage()};document.getElementById('rg').onchange=function(){st.min=+this.value||1;recordsPage()}}
function ictabs(st){return '<div class="ctl tabs"><button data-v="players" class="'+(st.view!='req'?'on':'')+'">'+T('Ikony graczy','Player icons')+'</button><button data-v="req" class="'+(st.view=='req'?'on':'')+'">'+T('Wymagania ikon','Icon requirements')+'</button></div>'}
function ictabsBind(st){document.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){st.view=b.getAttribute('data-v');iconsPage()}})}
function reqPage(st){
 if(!has(['1v1']))return;
 var root=document.getElementById('app'),o=ictabs(st);
 var cnt={};((D.modes['1v1']||{top:[]}).top).forEach(function(r){if(r[7])cnt[r[7]]=(cnt[r[7]]||0)+1});
 var cats=[['free',T('Darmowe ikony','Free icons')],['wins',T('Wygrane w grach rankingowych','Matchmaking wins')],['tournament',T('Wygrane w turniejach','Tournament wins')],['campaign',T('Ukończenie kampanii','Campaign completion')],['special',T('Ikony specjalne (wymaganie nieznane)','Special icons (requirement not shown)')]];
 var all=Object.keys(D.icons).filter(function(id){return D.icons[id].cat});
 var closed={};try{closed=JSON.parse(localStorage.getItem('rqClosed')||'{}')||{}}catch(e){closed=window._rqc||{}}
 o+='<div class="note">'+T('Co trzeba zrobić, aby odblokować każdą ikonę portretu, pogrupowane w kategorie. Liczba wpisów pochodzi z ostatniego skanu 1v1. Kliknij nagłówek, aby zwinąć lub rozwinąć grupę.','What you need to do to unlock each portrait icon, grouped by category. Ladder entry counts come from the latest 1v1 scan. Click a heading to fold or unfold a group.')+'</div>';
 o+='<div class="ctl rqnav"><span class="dim">'+T('Przejdź do:','Jump to:')+'</span>'+cats.filter(function(c){return all.some(function(id){return D.icons[id].cat==c[0]})}).map(function(c){
  return '<a href="#rq-'+c[0]+'" data-go="'+c[0]+'">'+c[1]+' <span class="dim">'+all.filter(function(id){return D.icons[id].cat==c[0]}).length+'</span></a>'}).join('')+
  '<span class="rqbtn"><button id="rqc">'+T('Zwiń wszystko','Collapse all')+'</button><button id="rqe">'+T('Rozwiń wszystko','Expand all')+'</button></span></div>';
 function sub(id){var c=D.icons[id];return c.cat=='wins'?rn(c.sub):c.cat=='free'?((c.sec||{})[L]||(c.sec||{}).en||''):''}
 function subKey(id){var c=D.icons[id];return c.cat=='wins'?(c.sub||''):c.cat=='free'?((c.sec||{}).en||''):''}
 cats.forEach(function(c){
  var ids=all.filter(function(id){return D.icons[id].cat==c[0]});if(!ids.length)return;
  o+='<details class="rqcat" id="rq-'+c[0]+'" data-k="'+c[0]+'"'+(closed[c[0]]?'':' open')+'><summary><h2>'+c[1]+' <span class="dim">('+ids.length+')</span></h2></summary>';
  var groups={},order=[];
  ids.forEach(function(id){var s=sub(id);if(!groups[s]){groups[s]=[];order.push(s)}groups[s].push(id)});
  order.forEach(function(s){
   var g=groups[s].sort(function(a,b){return (D.icons[a].n||0)-(D.icons[b].n||0)||iname(a).localeCompare(iname(b))});
   var grid='<div class="rqgrid">'+g.map(function(id){var i=D.icons[id],d=(i.desc||{})[L]||(i.desc||{}).en||T('Wymaganie nie jest podane w grze','Requirement is not shown in the game');
    return '<div class="rq"><img class="big" src="'+(i.big?'icons-large/'+id+'.png':'icons/icon-'+id+'.png')+'" alt="" loading="lazy"><b>'+esc(iname(id))+'</b><span>'+esc(d)+'</span><small>'+T('Wpisów w 1v1: ','Ladder entries in 1v1: ')+(cnt[id]||0).toLocaleString(locFor())+'</small></div>'}).join('')+'</div>';
   if(s){var k=c[0]+'|'+subKey(g[0]);o+='<details class="rqsub" data-k="'+esc(k)+'"'+(closed[k]?'':' open')+'><summary><h3>'+esc(s)+' <span class="dim">('+g.length+')</span></h3></summary>'+grid+'</details>'}
   else o+=grid});
  o+='</details>';
 });
 root.innerHTML=o;ictabsBind(st);
 function save(){window._rqc=closed;try{localStorage.setItem('rqClosed',JSON.stringify(closed))}catch(e){}}
 root.querySelectorAll('details[data-k]').forEach(function(d){d.addEventListener('toggle',function(){if(d.open)delete closed[d.dataset.k];else closed[d.dataset.k]=1;save()})});
 document.getElementById('rqc').onclick=function(){root.querySelectorAll('details[data-k]').forEach(function(d){d.open=false})};
 document.getElementById('rqe').onclick=function(){root.querySelectorAll('details[data-k]').forEach(function(d){d.open=true})};
 root.querySelectorAll('a[data-go]').forEach(function(x){x.onclick=function(e){e.preventDefault();var d=document.getElementById('rq-'+x.dataset.go);if(d){d.open=true;d.scrollIntoView({behavior:'smooth',block:'start'})}}});
}
function leagueIcons(m){
 if(!Object.keys(D.leagues).length)return '';
 var rows=m.top.filter(function(r){return r[7]&&r[9]}),lg=Object.keys(D.leagues).sort(),tot={},cnt={},all={};
 rows.forEach(function(r){tot[r[9]]=(tot[r[9]]||0)+1;all[r[7]]=(all[r[7]]||0)+1;var k=r[7]+'|'+r[9];cnt[k]=(cnt[k]||0)+1});
 lg=lg.filter(function(l){return (tot[l]||0)>=30});
 if(lg.length<2)return '';
 var top=Object.keys(all).sort(function(a,b){return all[b]-all[a]}).slice(0,15);
 function heat(p,mx){var a=mx?Math.min(1,p/mx):0;return ' style="background:rgba(231,194,90,'+(a*0.55).toFixed(2)+')"'}
 var o='<h2 id="byleague">'+T('Ikony według ligi','Icons by league')+'</h2><p class="dim">'+T('Udział wierszy rankingu w danej lidze, które używają ikony (%). Ligi z mniej niż 30 wierszami pominięto.','Share of ladder rows in each league that use the icon (%). Leagues with fewer than 30 rows are left out.')+'</p>';
 o+='<div class="tw"><table><tr><th>'+T('Ikona','Icon')+'</th>'+lg.map(function(l){return'<th class="n">'+lgcell(l)+'<br><span class="dim">'+tot[l].toLocaleString(locFor())+'</span></th>'}).join('')+'</tr>';
 top.forEach(function(id){var ps=lg.map(function(l){return (cnt[id+'|'+l]||0)/tot[l]*100}),mx=Math.max.apply(null,ps);
  o+='<tr><td>'+icon(id)+esc(iname(id))+'</td>'+ps.map(function(p){return'<td class="n"'+heat(p,mx)+'>'+snf(p,1)+'</td>'}).join('')+'</tr>'});
 o+='</table></div>';
 var cats=[['free',T('Darmowe ikony','Free icons')],['wins',T('Wygrane w grach rankingowych','Matchmaking wins')],['tournament',T('Wygrane w turniejach','Tournament wins')],['campaign',T('Ukończenie kampanii','Campaign completion')],['special',T('Ikony specjalne (wymaganie nieznane)','Special icons (requirement not shown)')]];
 var cc={};rows.forEach(function(r){var c=(D.icons[r[7]]||{}).cat;if(!c)return;var k=c+'|'+r[9];cc[k]=(cc[k]||0)+1});
 o+='<h2>'+T('Kategorie portretów według ligi','Portrait categories by league')+'</h2><p class="dim">'+T('Jak zdobyty jest portret, który gracze noszą w danej lidze (% wierszy).','How the portrait that players show in each league was unlocked (% of rows).')+'</p>';
 o+='<div class="tw"><table><tr><th>'+T('Kategoria','Category')+'</th>'+lg.map(function(l){return'<th class="n">'+lgcell(l)+'</th>'}).join('')+'</tr>';
 cats.forEach(function(c){var ps=lg.map(function(l){return (cc[c[0]+'|'+l]||0)/tot[l]*100}),mx=Math.max.apply(null,ps);
  o+='<tr><td>'+c[1]+'</td>'+ps.map(function(p){return'<td class="n"'+heat(p,mx)+'>'+snf(p,1)+'</td>'}).join('')+'</tr>'});
 return o+'</table></div>';
}
function iconsPage(){
 var root=document.getElementById('app'),ms=Object.keys(D.modes);
 var st=window._si=window._si||{m:QS.get('mode')||'all',race:QS.get('race')||'',league:QS.get('league')||'',q:QS.get('q')||'',min:+QS.get('min')||0,k:QS.get('sort')||'n',dir:QS.get('dir')=='1'?1:-1,view:QS.get('view')=='req'?'req':'players'};
 if(st.view=='req')return reqPage(st);
 if(!D.modes[st.m]&&st.m!='all')st.m='all';
 if(!has(st.m=='all'?ms:[st.m]))return;
 var m=st.m=='all'?{date:T('każdego trybu (najnowsze skany)','each mode (latest scans)'),top:[].concat.apply([],Object.keys(D.modes).map(function(k){return D.modes[k].top}))}:D.modes[st.m],hasL=Object.keys(D.leagues).length>0;
 var o=ictabs(st)+'<div class="ctl"><label>'+T('Tryb','Mode')+' <select id="im"><option value="all"'+(st.m=='all'?' selected':'')+'>'+T('wszystkie tryby','all modes')+'</option>'+ms.map(function(x){return'<option'+(x==st.m?' selected':'')+'>'+x+'</option>'}).join('')+'</select></label>';
 o+='<label>'+T('Rasa','Race')+' <select id="ir"><option value="">'+T('wszystkie','all')+'</option>'+D.races.map(function(r){return'<option class="'+(RC[r]||'')+'" value="'+r+'"'+(r==st.race?' selected':'')+'>'+esc(rn(r))+'</option>'}).join('')+'</select></label>';
 if(hasL)o+='<label>'+T('Liga','League')+' <select id="il"><option value="">'+T('wszystkie','all')+'</option>'+Object.keys(D.leagues).map(function(k){return'<option value="'+k+'"'+(k==st.league?' selected':'')+'>'+lgopt(k)+'</option>'}).join('')+'</select></label>';
 o+='<label>'+T('Szukaj','Search')+' <input id="iq" value="'+esc(st.q)+'" placeholder="'+T('nazwa ikony','icon name')+'"></label>';
 o+='<label>'+T('Min. wpisów','Min. ladder entries')+' <input id="in" type="number" min="0" value="'+st.min+'" style="width:80px"></label></div>';
 var skipped=m.top.filter(function(r){return !r[7]}).length;
 var rows=m.top.filter(function(r){return r[7]&&(!st.race||r[2]==st.race)&&(!st.league||r[9]==st.league)});
 var by={};
 Object.keys(D.icons).forEach(function(id){by[id]={id:id,n:0,s:0,mx:0,nm:{},rc:{}}});
 rows.forEach(function(r){var id=r[7]||'?';var e=by[id]=by[id]||{id:id,n:0,s:0,mx:0,nm:{},rc:{}};e.n++;e.s+=r[3];if(r[3]>e.mx)e.mx=r[3];if(r[1])e.nm[r[1].toLowerCase()]=1;e.rc[r[2]]=(e.rc[r[2]]||0)+1});
 var list=Object.keys(by).map(function(id){var e=by[id];e.names=Object.keys(e.nm).length;e.avg=e.n?Math.round(e.s/e.n):0;e.share=rows.length?e.n/rows.length*100:0;e.label=id=='?'?T('(nieznana ikona)','(unknown icon)'):iname(id);return e});
 var q=st.q.toLowerCase();
 list=list.filter(function(e){return e.n>=st.min&&(!q||e.label.toLowerCase().indexOf(q)>=0)});
 var key=function(e){return st.k=='label'?e.label.toLowerCase():st.k.indexOf('r:')==0?(e.rc[st.k.slice(2)]||0):e[st.k]};
 list.sort(function(a,b){var x=key(a),y=key(b);var c=x<y?-1:x>y?1:0;return (c*st.dir)||(b.n-a.n)});
 var cols=[['label',T('Ikona','Icon')],['n',T('Wpisy','Ladder entries')],['share','%'],['names',T('Różne nazwy','Distinct names')],['avg',T('Średni MMR','Average MMR')],['mx',T('Najwyższy MMR','Highest MMR')]].concat(D.races.map(function(r){return['r:'+r,rn(r)]}));
 o+='<div class="tw maintab"><table><tr><th class="n">#</th>'+cols.map(function(c,i){var on=c[0]==st.k;return'<th'+(i?' class="n"':'')+' style="cursor:pointer" data-k="'+c[0]+'">'+esc(c[1])+(on?(st.dir==1?' ▲':' ▼'):'')+'</th>'}).join('')+'</tr>';
 list.forEach(function(e,i){o+='<tr><td class="n">'+(i+1)+'</td><td>'+icon(e.id)+esc(e.label)+'</td><td class="n">'+e.n.toLocaleString(locFor())+'</td><td class="n">'+snf(e.share,1)+'</td><td class="n">'+e.names.toLocaleString(locFor())+'</td><td class="n">'+e.avg+'</td><td class="n">'+e.mx+'</td>'+D.races.map(function(r){return'<td class="n">'+(e.rc[r]||0).toLocaleString(locFor())+'</td>'}).join('')+'</tr>'});
 o+='</table></div><p class="dim">'+T('Wpisy = wiersze rankingu z tą ikoną; jedna osoba może mieć kilka wierszy (po jednym na rasę i bramę). Filtr rasy i ligi zmienia, w jakim gronie liczona jest popularność.','Ladder entries = ladder rows that use the icon; one person can have several rows (one per race and gateway). The race and league filters change the group in which popularity is counted.')+'</p>';
 if(skipped)o+='<p class="dim small">'+ins(T('Nie liczymy wierszy drużyn zgranych bez ikony: {n}','{n} arranged-team rows without an icon are not counted'),{n:skipped})+'</p>';
 o+=leagueIcons(m);
 root.innerHTML=o;ictabsBind(st);
 function rd(){st.m=document.getElementById('im').value;st.race=document.getElementById('ir').value;var l=document.getElementById('il');st.league=l?l.value:'';st.min=+document.getElementById('in').value||0;iconsPage()}
 ['im','ir','il','in'].forEach(function(id){var e=document.getElementById(id);if(e)e.onchange=rd});
 var qi=document.getElementById('iq');qi.oninput=function(){st.q=qi.value;var p=qi.selectionStart;iconsPage();var n=document.getElementById('iq');n.focus();n.setSelectionRange(p,p)};
 document.querySelectorAll('th[data-k]').forEach(function(th){th.onclick=function(){var k=th.getAttribute('data-k');if(st.k==k)st.dir=-st.dir;else{st.k=k;st.dir=k=='label'?1:-1}iconsPage()}});
}
function w3cByLeague(){
 var S=D.w3c_stats||{};if(!S.by_league||!S.by_league.length)return '';
 var o='<h2>'+T('W3Champions według ligi Battle.net','W3Champions by Battle.net league')+'</h2><p class="dim">'+ins(T('Ilu graczy rankingu 1v1 (po BattleTagu, liga z najlepszego wpisu) ma konto na W3Champions i grało w sezonie {n}.','How many 1v1 ladder players (by BattleTag, league of their best entry) have a W3Champions account and played in season {n}.'),{n:String(S.season)})+'</p>';
 o+='<div class="tw"><table class="w3bars"><tr><th>'+T('Liga','League')+'</th><th class="n">'+T('Gracze','Players')+'</th><th>'+T('Konto W3C','W3C account')+'</th><th>'+ins(T('Gra w sezonie {n}','Plays in season {n}'),{n:String(S.season)})+'</th><th>'+T('Najczęstsze ligi W3C','Most common W3C leagues')+'</th></tr>';
 S.by_league.forEach(function(x){var a=x[2]/x[1]*100,b=x[3]/x[1]*100,cr=(S.cross[x[0]]||[]).map(function(c){return esc(c[0])+' <span class="dim">'+c[1]+'</span>'}).join(', ');
  o+='<tr><td>'+lgcell(x[0])+'</td><td class="n">'+x[1].toLocaleString(locFor())+'</td><td><div class="pbar"><span style="width:'+a.toFixed(1)+'%"></span></div>'+snf(a,1)+'%</td><td><div class="pbar s"><span style="width:'+b.toFixed(1)+'%"></span></div>'+snf(b,1)+'%</td><td class="small">'+cr+'</td></tr>'});
 o+='</table></div>';
 if(S.rho!=null)o+='<p class="note">'+ins(T('Korelacja miejsc w obu rankingach (Spearman, 1 = ta sama kolejność) wynosi {r} dla {n} {n|gracza|graczy|graczy} sezonu {s}. Porównujemy tylko kolejność graczy, nie liczby MMR, bo skale są różne.','The rank correlation of the two ladders (Spearman, 1 = the same order) is {r} for {n} players of season {s}. Only the order of players is compared, not the MMR numbers, because the scales differ.'),{r:snf(S.rho,2),n:S.n,s:String(S.season)})+'</p>';
 return o}
function w3c2ByLeague(mode){
 var S=(D.w3c_rt||{})[mode]||{};if(!S.by_league||!S.by_league.length)return '';
 var o='<h2>'+T('W3Champions według ligi Battle.net','W3Champions by Battle.net league')+' · '+esc(mode)+'</h2><p class="dim">'+T('Ilu graczy rankingu ','How many players of the ')+esc(mode)+T(' (po BattleTagu, liga z najlepszego wpisu) grało kiedyś w ten tryb (Random Team) na W3Champions i ilu ma tam konto 1v1.',' ladder (by BattleTag, league of their best entry) have ever played this mode (Random Team) on W3Champions, and how many have a 1v1 account there.')+'</p>';
 o+='<div class="tw"><table class="w3bars"><tr><th>'+T('Liga','League')+'</th><th class="n">'+T('Gracze','Players')+'</th><th>'+T('Konto W3C ','W3C account ')+esc(mode)+'</th><th>'+T('Konto W3C 1v1','W3C 1v1 account')+'</th></tr>';
 S.by_league.forEach(function(x){var a=x[2]/x[1]*100,b=x[3]/x[1]*100;
  o+='<tr><td>'+lgcell(x[0])+'</td><td class="n">'+x[1].toLocaleString(locFor())+'</td><td><div class="pbar"><span style="width:'+a.toFixed(1)+'%"></span></div>'+snf(a,1)+'%</td><td><div class="pbar s"><span style="width:'+b.toFixed(1)+'%"></span></div>'+snf(b,1)+'%</td></tr>'});
 return o+'</table></div>'}
function w3cPage(){
 if(!has(['w3c']))return;
 var st=window._sw=window._sw||{mode:QS.get('mode')||'1v1',q:QS.get('q')||'',league:QS.get('league')||'',race:QS.get('race')||'',cur:QS.get('current')||'',sort:QS.get('sort')||'rank',dir:QS.get('dir')=='-1'?-1:1,pg:0};
 var RT=D.w3c_rt||{};if(st.mode!='1v1'&&!RT[st.mode])st.mode='1v1';
 var two=st.mode!='1v1',root=document.getElementById('app'),W=(two?RT[st.mode]:D.w3c)||{accounts:[],season:null};
 var q=st.q.toLowerCase();
 var keyf={rank:function(a){return a.rank},bmmr:function(a){return a.bmmr},wmmr:function(a){return a.wmmr||0},level:function(a){return a.level||0},season:function(a){return a.season||0},name:function(a){return (a.name||a.tag).toLowerCase()}};
 var list=W.accounts.filter(function(a){
  return (!q||a.tag.toLowerCase().indexOf(q)>=0||(a.name||'').toLowerCase().indexOf(q)>=0)&&(!st.league||a.bleague==st.league)&&(!st.race||a.race==st.race)&&(!st.cur||(st.cur=='1')==!!a.current)});
 var f=keyf[st.sort]||keyf.rank;
 list.sort(function(a,b){var x=f(a),y=f(b);var c=x<y?-1:x>y?1:0;return (c*st.dir)||(a.rank-b.rank)});
 var cur=W.accounts.filter(function(a){return a.current}).length;
 var o=(Object.keys(RT).length?'<div class="ctl tabs">'+['1v1'].concat(Object.keys(RT)).map(function(k){return'<button data-wm="'+k+'" class="'+(k==st.mode?'on':'')+'">'+k+'</button>'}).join('')+'</div>':'');
 if(two)o+='<div class="note">'+T('Gracze z rankingu Battle.net ','Players from the Battle.net ')+esc(st.mode)+T(', którzy kiedykolwiek grali w ten tryb (Random Team) na W3Champions (dowolny sezon), dopasowani dokładnie po BattleTagu. MMR W3Champions to MMR tego trybu z ostatniego sezonu gracza; skale obu serwisów są różne.',' ladder who have ever played this mode (Random Team) on W3Champions (any season), matched exactly by BattleTag. The W3Champions MMR is this mode’s MMR of the player’s last season; the two scales differ.')+(st.mode=='2v2'?' '+T('W3Champions 2v2 Random Team prawie nie jest dziś grane.','W3Champions 2v2 Random Team is hardly played today.'):'')+(W.asof?T(' Konta W3Champions: stan z ',' W3Champions accounts as of ')+dfm(sdate(W.asof),{day:'numeric',month:'short',year:'numeric'})+'.':'')+'</div>';
 else o+='<div class="note">'+T('Gracze z rankingu Battle.net 1v1, którzy kiedykolwiek grali na W3Champions (dowolny sezon), z potwierdzonym BattleTagiem. MMR na W3Champions i MMR na Battle.net mają różne skale, więc nie porównuj ich wprost.','Players from the Battle.net 1v1 ladder who have ever played on W3Champions (any season), with a confirmed BattleTag. W3Champions MMR and Battle.net MMR use different scales, so do not compare them directly.')+(W.asof?T(' Konta W3Champions: stan z ',' W3Champions accounts as of ')+dfm(sdate(W.asof),{day:'numeric',month:'short',year:'numeric'})+'.':'')+'</div>';
 o+='<div class="cards"><div class="card"><b>'+W.accounts.length.toLocaleString(locFor())+'</b><span>'+ins(T('{n|gracz|gracze|graczy} w obu miejscach','players in both'),{n:W.accounts.length})+'</span></div><div class="card"><b>'+cur.toLocaleString(locFor())+'</b><span>'+ins(T('grało w sezonie {n}','played in season {n}'),{n:String(W.season)})+'</span></div></div>';
 if(two){var w1=(W.by_league||[]).reduce(function(s,x){return s+x[3]},0);o=o.replace(/<\/div><\/div>$/,'</div><div class="card"><b>'+w1.toLocaleString(locFor())+'</b><span>'+ins(T('{n|gracz|gracze|graczy} tego trybu z kontem W3C 1v1','players of this mode with a W3C 1v1 account'),{n:w1})+'</span></div></div>')}
 o+=two?w3c2ByLeague(st.mode):w3cByLeague();
 var sopts=[['rank',T('miejsce w rankingu','ladder rank')],['bmmr',T('MMR Battle.net','Battle.net MMR')],['wmmr',T('MMR W3Champions','W3Champions MMR')],['level',T('poziom','level')],['season',T('ostatni sezon W3C','last W3C season')],['name',T('nazwa','name')]];
 o+='<div class="ctl"><label>'+T('Szukaj','Search')+' <input id="wq" value="'+esc(st.q)+'" placeholder="'+T('nazwa lub BattleTag','name or BattleTag')+'"></label>';
 o+='<label>'+T('Liga','League')+' <select id="wl"><option value="">'+T('wszystkie','all')+'</option>'+Object.keys(D.leagues).map(function(k){return'<option value="'+k+'"'+(k==st.league?' selected':'')+'>'+lgopt(k)+'</option>'}).join('')+'</select></label>';
 o+='<label>'+T('Rasa','Race')+' <select id="wr"><option value="">'+T('wszystkie','all')+'</option>'+D.races.map(function(r){return'<option class="'+(RC[r]||'')+'" value="'+r+'"'+(r==st.race?' selected':'')+'>'+esc(rn(r))+'</option>'}).join('')+'</select></label>';
 o+='<label>'+ins(T('Sezon {n}','Season {n}'),{n:String(W.season)})+' <select id="wc"><option value="">'+T('wszystkie','all')+'</option><option value="1"'+(st.cur=='1'?' selected':'')+'>'+T('grał','played')+'</option><option value="0"'+(st.cur=='0'?' selected':'')+'>'+T('nie grał','did not play')+'</option></select></label>';
 o+='<label>'+T('Sortuj','Sort')+' <select id="ws">'+sopts.map(function(x){return'<option value="'+x[0]+'"'+(x[0]==st.sort?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select></label>';
 o+='<label><select id="wd"><option value="1"'+(st.dir==1?' selected':'')+'>'+T('rosnąco','ascending')+'</option><option value="-1"'+(st.dir==-1?' selected':'')+'>'+T('malejąco','descending')+'</option></select></label><span class="dim">'+ins(T('{n} {n|gracz|gracze|graczy}','{n} players'),{n:list.length})+'</span></div>';
 var PGF={rank:function(a){return a.rank},find:function(a){return (a.name||'')+' '+a.tag},row:function(a){return (a.icon?icon(a.icon):'')+'<span class="pjn">'+esc(a.name||a.tag)+'</span>'+rc(a.race)+'<i>'+a.bmmr+' MMR</i>'}};
 o+=pgBar(st,list,PGF,-1);
 o+='<div class="tw"><table><tr><th class="n">#</th><th>'+T('Gracz','Player')+'</th><th>'+T('Liga','League')+'</th><th class="n">'+T('Lvl','Lvl')+'</th><th>'+T('Rasa','Race')+'</th><th class="n">'+T('MMR Battle.net','Battle.net MMR')+'</th><th class="n">'+T('MMR W3Champions','W3Champions MMR')+'</th><th>'+T('Ostatni sezon W3C','Last W3C season')+'</th><th>W3Champions</th></tr>';
 pgSlice(st,list).forEach(function(a){
  var season=a.season==null?'–':ins(T('sezon {n}','season {n}'),{n:String(a.season)});
  var sub=[];if(a.wrace)sub.push(rn(a.wrace));if(a.wleague)sub.push(a.wleague+(a.division?' '+a.division:''));
  o+='<tr'+pgHl(st,a.rank)+'><td class="n">'+a.rank+(a.inst?' <span class="dim multi" title="'+esc(T('Inne wpisy tego konta w 1v1: ','Other 1v1 entries of this account: ')+a.inst.map(function(x){return rn(x[0])+' #'+x[1]+(x[2]!=null?' (MMR '+x[2]+')':'')}).join(', '))+'">+'+(a.ninst||a.inst.length)+'</span>':'')+'</td><td>'+(a.icon?icon(a.icon):'')+(a.name?esc(a.name):'')+(a.qa?'<span class="qa" title="'+esc(T('odczyt do sprawdzenia','reading to be checked'))+'"></span>':'')+'<br><span class="dim">'+esc(a.tag)+'</span></td><td>'+lgcell(a.bleague)+'</td><td class="n">'+(a.level==null?'<span class="dim">–</span>':a.level)+'</td><td>'+rc(a.race)+'</td><td class="n">'+a.bmmr+'</td><td class="n">'+(a.wmmr==null?'–':a.wmmr)+(sub.length?'<br><span class="dim">'+esc(sub.join(' · '))+'</span>':'')+'</td><td>'+season+'</td><td><a href="https://w3champions.com/player/'+encodeURIComponent(a.tag)+'" target="_blank" rel="noopener noreferrer">'+T('profil','profile')+' ↗</a></td></tr>'});
 o+='</table></div>'+pgBar(st,list,PGF,-1,1);
 root.innerHTML=o;
 document.querySelectorAll('button[data-wm]').forEach(function(b){b.onclick=function(){st.mode=b.dataset.wm;st.pg=0;st.hl=null;st.cur='';w3cPage()}});
 function rd(){st.league=document.getElementById('wl').value;st.race=document.getElementById('wr').value;st.cur=document.getElementById('wc').value;st.sort=document.getElementById('ws').value;st.dir=+document.getElementById('wd').value;st.pg=0;st.hl=null;w3cPage()}
 ['wl','wr','wc','ws','wd'].forEach(function(id){document.getElementById(id).onchange=rd});
 var qi=document.getElementById('wq');qi.oninput=function(){st.q=qi.value;st.pg=0;st.hl=null;var p=qi.selectionStart;w3cPage();var n=document.getElementById('wq');n.focus();n.setSelectionRange(p,p)};
 pgBind(st,list,PGF,w3cPage);
}
function actTable(title,head,list,row){
 if(!list.length)return '';
 return '<h2>'+title+'</h2><div class="tw"><table><tr>'+head+'</tr>'+list.map(row).join('')+'</table></div>'}
var LOC={pl:'pl-PL',en:'en-GB',zh:'zh-CN',ko:'ko-KR',de:'de-DE'};
var Z12=('US/,Canada/,Australia/,NZ,America/New_York,America/Detroit,America/Chicago,America/Denver,America/Boise,America/Phoenix,'+
 'America/Los_Angeles,America/Anchorage,America/Juneau,America/Sitka,America/Metlakatla,America/Yakutat,America/Nome,America/Adak,'+
 'America/Menominee,America/Indiana,America/Kentucky,America/North_Dakota,America/Indianapolis,America/Louisville,America/Fort_Wayne,'+
 'America/Puerto_Rico,America/Toronto,America/Vancouver,America/Edmonton,America/Winnipeg,America/Halifax,America/St_Johns,America/Regina,'+
 'America/Moncton,America/Glace_Bay,America/Goose_Bay,America/Whitehorse,America/Dawson,America/Dawson_Creek,America/Iqaluit,'+
 'America/Rankin_Inlet,America/Resolute,America/Cambridge_Bay,America/Inuvik,America/Swift_Current,America/Fort_Nelson,America/Creston,'+
 'America/Atikokan,America/Montreal,America/Thunder_Bay,America/Nipigon,America/Rainy_River,America/Yellowknife,America/Pangnirtung,'+
 'Pacific/Honolulu,Pacific/Auckland,Pacific/Chatham,Asia/Kolkata,Asia/Calcutta,Asia/Manila,Asia/Karachi,Asia/Dhaka,Asia/Riyadh,Africa/Cairo').split(',');
var TZN,C12,FMT={};
function tzName(){if(TZN===undefined)try{TZN=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){TZN=''}return TZN}
function dfm(x,o){var l=locFor(),k=l+JSON.stringify(o);return isNaN(x)?'Invalid Date':(FMT[k]||(FMT[k]=new Intl.DateTimeFormat(l,o))).format(x)}
function clock12(){if(C12!==undefined)return C12;var z=tzName();return C12=Z12.some(function(p){return p.slice(-1)=='/'?z.indexOf(p)==0:(z==p||z.indexOf(p+'/')==0)})}
function locFor(){return L=='en'?(clock12()?'en-US':'en-GB'):(LOC[L]||'en-GB')}
function whenTs(ts){var b=new Date(ts*1000),loc=locFor(),h12=loc=='en-US';
 return b.toLocaleDateString(loc,{day:'numeric',month:'short',year:'numeric'})+', '+b.toLocaleTimeString(loc,{hour:h12?'numeric':'2-digit',minute:'2-digit'})}
function dd(x){return x?dfm(sdate(x),{day:'numeric',month:'short'}):''}
function hm(t){var l=locFor();return new Date(t*1000).toLocaleTimeString(l,{hour:l=='en-US'?'numeric':'2-digit',minute:'2-digit'})}
function dspan(a){var x=dd(a.from),y=dd(a.to);return x==y&&a.t0&&a.t1?x+' '+hm(a.t0[1])+' → '+hm(a.t1[1]):x+' → '+y}
function scanWhen(w,d){return w?whenTs(w[1]):dd(d)}
function agoText(t){
 var m=Math.max(0,Math.floor((Date.now()/1000-t)/60)),d=Math.floor(m/1440),h=Math.floor(m%1440/60);
 return (d?d+' '+T('d','d')+' ':'')+((d||h)?h+' '+T('godz.','h')+' ':'')+(m%60)+' '+T('min','min')}
function inText(t){var m=Math.ceil((t-Date.now()/1000)/60);if(m<=0)return T('trwa lub wkrótce','running or soon');var d=Math.floor(m/1440),h=Math.floor(m%1440/60);
 return T('za ','in ')+(d?d+' '+T('d','d')+' ':'')+((d||h)?h+' '+T('godz.','h')+' ':'')+(m%60)+' '+T('min','min')}
function tickAgo(){var e=document.getElementById('ago');if(e)e.textContent=agoText(+e.dataset.t);var n=document.getElementById('nxt');if(n)n.textContent=inText(+n.dataset.t)}
function activityPage(){
 var root=document.getElementById('app'),ms=Object.keys(D.activity);
 if(!ms.length){root.innerHTML='<div class="note">'+T('Jest dopiero jeden skan rankingu (','There is only one ladder scan so far (')+esc(D.modes['1v1']?D.modes['1v1'].date:'')+T('), więc nie ma jeszcze z czym porównywać. Ta strona wypełni się po drugim skanie: kto zagrał najwięcej gier, największe skoki MMR i nowe wpisy.','), so there is nothing to compare yet. This page fills in after the second scan: most games played, biggest MMR jumps and new entries.')+'</div>';return}
 var st=window._sa=window._sa||{m:D.activity[QS.get('mode')]?QS.get('mode'):ms[0],w:QS.get('w')||'new'};if(!D.activity[st.m])st.m=ms[0];
 var a0=D.activity[st.m],ALT=a0.alt||{};if(!st.w||(st.w!='new'&&!ALT[st.w]))st.w='new';var a=st.w=='new'?a0:ALT[st.w];
 st.ws=st.ws||{};
 function win(sec){var w=st.ws[sec]||st.w;if(w!='new'&&!ALT[w])w='new';return {w:w,a:w=='new'?a0:ALT[w]}}
 function segFor(sec){if(!(ALT.old||ALT.both||ALT.week))return '';var W=win(sec);
  return ' <span class="mseg">'+[['new',T('Najnowsze','Latest')],['old',T('Poprzednie','Previous')],['both',T('Oba razem','Both')],['week',T('7 dni','7 days')]].filter(function(x){return x[0]=='new'||ALT[x[0]]}).map(function(x){
   return '<button data-sw="'+sec+'|'+x[0]+'" class="'+(W.w==x[0]?'on':'')+'">'+x[1]+'</button>'}).join('')+'</span><span class="mdates">'+dspan(W.a)+'</span>'}
 var o='<div class="ctl"><label class="col">'+T('Tryb','Mode')+' <select id="am">'+ms.map(function(m){return'<option'+(m==st.m?' selected':'')+'>'+m+'</option>'}).join('')+'</select></label>';
 if(ALT.old||ALT.both||ALT.week)o+='<div class="wsel"><span>'+T('Okno','Window')+'</span><div class="seg">'+[['new',T('Najnowsze','Latest')],['old',T('Poprzednie','Previous')],['both',T('Oba razem','Both')],['week',T('7 dni','7 days')]].filter(function(x){return x[0]=='new'||ALT[x[0]]}).map(function(x){
  return'<button data-w="'+x[0]+'" class="'+(st.w==x[0]?'on':'')+'">'+x[1]+'</button>'}).join('')+'</div></div>';
 var tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
 o+='<div class="scant" title="'+T('Czas Twojej strefy','Your local time')+(tz?' ('+esc(tz)+')':'')+'"><div><span class="dim">'+(st.w=='new'?T('Porównanie ze skanem','Compared with the scan of'):T('Początek okna','Window start'))+'</span><b>'+scanWhen(a.t0,a.from)+'</b></div>'+
  '<div><span class="dim">'+(st.w=='new'?T('Aktualny skan','Current scan'):T('Koniec okna','Window end'))+'</span><b>'+scanWhen(a.t1,a.to)+'</b></div>'+
  (a.t1&&st.w=='new'?'<div><span class="dim">'+T('Od aktualnego skanu minęło','Time since the current scan')+'</span><b id="ago" data-t="'+a.t1[1]+'">'+agoText(a.t1[1])+'</b></div>':'')+
  (st.w!='new'&&a.sum&&a.sum.hours?'<div><span class="dim">'+T('Długość okna','Window length')+'</span><b>'+(Math.floor(a.sum.hours/24)?Math.floor(a.sum.hours/24)+' '+T('d','d')+' ':'')+Math.round(a.sum.hours%24)+' '+T('godz.','h')+'</b></div>':'')+
  (a.next?'<div title="'+scanWhen([a.next,a.next],'')+'"><span class="dim">'+T('Następny nocny skan','Next night scan')+'</span><b id="nxt" data-t="'+a.next+'">'+inText(a.next)+'</b></div>':'')+
  '</div></div>';
 var AN=win('num').a,S=AN.sum||{},nf=function(x){return Math.round(x).toLocaleString(locFor())},TM=st.m.indexOf('arranged')>=0,KEY=AN.match=='key',MIX=AN.match=='mixed';
 var DY=S.day||[S.hours,S.games,S.w3c_games],rate=function(i,h){return DY[0]>0&&DY[i]!=null?'≈ '+nf(DY[i]/DY[0]*h):'–'};
 if(S.games!=null){
  var hh=snf(S.hours,1)+' '+T('godz.','h'),per=Math.round(S.pg/S.games);
  o+='<details class="help"><summary><h2>'+T('Liczba gier','Number of games')+'</h2><span class="q" title="'+T('Jak liczymy?','How is this counted?')+'">?</span>'+segFor('num')+'</summary><div class="helpbox">'+
   '<p><b>Battle.net.</b> '+(TM?T('Przy każdym skanie odczytujemy cały ranking z gry (każdą stronę: zrzut ekranu i rozpoznawanie tekstu). Drużyny łączymy po składzie, tylko gdy dopasowanie jest jednoznaczne. Dla tych par (','At every scan we read the whole in-game ladder (every page: screenshot and text recognition). Teams are joined by their line-up, only when the match is unambiguous. For these pairs ('):MIX?T('Przy każdym skanie odczytujemy cały ranking z gry (każdą stronę: zrzut ekranu i rozpoznawanie tekstu). Gracze są łączeni po BattleTagu, a gdy w którymś skanie wiersz nie ma tagu – po nicku i rasie (tylko jednoznaczne dopasowania). Dla tych par (','At every scan we read the whole in-game ladder (every page: screenshot and text recognition). Players are joined by BattleTag, and when a row has no tag in one of the scans – by name and race (unique matches only). For these pairs ('):KEY?T('Przy każdym skanie odczytujemy cały ranking z gry (każdą stronę: zrzut ekranu i rozpoznawanie tekstu). Starszy skan nie ma BattleTagów, więc wiersze łączymy po nicku i rasie (drużyny po składzie), tylko gdy dopasowanie jest jednoznaczne. Dla tych par (','At every scan we read the whole in-game ladder (every page: screenshot and text recognition). The older scan has no BattleTags, so rows are joined by name and race (teams by their line-up), only when the match is unambiguous. For these pairs ('):T('Przy każdym skanie odczytujemy cały ranking z gry (każdą stronę: zrzut ekranu i rozpoznawanie tekstu). Dla graczy rozpoznanych po BattleTagu w obu skanach (','At every scan we read the whole in-game ladder (every page: screenshot and text recognition). For the players recognised by BattleTag in both scans ('))+nf(S.pairs)+T(') liczymy nowe wygrane i przegrane: ',') we count the new wins and losses: ')+nf(S.wins||0)+' / '+nf(S.losses||0)+'. '+
   T('Każda gra ma zwycięzców i przegranych, więc gier było co najmniej ','Every game has winners and losers, so there were at least ')+
   (st.m=='FFA'?nf(S.wins||0)+' '+T('(jeden zwycięzca w grze)','(one winner a game)'):({'2v2':2,'3v3':3,'4v4':4}[st.m]?nf(S.wins||0)+' / '+{'2v2':2,'3v3':3,'4v4':4}[st.m]+' '+T('(tylu zwycięzców w grze)','(winners a game)'):'max('+nf(S.wins||0)+', '+nf(S.losses||0)+')'))+
   ' → ≈ '+nf(S.games)+'. '+T('To dolna granica – części przeciwników nie rozpoznajemy.','This is a lower bound – some opponents are not recognised.')+'</p>'+
   (S.w3c_games!=null?'<p><b>W3Champions.</b> '+T('Ich publiczne statystyki podają liczbę gier na każdą dobę (czas UTC). Z każdej doby bierzemy tylko tę część, która mieści się między końcami dwóch skanów (',
   'Their public statistics give the number of games for every day (UTC time). From every day we take only the part that falls between the ends of the two scans (')+hh+T('), zakładając, że gry rozkładają się równo w ciągu doby → ≈ ','), assuming games are spread evenly over the day → ≈ ')+nf(S.w3c_games)+'.</p>':'')+
   (S.summed>2||(S.summed&&win('num').w=='week')?'<p>'+T('7 dni: gry, wygrane i przegrane to suma kolejnych okien ostatnich 7 dni (liczba okien: ','7 days: games, wins and losses are the sum of the consecutive windows of the last 7 days (windows: ')+S.summed+T('; dopóki skanów jest mniej, wszystkie dostępne). Listy porównują pierwszy i ostatni skan, więc nie ma na nich wpisów, które pojawiły się w środku tygodnia.','; while there are fewer scans, all of them). The lists compare the first and the last scan, so entries that appeared during the week are not on them.')+'</p>':'')+
   (S.summed&&!(S.summed>2||win('num').w=='week')?'<p>'+T('Oba okna razem: gry, wygrane i przegrane to suma obu okien.','Both windows together: games, wins and losses are the sum of the two windows.')+'</p>':'')+
   '<p>'+T('„Na dobę” i „na godzinę”: obie liczby dzielimy przez ten sam czas między skanami (','“Per day” and “per hour”: both numbers are divided by the same time between the scans (')+(DY[0]?snf(DY[0],1)+' '+T('godz.','h'):hh)+').'+(S.day&&DY[0]?' '+T('Krótsze okna między skanami są łączone w około dobę.','Shorter windows between scans are joined into about a day.'):'')+'</p></div></details><div class="cards act">';
  o+='<div class="card svc"><img src="assets/bnet.png" alt="Battle.net" title="Battle.net"><div><b>≈ '+nf(S.games)+'</b><em class="unit">'+ins(T('{n|gra|gry|gier} – każda gra liczona raz','games – each game counted once'),{n:Math.round(S.games)})+'</em><em>'+rate(1,24)+' '+T('na dobę','per day')+' · '+rate(1,1)+' '+T('na godzinę','per hour')+'</em></div></div>';
  if(S.w3c_games!=null){
   o+='<div class="card svc"><img src="assets/w3c.png" alt="W3Champions" title="W3Champions"><div><b>≈ '+nf(S.w3c_games)+'</b><em class="unit">'+ins(T('{n|gra|gry|gier} – każda gra liczona raz','games – each game counted once'),{n:Math.round(S.w3c_games)})+'</em><em>'+rate(2,24)+' '+T('na dobę','per day')+' · '+rate(2,1)+' '+T('na godzinę','per hour')+'</em></div></div>';
   if(S.w3c_games>0)o+='<div class="card svc ratio"><span class="eclipse"><img class="big" src="assets/bnet.png" alt="Battle.net" title="Battle.net"><img class="moon" src="assets/w3c.png" alt="W3Champions" title="W3Champions" style="width:'+Math.max(6,72/Math.max(1,S.games/S.w3c_games)).toFixed(1)+'px;height:'+Math.max(6,72/Math.max(1,S.games/S.w3c_games)).toFixed(1)+'px"></span><div><b>'+(S.games/S.w3c_games>=100?nf(S.games/S.w3c_games):snf(S.games/S.w3c_games,1))+'×</b><em>'+T('tyle gier na Battle.net co na W3Champions','as many games on Battle.net as on W3Champions')+'<br>'+ins(T('{p}% wszystkich gier obu serwisów','{p}% of all games of both services'),{p:Math.round(S.games/(S.games+S.w3c_games)*100)})+'</em></div></div>'}
  o+='</div>'}
 o+='<h2>'+(TM?T('Drużyny','Teams'):T('Gracze','Players'))+'</h2><div class="cards act">';
 if(S.pairs)o+='<div class="card"><b>'+nf(S.active)+' <small>'+(S.active/(S.all||S.pairs)*100).toFixed(0)+'%</small></b><span>'+(TM?ins(T('{n|aktywna drużyna|aktywne drużyny|aktywnych drużyn} (min. 1 gra)','active teams (1+ game)'),{n:Math.round(S.active)}):ins(T('{n|aktywny gracz|aktywni gracze|aktywnych graczy} (min. 1 gra)','active players (1+ game)'),{n:Math.round(S.active)}))+'</span></div>';
 o+='<div class="card"><b>'+nf(AN.new_n)+'</b><span>'+(TM?T('nowe drużyny w rankingu','new teams on the ladder'):T('nowe wpisy w rankingu','new entries on the ladder'))+'</span></div>';
 if(S.pairs)o+='<div class="card"><b><i class="up">▲ '+nf(S.up)+'</i> <i class="down">▼ '+nf(S.down)+'</i></b><span>'+T('awanse / spadki między ligami','league promotions / demotions')+'</span></div>';
 o+='</div>';
 if(S.races&&S.races.length){var tot=S.races.reduce(function(x,y){return x+y[1]},0);
  var rs=S.races.slice().sort(function(x,y){return y[1]-x[1]});
  o+='<h2>'+T('Gry według ras','Games by race')+'</h2><div class="rbar">'+rs.map(function(x){return'<span style="width:'+(x[1]/tot*100).toFixed(2)+'%;background:var(--'+RC[x[0]]+')" title="'+esc(rn(x[0]))+'"></span>'}).join('')+'</div>';
  o+='<div class="rleg">'+rs.map(function(x){return'<span><i style="background:var(--'+RC[x[0]]+')"></i>'+esc(rn(x[0]))+' <b>'+(x[1]/tot*100).toFixed(0)+'%</b> <span class="dim">'+nf(x[1])+'</span></span>'}).join('')+'</div>'}
 if(S.pairs)o+='<p class="dim small">'+(TM?T('Drużyny znalezione w obu skanach po składzie: ','Teams: ')+nf(S.pairs)+T('.',' teams found in both scans by their line-up.'):
  MIX?T('Gracze znalezieni w obu skanach po BattleTagu albo (bez tagu) po nicku i rasie: ','Players and races: ')+nf(S.pairs)+T('; gry ras liczone po stronie każdego gracza.',' players found in both scans by BattleTag or (without a tag) by name and race; games by race are counted on each player’s side.'):
  KEY?T('Gracze znalezieni w obu skanach po nicku i rasie (starszy skan nie ma BattleTagów): ','Players and races: ')+nf(S.pairs)+T('; gry ras liczone po stronie każdego gracza.',' players found in both scans by name and race (the older scan has no BattleTags); games by race are counted on each player’s side.'):
  T('Gracze rozpoznani po BattleTagu w obu skanach: ','Players and races: ')+nf(S.pairs)+T('; gry ras liczone po stronie każdego gracza.',' players recognised by BattleTag in both scans; games by race are counted on each player’s side.'))+'</p>';
 var pct=function(w,l){return w==null||l==null||!(w+l)?null:w/(w+l)*100},dash='<span class="dim">–</span>';
 function lgc(id){return id?lgcell(id):dash}
 function pairRow(r){return {rank:r[10],name:r[0],icon:r[5],lg:r[9],lvl:r[11],race:r[1],mmr:r[4],chg:r[3]==null?null:r[4]-r[3],w:r[6],l:r[7],
  pro:typeof r[12]=='string'?r[12]:null,br:Array.isArray(r[12])?r[12]:(Array.isArray(r[13])?r[13]:null)}}
 function raceCell(o){if(o.race!='Multiple')return rc(o.race);var t=T('gry (zmiana MMR): ','games (MMR change): ')+(o.br||[]).map(function(x){return rn(x[0])+' '+x[1]+' ('+(x[2]>0?'+':'')+x[2]+')'}).join(' · ');
  return '<span class="multi" title="'+esc(t)+'">'+T('Wiele ras','Several races')+' <span class="dim">('+(o.br||[]).length+')</span></span>'}
 function newRow(r){return {rank:r[8],name:r[0],icon:r[3],lg:r[6],lvl:r[7],race:r[1],mmr:r[2],chg:null,w:r[4],l:r[5]}}
 var COLS=[
  {k:'rank',h:'#',n:1,v:function(o){return o.rank},td:function(o){return o.rank==null?dash:o.rank}},
  {k:'name',h:st.m.indexOf('arranged')>=0?T('Drużyna','Team'):T('Gracz','Player'),v:function(o){return (o.name||'').toLowerCase()},td:function(o){return icon(o.icon)+nm(o.name)}},
  {k:'lg',h:T('Liga','League'),hi:1,v:function(o){return o.lg||null},td:function(o){return lgc(o.lg)}},
  {k:'lvl',h:T('Lvl','Lvl'),n:1,v:function(o){return o.lvl},td:function(o){return o.lvl==null?dash:o.lvl}},
  {k:'race',h:T('Rasa','Race'),v:function(o){return o.race=='Multiple'?T('Wiele ras','Several races'):rn(o.race)},td:raceCell},
  {k:'mmr',h:'MMR',n:1,v:function(o){return o.mmr},td:function(o){return o.mmr}},
  {k:'chg',h:T('Zmiana','Change'),n:1,v:function(o){return o.chg},td:function(o){return o.chg==null?dash:sgn(o.chg)}},
  {k:'w',h:T('Wygr.','Wins'),n:1,v:function(o){return o.w},td:function(o){return o.w==null?dash:'<span class="up">'+o.w+'</span>'}},
  {k:'l',h:T('Przegr.','Losses'),n:1,v:function(o){return o.l},td:function(o){return o.l==null?dash:'<span class="down">'+o.l+'</span>'}},
  {k:'g',h:T('Gry','Games'),n:1,v:function(o){return o.w==null||o.l==null?null:o.w+o.l},td:function(o){return o.w==null||o.l==null?dash:o.w+o.l}},
  {k:'pd',h:T('Na dobę','Per day'),n:1,v:function(o){return o.pd},td:function(o){return o.pd==null?dash:snf(o.pd,1)}},
  {k:'p',h:'%',n:1,v:function(o){return pct(o.w,o.l)},td:function(o){var p=pct(o.w,o.l);return p==null?dash:Math.round(p)}}];
 function withPd(list,A,i){var h=A&&A.sum&&A.sum.hours,d=A&&A.day;return list.map(function(o){o.pd=o.w==null||o.l==null?null:d?(d[0]&&d[i][o.rank]!=null?d[i][o.rank]/(d[0]/24):null):h?(o.w+o.l)/(h/24):null;return o})}
 var KCOLS=[{k:'nick',h:T('Znany jako','Known as'),v:function(o){return (o.pro||'').toLowerCase()},td:function(o){return '<b>'+esc(o.pro||'')+'</b>'}}].concat(COLS);
 st.sort=st.sort||{};
 st.more=st.more||{};
 function sTable(id,title,key,list,sub,empty,cols,lim){
  var COLS_=cols||COLS;
  if(!list.length)return empty?'<h2>'+title+'</h2>'+(sub?'<p class="dim small">'+sub+'</p>':'')+'<div class="note">'+empty+'</div>':'';
  var kc=COLS_.map(function(c){return c.k}).indexOf(key),s=st.sort[id],rows=list.slice();
  if(s){var c=COLS_[s.c];rows.sort(function(a,b){var x=c.v(a),y=c.v(b);if(x==null&&y==null)return 0;if(x==null)return 1;if(y==null)return -1;
   var r=typeof x=='string'?x.localeCompare(y):x-y;return s.d?-r:r})}
  var on=s?s.c:kc,dn=s?s.d:1;
  function cls(k,n){return 'c-'+k.k+(k.n?' n':'')+(n==kc?' key':'')}
  return '<h2>'+title+'</h2>'+(sub?'<p class="dim small">'+sub+'</p>':'')+'<div class="tw"><table class="srt" data-kc="'+kc+'"><tr>'+COLS_.map(function(k,n){
   return'<th data-st="'+id+'" data-c="'+n+'" data-n="'+(k.n||k.hi?1:0)+'" class="'+cls(k,n)+'">'+k.h+(n==on?' <span class="sa">'+(dn?'▼':'▲')+'</span>':'')+'</th>'}).join('')+'</tr>'+
   rows.slice(0,lim&&!st.more[id]?lim:rows.length).map(function(o){return'<tr>'+COLS_.map(function(k,n){return'<td class="'+cls(k,n)+'">'+k.td(o)+'</td>'}).join('')+'</tr>'}).join('')+
   (lim&&rows.length>lim?'<tr class="morerow"><td colspan="'+COLS_.length+'"><a href="#" data-more="'+id+'">'+
    (st.more[id]?'▲ '+T('Zwiń','Collapse')+' ▲':'▼ '+T('Pokaż wszystkie','Show all')+' ('+rows.length+') ▼')+'</a></td></tr>':'')+'</table></div>'}
 o+=sTable('g',T('Najwięcej rozegranych gier','Most games played')+segFor('g'),'g',withPd(win('g').a.games.filter(function(r){return r[2]>0}).map(pairRow),win('g').a,1),null,null,null,10);
 o+=sTable('j',T('Największe zmiany MMR','Biggest MMR changes')+segFor('j'),'chg',withPd(win('j').a.jumps.map(pairRow),win('j').a,2),(st.m.indexOf('arranged')>=0?T('Drużyny, które przed oknem miały co najmniej 25 gier – nowe drużyny w kalibracji zmieniają MMR nawet o 300 na grę.','Teams with at least 25 games before the window – new teams in placement move up to 300 MMR per game.'):T('Gracze, którzy przed oknem mieli co najmniej 25 gier – nowe konta w kalibracji zmieniają MMR nawet o 300 na grę.','Players with at least 25 games before the window – new accounts in placement move up to 300 MMR per game.')),null,null,10);
 o+=sTable('n',(st.m.indexOf('arranged')>=0?T('Nowe drużyny w rankingu','New teams on the ladder'):T('Nowe wpisy w rankingu','New entries on the ladder'))+segFor('n'),'mmr',win('n').a.new.map(newRow),(st.m.indexOf('arranged')>=0?'':T('Wpis to gracz i rasa, więc znany gracz jest tu też wtedy, gdy pierwszy raz pojawia się z inną rasą. ','An entry is a player and a race, so known players are here too when they first appear with another race. '))+(win('n').a.new_n>win('n').a.new.length?T('Tabela pokazuje 50 wpisów z najwyższym MMR.','The table shows the 50 entries with the highest MMR.'):''),null,null,10);
 o+='<p class="dim">'+(a.match=='tag'?T('Wygrane, przegrane, gry, % i zmiana MMR dotyczą tylko czasu między dwoma skanami; miejsce, liga, poziom i MMR pochodzą z aktualnego skanu. Nowe wpisy nie mają poprzedniego skanu, więc pokazujemy ich cały bilans. Gracze dopasowani po BattleTagu; wartości odczytywane przez OCR, pojedyncze mogą być błędne.','Wins, losses, games, % and MMR change cover only the time between the two scans; rank, league, level and MMR come from the current scan. New entries have no previous scan, so their whole record is shown. Players are matched by BattleTag; values are read by OCR, single ones may be wrong.'):
  T('Wygrane, przegrane, gry, % i zmiana MMR dotyczą tylko czasu między dwoma skanami; miejsce, liga, poziom i MMR pochodzą z aktualnego skanu. Nowe wpisy nie mają poprzedniego skanu, więc pokazujemy ich cały bilans. Gracze dopasowani po BattleTagu, a bez tagu po nicku i rasie (drużyny po składzie); wartości odczytywane przez OCR, pojedyncze mogą być błędne.','Wins, losses, games, % and MMR change cover only the time between the two scans; rank, league, level and MMR come from the current scan. New entries have no previous scan, so their whole record is shown. Players are matched by BattleTag, and without a tag by name and race (teams by their line-up); values are read by OCR, single ones may be wrong.'))+'</p>';
 var K=D.known||{pro:[],famous:[]};
 function inLadder(g){var seen={},out=[];(a[g]||[]).forEach(function(r){if(!seen[r[12]]){seen[r[12]]=1;out.push(esc(r[12]))}});return out}
 function played(rows){return rows.map(pairRow).filter(function(x){return x.w!=null&&x.w+x.l>0}).sort(function(a,b){return (b.w+b.l)-(a.w+a.l)||b.mmr-a.mmr})}
 if(K.pro.length)o+=sTable('p',T('Aktywność zawodowców','Pro players’ activity')+segFor('p'),'g',withPd(played(win('p').a.pro||[]),win('p').a,3),
  ins(T('Pierwsze {n} miejsc rankingu Elo warcraft3.info','Top {n} of the warcraft3.info Elo ranking'),{n:K.top||K.pro.length})+(K.date?' ('+esc(K.date)+')':'')+'. '+T('W tym rankingu: ','On this ladder: ')+inLadder('pro').length+(inLadder('pro').length?' ('+inLadder('pro').join(', ')+')':'')+'. '+T('Większość zawodowców gra głównie na W3Champions.','Most pros play mainly on W3Champions.'),
  T('Nikt z zawodowców nie grał na Battle.net między skanami.','None of the pro players played on Battle.net between the scans.'),KCOLS);
 if(K.famous.length)o+=sTable('f',T('Aktywność znanych graczy','Famous players’ activity')+segFor('f'),'g',withPd(played(win('f').a.famous||[]),win('f').a,3),
  T('Znani gracze spoza listy zawodowców (streamerzy, osobistości, dawni zawodowcy) – lista ','Well-known players outside the pro list (streamers, personalities, former pros) – a list of ')+K.famous.length+T(' osób. W tym rankingu: ',' people. On this ladder: ')+inLadder('famous').length+(inLadder('famous').length?' ('+inLadder('famous').join(', ')+')':'')+'.',
  T('Nikt ze znanych graczy nie grał na Battle.net między skanami.','None of the famous players played on Battle.net between the scans.'),KCOLS);
 var MA=D.most_active;
 if(MA&&MA.rows&&MA.rows.length){
  var MCOLS=[
   {k:'rank',h:'#',n:1,v:function(o){return o.rank},td:function(o){return o.rank}},
   {k:'name',h:T('Gracz','Player'),v:function(o){return (o.name||'').toLowerCase()},td:function(o){return icon(o.icon)+nm(o.name)}},
   {k:'lg',h:T('Liga','League'),v:function(o){return o.lg||null},td:function(o){return lgc(o.lg)}},
   {k:'modes',h:T('Tryby','Modes'),v:function(o){return o.br.length},td:function(o){return o.br.map(function(x){return esc(x[0])+' <b>'+x[1]+'</b>'}).join(' · ')}},
   {k:'g',h:T('Gry','Games'),n:1,v:function(o){return o.g},td:function(o){return o.g}},
   {k:'pd',h:T('Gry dziennie','Games per day'),n:1,v:function(o){return o.pd},td:function(o){return snf(o.pd,1)}}];
  o+=sTable('m',T('Najbardziej aktywni na Battle.net – wszystkie tryby','Most active on Battle.net – all modes'),'pd',
   MA.rows.map(function(r,i){return {rank:i+1,name:r[0],icon:r[1],lg:r[2],g:r[3],pd:r[4],br:r[5]}}),
   T('Gry gracza (BattleTag) ze wszystkich trybów i ras razem, tylko z okien kończących się tego samego dnia (tryb, którego najnowsze okno kończy się wcześniej, czeka na swój skan z tego dnia): ','A player’s (BattleTag) games of all modes and races together, only from windows that end on the same day (a mode whose latest window ends earlier waits for its scan of that day): ')+
   MA.windows.map(function(w){var a=D.activity[w[0]]||{};return esc(w[0])+' '+dspan(a.from==w[1]&&a.to==w[2]?a:{from:w[1],to:w[2]})+(w[3]?' ('+Math.round(w[3])+' '+T('godz.','h')+')':'')}).join(', ')+'. '+
   T('Gry dziennie = suma po trybach (gry w trybie / długość okna trybu w dobach, liczona z godzin). Ta tabela nie zależy od przełączników powyżej.','Games per day = sum over the modes (games in the mode / length of the mode’s window in days, from its hours). This table does not follow the switches above.')+' '+T('Krótsze odstępy między skanami są łączone w mniej więcej dobę.','Shorter windows between scans are joined into about a day.'),
   null,MCOLS,10);
 }
 root.innerHTML=o;document.getElementById('am').onchange=function(){st.m=this.value;st.w='new';st.ws={};activityPage()};
 document.querySelectorAll('button[data-w]').forEach(function(b){b.onclick=function(){st.w=b.dataset.w;st.ws={};var y=window.scrollY;activityPage();window.scrollTo(0,y)}});
 document.querySelectorAll('button[data-sw]').forEach(function(b){b.onclick=function(e){e.preventDefault();e.stopPropagation();var x=b.dataset.sw.split('|');st.ws[x[0]]=x[1];var y=window.scrollY;activityPage();window.scrollTo(0,y)}});
 document.querySelectorAll('a[data-more]').forEach(function(x){x.onclick=function(e){e.preventDefault();var id=x.dataset.more,was=st.more[id];st.more[id]=!was;var y=window.scrollY;activityPage();window.scrollTo({top:y,behavior:'instant'});
  if(was){var a=document.querySelector('a[data-more="'+id+'"]');if(a){var b=a.getBoundingClientRect();if(b.top<0||b.bottom>window.innerHeight)a.scrollIntoView({block:'center',behavior:'instant'})}}}});
 document.querySelectorAll('th[data-st]').forEach(function(h){h.onclick=function(){var id=h.dataset.st,c=+h.dataset.c,cur=st.sort[id]||{c:+h.parentNode.parentNode.parentNode.dataset.kc,d:1};st.sort[id]={c:c,d:cur&&cur.c==c?(cur.d?0:1):+h.dataset.n};var y=window.scrollY;activityPage();window.scrollTo(0,y)}});
 if(!window._agoT)window._agoT=setInterval(tickAgo,20000)}
var SMC={'all':'#2f9bff','1v1':'#e8833a','2v2':'#e8679a','3v3':'#3fb37f','4v4':'#a064d6','FFA':'#bdb4a2','2v2-arranged':'#f3a6c6','3v3-arranged':'#8fdc8f','4v4-arranged':'#cfa6f2'};
var W3C_GOLD='#d9a521';
var SNORM={'1v1':1,'2v2':2,'3v3':3,'4v4':4,'FFA':2,'2v2-arranged':2,'3v3-arranged':3,'4v4-arranged':4};
var SPM=[['p99',9,'#e5603a'],['p90',8,'#f0a477'],['mean',3,'#d9a521'],['p50',6,'#e8dcc2'],['p10',4,'#7fc4ff']];
function sml(m){return String(m).replace('-arranged',' AT')}
function sdd(x){return x?dfm(sdate(x),{day:'numeric',month:'short'})+(x.length>10?' #'+(x.charCodeAt(10)-96):''):''}
function spct(v){return snf(v,v>=100?0:1)}
function snf(v,d){if(v==null||isNaN(v))return '–';var l=locFor(),k=l+(d||0);return (FMT[k]||(FMT[k]=new Intl.NumberFormat(l,{minimumFractionDigits:d||0,maximumFractionDigits:d||0}))).format(Number(v))}
function ssg(v,d){if(v==null||isNaN(v))return '–';var k=Math.pow(10,d||0),r=Math.round(v*k)/k;return (r>0?'+':r<0?'−':'±')+snf(Math.abs(r),d)}
function sp2(n){return (n<10?'0':'')+n}
function sdate(s){return new Date(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10))}
function sday(s,k){var x=new Date(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10)+(k||0));return x.getFullYear()+'-'+sp2(x.getMonth()+1)+'-'+sp2(x.getDate())}
function stoday(){var x=new Date();return x.getFullYear()+'-'+sp2(x.getMonth()+1)+'-'+sp2(x.getDate())}
function sdayl(s){return dfm(sdate(s),{weekday:'short',day:'numeric',month:'short',year:'numeric'})}
function shm(ts){return dfm(new Date(ts*1000),{hour:locFor()=='en-US'?'numeric':'2-digit',minute:'2-digit'})}
function sdm(ts){return dfm(new Date(ts*1000),{day:'numeric',month:'short'})+', '+shm(ts)}
function sdur(s){var m=Math.round(s/60),h=Math.floor(m/60);return (h?h+' '+T('godz.','h')+' ':'')+(m%60)+' '+T('min','min')}
function slday(ts){var x=new Date(ts*1000);return x.getFullYear()+'-'+sp2(x.getMonth()+1)+'-'+sp2(x.getDate())}
function sshift(ts,d){return Math.round((sdate(slday(ts))-sdate(d))/864e5)}
function stip(t){return ' data-tip="'+esc(t)+'" tabindex="0"'}
function sutc(d){return Date.UTC(+d.slice(0,4),+d.slice(5,7)-1,+d.slice(8,10))/1000}
function tipInit(){
 if(window._tipOn)return;window._tipOn=1;
 var tp=document.createElement('div'),cur=null;tp.className='tip';tp.setAttribute('role','tooltip');tp.hidden=true;document.body.appendChild(tp);
   function fill(t){tp.textContent='';t.split('\n').forEach(function(x,i){var r=document.createElement('div');
   if(i==0){r.className='tt';r.textContent=x}else if(x=='—'){r.className='ts'}else if(x.charAt(0)=='§'){r.className='th';r.textContent=x.slice(1)}
   else if(x.indexOf('\t')>=0){var a=document.createElement('span'),b=document.createElement('span'),q=x.split('\t');r.className='tr';a.className='tl';b.className='tv';a.textContent=q[0];b.textContent=q.slice(1).join(' ');r.appendChild(a);r.appendChild(b)}
   else{r.className='tx';r.textContent=x}tp.appendChild(r)})}
  function show(el){var t=el.getAttribute('data-tip');if(!t)return;cur=el;fill(t);tp.hidden=false;
  var b=el.getBoundingClientRect(),w=tp.offsetWidth,h=tp.offsetHeight,cw=document.documentElement.clientWidth,x=Math.max(8,Math.min(b.left+b.width/2-w/2,cw-w-8)),y=b.top-h-8;
  if(y<8)y=b.bottom+8;tp.style.left=Math.round(x+window.scrollX)+'px';tp.style.top=Math.round(y+window.scrollY)+'px'}
 function hide(){cur=null;tp.hidden=true}
 function at(e){return e.target&&e.target.closest?e.target.closest('[data-tip]'):null}
 document.addEventListener('mouseover',function(e){var el=at(e);if(el){if(el!==cur)show(el)}else if(cur)hide()});
 document.addEventListener('focusin',function(e){var el=at(e);if(el)show(el)});
 document.addEventListener('focusout',hide);
 document.addEventListener('click',function(e){var el=at(e);if(el)show(el);else hide()});
 window.addEventListener('scroll',function(){if(cur)hide()},{passive:true})}
function spub(S){
 var P={};(S.pub||[]).forEach(function(x){(P[x[0]]=P[x[0]]||{})[x[1]]=x[2]});
 S.modes.forEach(function(m){var x=D.modes[m];if(x&&x.date&&!x.partial&&String(x.date).slice(0,10)>=S.since){P[m]=P[m]||{};if(!(x.date in P[m]))P[m][x.date]=D.built_ts||0}});
 return P}
function strack(S,cols){
 var P=spub(S),t=stoday(),a=S.since,end=sday(S.since,Math.max(7,cols||14)-1),days=[],cnt={},full=0,runs=0,last=0,el=0,cells=0,seen=0;
 if(sday(t,7)>end)end=sday(t,7);if(sday(end,-179)>a)a=sday(end,-179);
 for(var d=a;d<=end&&days.length<200;d=sday(d,1))days.push(d);
 S.modes.forEach(function(m){Object.keys(P[m]||{}).forEach(function(r){runs++;if(P[m][r]>last)last=P[m][r]})});
 days.forEach(function(d){var k=0;S.modes.forEach(function(m){if(Object.keys(P[m]||{}).some(function(x){return x.slice(0,10)==d}))k++});
  cnt[d]=k;if(d<=t){seen++;cells+=k;if(k==S.modes.length)full++;if(d<t||k==S.modes.length)el++}});
 return {P:P,days:days,cnt:cnt,full:full,runs:runs,last:last,el:el,cells:cells,seen:seen,today:t}}
function sRunTip(S,m,r,at){var s=S.scans.filter(function(x){return x[0]==m&&x[1]==r})[0],tm=function(ts){return sshift(ts,r.slice(0,10))?sdm(ts):shm(ts)};
 return '§'+T('Skan ','Scan ')+sdd(r)+(s&&s[6]&&s[7]?'\n'+T('Skanowanie','Scanning')+'\t'+tm(s[6])+' – '+tm(s[7])+' ('+sdur(s[7]-s[6])+')':'')+
  '\n'+T('Na stronie od','On the site since')+'\t'+sdm(at)+(s?'\n'+T('Wiersze','Rows')+'\t'+snf(s[3])+'\n'+T('Strony','Pages')+'\t'+snf(s[2])+stag(m,s):'')}
function sEnd(S,m,r){var s=S.scans.filter(function(x){return x[0]==m&&x[1]==r})[0];return s&&s[7]?s[7]:0}
function stag(m,s){var at=/arranged/.test(m);
 return (s[5]!=null?'\n'+T('BattleTagi','BattleTags')+'\t'+spct(s[5])+'%'+(at?' '+T('slotów','of the slots'):''):at?'\n'+T('BattleTagi','BattleTags')+'\t–':'')+
  (at?'\n'+T('Pełne składy','Full line-ups')+'\t'+(s[8]!=null?spct(s[8])+'%':'–'):'')}
function sPor(k,g){
 var n=Math.min(k,8),a=g?[124,196,127]:[229,96,58],b=g?[225,255,215]:[255,222,130],o=[];
 for(var i=0;i<n;i++)o.push('rgb('+a.map(function(v,j){return Math.round(v+(b[j]-v)*i/(n-1))})+') '+(100*i/n).toFixed(2)+'% '+(100*(i+1)/n).toFixed(2)+'%');
 return ' r'+Math.min(k,4)+'" style="background:linear-gradient(135deg,'+o.join(',')+')'}
function shour(e,d,min){
 if(!e)return '<b>–</b>';
 var x=new Date(e*1000),h=x.getHours(),en=L=='en',sh=sshift(e,d),u=(en?(h<12?'am':'pm'):'')+(sh?(sh>0?'+':'−')+Math.abs(sh):'');
 return '<b>'+(en?h%12||12:sp2(h))+(min?':'+sp2(x.getMinutes()):'')+(u?'<small>'+u+'</small>':'')+'</b>'}
function statsGrid(S,K){
 var n=S.modes.length,t=K.today,days=K.days,shf=[0,0],o='<div class="sgw"><div class="sg" style="grid-template-columns:auto '+days.map(function(d){var k=Math.max.apply(null,S.modes.map(function(m){return Object.keys(K.P[m]||{}).filter(function(x){return x.slice(0,10)==d}).length}));return k==3?'64px':k==4?'84px':'44px'}).join(' ')+'"><span class="sgm"></span>';
 days.forEach(function(d,i){var x=sdate(d),mo=(i==0||x.getDate()==1)?x.toLocaleDateString(locFor(),{month:'short'}):'';
  o+='<span class="sgd'+(d==t?' now':'')+'"><i>'+(mo?esc(mo):'&nbsp;')+'</i>'+x.getDate()+'</span>'});
 S.modes.forEach(function(m){o+='<span class="sgm">'+esc(sml(m))+'</span>';
  days.forEach(function(d){var rs=Object.keys(K.P[m]||{}).filter(function(x){return x.slice(0,10)==d}).sort(),kk=rs.length,cls=kk?'c1'+(kk>1?sPor(kk):''):d>t?'fut':d==t?'now':'no';
   var ends=rs.map(function(r){return sEnd(S,m,r)}),te=ends.some(Boolean);
   if(kk<5)ends.forEach(function(e){var sh=e?sshift(e,d):0;if(sh)shf[sh>0?1:0]=1});
   var hh=te?'<span class="hrs">'+ends.map(function(e){return shour(e,d,kk<2)}).join('')+'</span>':rs.length?'✓':cls=='no'?'✕':'';
   o+='<span class="hc '+cls+'"'+stip(sml(m)+' · '+sdayl(d)+'\n'+(rs.length?rs.map(function(r){return sRunTip(S,m,r,K.P[m][r])}).join('\n—\n'):
    d>t?T('jeszcze przed nami','still ahead'):d==t?T('dziś jeszcze nic nowego na stronie','nothing new on the site yet today'):T('brak nowego pełnego skanu na stronie','no new complete scan on the site')))+'>'+(kk>4?'×'+kk:hh)+'</span>'})});
 o+='<span class="sgm sgt">'+T('Wszystkie tryby','All modes')+'</span>';
 days.forEach(function(d){var k=K.cnt[d]||0,on=S.modes.filter(function(m){return Object.keys(K.P[m]||{}).some(function(x){return x.slice(0,10)==d})}),
   off=S.modes.filter(function(m){return on.indexOf(m)<0}),rn=S.modes.map(function(m){return Object.keys(K.P[m]||{}).filter(function(x){return x.slice(0,10)==d}).length}),mn=Math.min.apply(null,rn),ex=mn?rn.filter(function(x){return x>mn}).length:0,cls=k==n?'full'+(mn>1?sPor(mn,1):''):k?'part':d>t?'fut':d==t?'now':'no';
  o+='<span class="hc sum '+cls+'"'+stip(sdayl(d)+'\n'+(d>t?T('jeszcze przed nami','still ahead'):T('Na stronie','On the site')+'\t'+(on.length?on.map(sml).join(', '):'–')+' ('+k+'/'+n+')'+(mn>1||ex?'\n'+T('Pełne skany rankingu','Full ladder scans')+'\t'+mn+(ex?' + '+ex+'/'+n:''):'')+
    (off.length?'\n'+T('Brak','Missing')+'\t'+off.map(sml).join(', '):'')))+'>'+(d>t?'':ex?(mn+ex/n).toFixed(1)+'×'+n:mn>1?mn+'×'+n:k)+'</span>'});
 return '<h2 class="hl">'+T('Skany na stronie','Scans on the site')+'<span class="hleg"><span><i class="hc c1"></i>'+T('nowy pełny skan','new complete scan')+'</span><span><i class="hc c1'+sPor(2)+'"></i>'+
  T('2 skany jednego dnia','2 scans in one day')+'</span><span><i class="hc c1'+sPor(3)+'"></i>3</span><span><i class="hc c1'+sPor(4)+'"></i>4+</span><span><i class="hc no">✕</i>'+T('brak skanu','no scan')+'</span><span><i class="hc fut"></i>'+T('przed nami','ahead')+'</span></span></h2>'+o+'</div></div><p class="dim small">'+T('Godziny = koniec skanu, w Twojej strefie czasowej: ','Times = end of the scan, in your time zone: ')+esc(tzName()||'UTC')+
  (shf[1]?' · +1 = '+T('następnego dnia','the next day'):'')+(shf[0]?' · −1 = '+T('poprzedniego dnia','the day before'):'')+'</p>'}
function saxes(W,H,M,xl,yl){return '<text class="al" x="'+((M.l+W-M.r)/2).toFixed(1)+'" y="'+(H-5)+'" text-anchor="middle">'+esc(xl)+'</text>'+
 '<text class="al" transform="translate(14,'+((M.t+H-M.b)/2).toFixed(1)+') rotate(-90)" text-anchor="middle">'+esc(yl)+'</text>'}
function snice(a,b,n){if(!(b>a))b=a+1;var r=(b-a)/(n||5),p=Math.pow(10,Math.floor(Math.log(r)/Math.LN10)),f=r/p,s=(f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*p,lo=Math.floor(a/s)*s,hi=Math.ceil(b/s)*s,t=[];
 for(var v=lo;v<=hi+s/2;v+=s)t.push(Math.round(v*1e6)/1e6);return {lo:lo,hi:hi,s:s,t:t}}
function sframe(W,H,M,x0,x1,yt,yf){
 var X=function(t){return M.l+(t-x0)/(x1-x0)*(W-M.l-M.r)},Y=function(v){return M.t+(yt.hi-v)/(yt.hi-yt.lo)*(H-M.t-M.b)},s='',ds=[];
 yt.t.forEach(function(v){var y=Y(v).toFixed(1);s+='<line class="gl'+(v==0?' z':'')+'" x1="'+M.l+'" x2="'+(W-M.r)+'" y1="'+y+'" y2="'+y+'"/><text x="'+(M.l-6)+'" y="'+(+y+4)+'" text-anchor="end">'+esc(yf(v))+'</text>'});
 var d=new Date(x0*1000);d.setHours(0,0,0,0);while(d.getTime()/1000<x1&&ds.length<400){ds.push(d.getTime()/1000);d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)}
 var ev=Math.max(1,Math.ceil(66/((W-M.l-M.r)/Math.max(1,(x1-x0)/86400))));
 ds.forEach(function(t,i){var x=X(t);if(x>M.l+1&&x<W-M.r)s+='<line class="gd" x1="'+x.toFixed(1)+'" x2="'+x.toFixed(1)+'" y1="'+M.t+'" y2="'+(H-M.b)+'"/>';
  var xc=X(t+43200);if(i%ev==0&&xc>M.l&&xc<W-M.r)s+='<text x="'+xc.toFixed(1)+'" y="'+(H-M.b+16)+'" text-anchor="middle">'+esc(new Date(t*1000).toLocaleDateString(locFor(),{day:'numeric',month:'short'}))+'</text>'});
 return {X:X,Y:Y,svg:s}}
function gpdDays(S){
 var G={},E=Infinity;
 function sn(w){var t=(w[2]+w[3])/2;return (S.seasons||[]).filter(function(x){return x[2]&&x[2]<=t}).length}
 function next(a,b){return b[2]-a[3]<=120&&sn(a)==sn(b)}
 function join(a,b){return [a[0],b[1],a[2],b[3],a[4]+b[4],a[5]+b[5]]}
 S.modes.forEach(function(m){var o=[],c=null;
  function shut(){var p=o[o.length-1];if(c)if(p&&next(p,c))o[o.length-1]=join(p,c);else o.push(c);c=null}
  (S.gpd[m]||[]).slice().sort(function(a,b){return a[2]-b[2]}).forEach(function(w){w=w.slice(0,6);if(c&&!next(c,w))shut();if(c&&w[3]-c[2]-86400>86400-(c[3]-c[2])){o.push(c);c=null}c=c?join(c,w):w;if(c[3]-c[2]>=72000){o.push(c);c=null}});
  if(c&&!o.length)o.push(c);else if(c)E=Math.min(E,o[o.length-1][3]);
  G[m]=o});
 return {g:G,end:E}}
function gpdAll(S,st,DG){
 var ws={},cuts=[],out=[];
 S.modes.forEach(function(m){ws[m]=DG.g[m];ws[m].forEach(function(w){cuts.push(w[2],w[3])})});
 cuts.sort(function(a,b){return a-b});cuts=cuts.filter(function(v,i){return !i||v-cuts[i-1]>60});
 for(var i=0;i+1<cuts.length;i++){var a=cuts[i],b=cuts[i+1],mid=(a+b)/2,sum=0,est=[];if(a>=DG.end-60)break;
  S.modes.forEach(function(m){var L=ws[m];if(!L.length){est.push(m);return}
   var w=L.filter(function(x){return x[2]<=mid&&x[3]>=mid})[0];
   if(!w){w=L.reduce(function(p,x){var d=Math.min(Math.abs(x[2]-mid),Math.abs(x[3]-mid));return !p||d<p[0]?[d,x]:p},null)[1];est.push(m)}
   sum+=w[5]/(w[4]/24)*(st.norm?SNORM[m]:1)});
  out.push([a,b,sum,est])}
 return out}
function gpdCtl(S,st){
 return '<div class="chips"><button type="button" data-gm="all"'+(st.gm.all?'':' class="off"')+'><i style="background:'+SMC.all+'"></i>'+T('Wszystkie','All')+'</button>'+S.modes.filter(function(m){return (S.gpd[m]||[]).length}).map(function(m){return '<button type="button" data-gm="'+esc(m)+'"'+(st.gm[m]?'':' class="off"')+'><i style="background:'+SMC[m]+'"></i>'+esc(sml(m))+'</button>'}).join('')+'</div>'+
  '<div class="chips"><button type="button" class="sw'+(st.norm?' on':'')+'" data-sw="norm" aria-pressed="'+(st.norm?'true':'false')+'">'+T('Znormalizowane','Normalized')+'</button>'+
  (Object.keys(S.w3c||{}).length?'<button type="button" class="sw'+(st.w3c?' on':'')+'" data-sw="w3c" aria-pressed="'+(st.w3c?'true':'false')+'">W3Champions</button>':'')+'</div>'}
function gpdDraw(S,st){
 var el=document.getElementById('gpd');if(!el)return;
 var W=Math.max(300,el.clientWidth-12),H=Math.round(Math.max(236,Math.min(346,W*.38+16))),M={l:76,r:10,t:10,b:42},x0=Infinity,x1=-Infinity,ym=0;
 var DG=gpdDays(S),rate=function(m,w){return w[5]/(w[4]/24)*(st.norm?SNORM[m]:1)},ms=S.modes.filter(function(m){return st.gm[m]&&(S.gpd[m]||[]).length});
 S.modes.forEach(function(m){DG.g[m].forEach(function(w){x0=Math.min(x0,w[2]);x1=Math.max(x1,w[3])})});
 if(!isFinite(x0)){el.innerHTML='<p class="dim">'+T('Za mało skanów, żeby policzyć gry.','Not enough scans to count games yet.')+'</p>';return}
 ms.forEach(function(m){DG.g[m].forEach(function(w){ym=Math.max(ym,rate(m,w))})});
 var AL=st.gm.all?gpdAll(S,st,DG):[];AL.forEach(function(x){ym=Math.max(ym,x[2])});
 var w3=st.w3c?Object.keys(S.w3c||{}).filter(function(m){return st.gm[m]&&!(m=='all'&&st.norm)}):[];
 w3.forEach(function(m){S.w3c[m].forEach(function(x){var a=sutc(x[0]);if(Math.min(a+86400,x1)-Math.max(a,x0)>=43200)ym=Math.max(ym,x[1]*(st.norm?SNORM[m]:1))})});
 var a0=new Date(x0*1000),a1=new Date(x1*1000);a0.setHours(0,0,0,0);a1=new Date(a1.getFullYear(),a1.getMonth(),a1.getDate()+1);x0=a0/1000;x1=a1/1000;
 var yt=snice(0,ym||1),F=sframe(W,H,M,x0,x1,yt,function(v){return snf(v)}),X=F.X,Y=F.Y,fills='',lines='',dash='',hits='';
 w3.forEach(function(m){var p='',prev=null;S.w3c[m].forEach(function(x){var a=sutc(x[0]),b=a+86400;if(Math.min(b,x1)-Math.max(a,x0)<43200)return;a=Math.max(a,x0);b=Math.min(b,x1);
   var v=x[1]*(st.norm?SNORM[m]:1),y=Y(v).toFixed(1);p+=(prev!==null&&Math.abs(prev-a)<1?'L':'M')+X(a).toFixed(1)+','+y+'L'+X(b).toFixed(1)+','+y;prev=b;
   hits+='<rect class="hit" x="'+X(a).toFixed(1)+'" y="'+(Y(v)-6).toFixed(1)+'" width="'+Math.max(3,X(b)-X(a)).toFixed(1)+'" height="12" fill="transparent"'+
    stip('W3Champions · '+(m=='all'?T('melee razem','melee total'):sml(m))+'\n'+T('Dzień (UTC)','Day (UTC)')+'\t'+sdayl(x[0])+'\n'+T('Gry','Games')+'\t'+snf(x[1])+(st.norm?'\n'+T('Znormalizowane','Normalized')+'\t'+snf(v):''))+'/>'});
  if(p)dash+='<path d="'+p+'" fill="none" stroke="'+W3C_GOLD+'" stroke-width="'+(m=='all'?2.4:1.6)+'" stroke-dasharray="5 4" opacity=".95"/>'});
 ms.forEach(function(m){var c=SMC[m],p='',prev=null;DG.g[m].forEach(function(w){var v=rate(m,w),a=X(w[2]),b=X(w[3]),y=Y(v);
   p+=(prev!==null&&Math.abs(prev-w[2])<120?'L':'M')+a.toFixed(1)+','+y.toFixed(1)+'L'+b.toFixed(1)+','+y.toFixed(1);prev=w[3];
   fills+='<rect x="'+a.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+Math.max(1,b-a).toFixed(1)+'" height="'+Math.max(0,Y(0)-y).toFixed(1)+'" fill="'+c+'" fill-opacity=".07"/>';
   hits+='<rect class="hit" x="'+a.toFixed(1)+'" y="'+(y-7).toFixed(1)+'" width="'+Math.max(4,b-a).toFixed(1)+'" height="14" fill="transparent"'+
    stip(sml(m)+' · Battle.net\n'+T('Od','From')+'\t'+sdm(w[2])+'\n'+T('Do','To')+'\t'+sdm(w[3])+'\n'+T('Czas','Duration')+'\t'+snf(w[4],1)+' '+T('godz.','h')+'\n'+
      T('Gry','Games')+'\t'+snf(w[5])+'\n'+T('Na dobę','Per day')+'\t'+snf(Math.round(w[5]/(w[4]/24)))+(st.norm?'\n'+T('Znormalizowane','Normalized')+'\t'+snf(Math.round(v)):''))+'/>'});
  lines+='<path d="'+p+'" fill="none" stroke="'+c+'" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>'});
 var aS='',aD='',py=null;
 AL.forEach(function(x){var a=X(x[0]),b=X(x[1]),y=Y(x[2]),g=(py===null?'M'+a.toFixed(1)+','+y.toFixed(1):'M'+a.toFixed(1)+','+py.toFixed(1)+'L'+a.toFixed(1)+','+y.toFixed(1))+'L'+b.toFixed(1)+','+y.toFixed(1);
  if(x[3].length)aD+=g;else aS+=g;py=y;
  hits+='<rect class="hit" x="'+a.toFixed(1)+'" y="'+(y-7).toFixed(1)+'" width="'+Math.max(4,b-a).toFixed(1)+'" height="14" fill="transparent"'+
   stip(T('Wszystkie tryby','All modes')+' · Battle.net\n'+T('Od','From')+'\t'+sdm(x[0])+'\n'+T('Do','To')+'\t'+sdm(x[1])+'\n'+(st.norm?T('Znormalizowane','Normalized'):T('Na dobę','Per day'))+'\t'+T('ok. ','about ')+snf(Math.round(x[2]))+'\n'+
     (x[3].length?T('Oszacowano dla','Estimated for')+'\t'+x[3].map(sml).join(', ')+'\n'+T('najbliższe zmierzone tempo (brak okna w tym czasie)','nearest measured rate (no window at that time)'):T('wszystkie tryby zmierzone','all modes measured')))+'/>'});
 if(aS)lines+='<path d="'+aS+'" fill="none" stroke="'+SMC.all+'" stroke-width="3.2" stroke-linejoin="round"/>';
 if(aD)lines+='<path d="'+aD+'" fill="none" stroke="'+SMC.all+'" stroke-width="3.2" stroke-dasharray="1 6" stroke-linecap="round"/>';
 el.innerHTML='<svg class="ch" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="'+esc(T('Gry dziennie','Games per day'))+'">'+F.svg+
  saxes(W,H,M,T('Data','Date'),T('Gry dziennie','Games per day')+(st.norm?' ('+T('znormalizowane','normalized')+')':''))+fills+dash+lines+hits+'</svg>'}
function poolCmpDraw(S,st,el){
 var ms=S.modes.filter(function(m){return (S.pool[m]||[]).length}),W=Math.max(300,el.clientWidth-12),H=Math.round(Math.max(270,Math.min(370,W*.36+40))),M={l:70,r:12,t:12,b:54},ym=0,s='',hits='';
 ms.forEach(function(m){var R=S.pool[m];ym=Math.max(ym,R[R.length-1][13])});
 var yt=snice(0,ym||1),Y=function(v){return M.t+(yt.hi-v)/(yt.hi-yt.lo)*(H-M.t-M.b)},cw=(W-M.l-M.r)/ms.length,bw=Math.max(10,Math.min(46,cw*.42));
 yt.t.forEach(function(v){var y=Y(v).toFixed(1);s+='<line class="gl'+(v==0?' z':'')+'" x1="'+M.l+'" x2="'+(W-M.r)+'" y1="'+y+'" y2="'+y+'"/><text x="'+(M.l-6)+'" y="'+(+y+4)+'" text-anchor="end">'+v+'</text>'});
 ms.forEach(function(m,i){var R=S.pool[m],r=R[R.length-1],cx=M.l+cw*(i+.5),on=m==st.pm;
  if(on)s+='<rect x="'+(cx-cw/2+2).toFixed(1)+'" y="'+M.t+'" width="'+(cw-4).toFixed(1)+'" height="'+(H-M.t-M.b)+'" fill="#ffffff" fill-opacity=".04" rx="6"/>';
  s+='<line x1="'+cx.toFixed(1)+'" x2="'+cx.toFixed(1)+'" y1="'+Y(r[13]).toFixed(1)+'" y2="'+Y(r[12]).toFixed(1)+'" stroke="#a39477" stroke-width="2"/>';
  s+='<line x1="'+(cx-bw/4).toFixed(1)+'" x2="'+(cx+bw/4).toFixed(1)+'" y1="'+Y(r[13]).toFixed(1)+'" y2="'+Y(r[13]).toFixed(1)+'" stroke="#e5603a" stroke-width="3"/>';
  s+='<line x1="'+(cx-bw/4).toFixed(1)+'" x2="'+(cx+bw/4).toFixed(1)+'" y1="'+Y(r[12]).toFixed(1)+'" y2="'+Y(r[12]).toFixed(1)+'" stroke="#7fc4ff" stroke-width="3"/>';
  s+='<rect x="'+(cx-bw/2).toFixed(1)+'" y="'+Y(r[8]).toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+Math.max(1,Y(r[4])-Y(r[8])).toFixed(1)+'" fill="#d9a521" fill-opacity=".35" stroke="#d9a521" stroke-opacity=".7" rx="3"/>';
  s+='<line x1="'+(cx-bw/2).toFixed(1)+'" x2="'+(cx+bw/2).toFixed(1)+'" y1="'+Y(r[6]).toFixed(1)+'" y2="'+Y(r[6]).toFixed(1)+'" stroke="#e8dcc2" stroke-width="2.2"/>';
  s+='<circle cx="'+cx.toFixed(1)+'" cy="'+Y(r[3]).toFixed(1)+'" r="4.2" fill="#d9a521" stroke="#1a1409" stroke-width="1.2"/>';
  var lb=sml(m).split(' ');
  s+='<text x="'+cx.toFixed(1)+'" y="'+(H-M.b+16)+'" text-anchor="middle"'+(on?' style="fill:var(--gold);font-weight:700"':'')+'>'+esc(lb[0])+(lb[1]?'<tspan x="'+cx.toFixed(1)+'" dy="12">'+esc(lb[1])+'</tspan>':'')+'</text>';
  hits+='<rect class="hit" x="'+(cx-cw/2).toFixed(1)+'" y="'+M.t+'" width="'+cw.toFixed(1)+'" height="'+(H-M.t-M.b)+'" fill="transparent"'+stip(spTip(m,r))+'/>'});
 el.innerHTML='<svg class="ch" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="'+esc(T('Porównanie trybów','Modes compared'))+'">'+s+
  saxes(W,H,M,T('Tryb','Mode'),'MMR')+hits+'</svg>'+
  '<div class="chips leg"><span><i style="background:#e5603a"></i>'+T('najwyższy MMR','highest MMR')+'</span><span><i style="background:#d9a521"></i>'+T('średni MMR','mean MMR')+
  '</span><span><i style="background:#e8dcc2"></i>'+T('mediana MMR','median MMR')+'</span><span><i style="background:#7fc4ff"></i>'+T('najniższy MMR','lowest MMR')+
  '</span><span><i style="background:rgba(217,165,33,.45)"></i>'+T('środkowe 80% rankingu','middle 80% of the ladder')+'</span></div>'+
  '<p class="dim small">'+T('Ostatni pełny skan każdego trybu. W trybach AT jeden wiersz to drużyna.','The latest complete scan of every mode. In AT modes a row is a team.')+'</p>'}
function poolCtl(S,st){
 return '<div class="chips">'+[['time',T('W czasie','Over time')],['cmp',T('Porównanie trybów','Modes compared')]].map(function(v){return '<button type="button" class="sw'+(v[0]==st.pc?' on':'')+'" data-pc="'+v[0]+'">'+v[1]+'</button>'}).join('')+'</div>'+
  '<div class="chips">'+S.modes.filter(function(m){return (S.pool[m]||[]).length}).map(function(m){return '<button type="button" class="sw'+(m==st.pm?' on':'')+'" data-pm="'+esc(m)+'">'+esc(sml(m))+'</button>'}).join('')+'</div>'}
function spTip(m,r){return sml(m)+' · '+T('skan ','scan ')+sdd(r[0])+'\n'+
 T('najwyższy MMR','highest MMR')+'\t'+snf(r[13])+'\n'+T('średni MMR','mean MMR')+'\t'+snf(r[3],1)+'\n'+T('mediana MMR','median MMR')+'\t'+snf(r[6])+'\n'+
 T('najniższy MMR','lowest MMR')+'\t'+snf(r[12])+'\n'+T('środkowe 80% rankingu','middle 80% of the ladder')+'\t'+snf(r[4])+' – '+snf(r[8])+'\n'+T('Liczba w rankingu','Number on the ladder')+'\t'+snf(r[2])+' '+un(m,r[2])}
function poolDraw(S,st){
 var m=st.pm,R=S.pool[m]||[],el=document.getElementById('pool'),ce=document.getElementById('poolc'),te=document.getElementById('poolt');if(!el)return;
 if(te)te.innerHTML='';
 if(!R.length){el.innerHTML='<p class="dim">'+T('Brak pełnych skanów tego trybu.','No complete scans of this mode.')+'</p>';ce.innerHTML='';return}
 var f=R[0],l=R[R.length-1];
 ce.innerHTML='<div class="cards act">'+
  '<div class="card"><b>'+snf(l[3],1)+'</b><span>'+T('średni MMR','mean MMR')+' · '+ssg(l[3]-f[3],1)+' '+ins(T('od {d}','since {d}'),{d:sdd(f[0])})+'</span></div>'+
  '<div class="card"><b>'+snf(l[6])+'</b><span>'+T('mediana MMR','median MMR')+' · '+ssg(l[6]-f[6])+'</span></div>'+
  '<div class="card"><b>'+snf(l[2])+'</b><span>'+(m.indexOf('arranged')>=0?ins(T('{n|drużyna|drużyny|drużyn} w rankingu','teams on the ladder'),{n:l[2]}):ins(T('{n|wpis|wpisy|wpisów} w rankingu','ladder entries'),{n:l[2]}))+' · '+ssg(l[2]-f[2])+'</span></div>'+
  '<div class="card"><b>'+snf(l[11]/1e6,2)+' '+T('mln','M')+'</b><span>'+T('suma MMR','total MMR')+' · '+ssg((l[11]-f[11])/1e6,2)+' '+T('mln','M')+'</span></div></div>';
 if(st.pc=='cmp')return poolCmpDraw(S,st,el);
 var W=Math.max(300,el.clientWidth-12),H=Math.round(Math.max(250,Math.min(350,W*.36+20))),M={l:70,r:12,t:12,b:42},ym=0;
 R.forEach(function(r){ym=Math.max(ym,r[13])});
 var a0=new Date(f[1]*1000),a1=new Date(l[1]*1000);a0.setHours(0,0,0,0);a1=new Date(a1.getFullYear(),a1.getMonth(),a1.getDate()+1);
 var yt=snice(0,ym||1),F=sframe(W,H,M,a0/1000,a1/1000,yt,function(v){return String(v)}),X=F.X,Y=F.Y,s=F.svg,hits='';
 var band='M'+R.map(function(r){return X(r[1]).toFixed(1)+','+Y(r[8]).toFixed(1)}).join('L')+'L'+R.slice().reverse().map(function(r){return X(r[1]).toFixed(1)+','+Y(r[4]).toFixed(1)}).join('L')+'Z';
 s+='<path d="'+band+'" fill="#d9a521" fill-opacity=".12" stroke="none"/>';
 var L=[['max',13,'#e5603a',2.2,T('najwyższy MMR','highest MMR'),0],['mean',3,'#d9a521',3.4,T('średni MMR','mean MMR'),1],['p50',6,'#e8dcc2',2.2,T('mediana MMR','median MMR'),0],['min',12,'#7fc4ff',2.2,T('najniższy MMR','lowest MMR'),0]];
 L.forEach(function(q){var p=R.map(function(r,i){return (i?'L':'M')+X(r[1]).toFixed(1)+','+Y(r[q[1]]).toFixed(1)}).join('');
  s+='<path d="'+p+'" fill="none" stroke="'+q[2]+'" stroke-width="'+q[3]+'" stroke-linejoin="round" stroke-linecap="round"/>';
  R.forEach(function(r){s+='<circle cx="'+X(r[1]).toFixed(1)+'" cy="'+Y(r[q[1]]).toFixed(1)+'" r="3.2" fill="'+q[2]+'"/>'})});
 R.forEach(function(r){var x=X(r[1]);hits+='<rect class="hit" x="'+(x-10).toFixed(1)+'" y="'+M.t+'" width="20" height="'+(H-M.t-M.b)+'" fill="transparent"'+stip(spTip(m,r))+'/>'});
 el.innerHTML='<svg class="ch" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="'+esc(T('MMR całej puli graczy','MMR of the whole player pool'))+'">'+s+
  saxes(W,H,M,T('Data','Date'),'MMR')+hits+'</svg>'+
  '<div class="chips leg">'+L.map(function(q){return '<span><i style="background:'+q[2]+'"></i>'+esc(q[4])+' '+snf(l[q[1]],q[5])+'</span>'}).join('')+
  '<span><i style="background:rgba(217,165,33,.35)"></i>'+T('środkowe 80% rankingu','middle 80% of the ladder')+' '+snf(l[4])+' – '+snf(l[8])+'</span></div>'}
function stop(q,x){
 if(!q||!q.length)return null;var n=q.length-1;if(x>=q[n])return 0;if(x<q[0])return 100;
 var lo=0,hi=n;while(hi-lo>1){var md=(lo+hi)>>1;if(q[md]<=x)lo=md;else hi=md}
 return Math.max(0,Math.min(100,100*(1-(lo+(q[hi]>q[lo]?(x-q[lo])/(q[hi]-q[lo]):0))/n)))}
function stp(v){return v==null?'–':snf(v,v>0&&v<1?2:1)+'%'}
function distCtl(S,st){
 return '<div class="chips">'+S.modes.filter(function(m){return (S.hist||{})[m]}).map(function(m){return '<button type="button" class="sw'+(m==st.dm?' on':'')+'" data-dm="'+esc(m)+'">'+esc(sml(m))+'</button>'}).join('')+'</div>'+
  '<div class="chips">'+[['now',T('Aktualny stan','Current state')],['all',T('Wszystkie skany sezonu','All scans this season')]].map(function(v){return '<button type="button" class="sw'+(v[0]==st.dv?' on':'')+'" data-dv="'+v[0]+'">'+v[1]+'</button>'}).join('')+'</div>'+
  '<div class="mymmr"><label for="dmmr">'+T('Twój MMR','Your MMR')+'</label><input id="dmmr" type="number" inputmode="numeric" min="0" max="9999" step="1" placeholder="4400" value="'+esc(st.my||'')+'"><span id="dres" class="dim"></span></div>'}
function distDraw(S,st){
 var el=document.getElementById('dist'),res=document.getElementById('dres'),m=st.dm,h=(S.hist||{})[m];if(!el)return;
 if(!h||!h.rows.length){el.innerHTML='<p class="dim">–</p>';if(res)res.textContent='';return}
 var nr=h.runs.length,q=h.q||[],P=S.pool[m]||[],N=P.length?P[P.length-1][2]:null;
 var W=Math.max(300,el.clientWidth-12),H=Math.round(Math.max(250,Math.min(330,W*.3+40))),M={l:70,r:52,t:36,b:42},rs=h.rows,bw=S.bin||100,lo=rs[0][0],hi=rs[rs.length-1][0]+bw,ym=0;
 rs.forEach(function(r){for(var i=1;i<=nr;i++)if(st.dv=='all'||i==nr)ym=Math.max(ym,r[i])});
 var yt=snice(0,ym),X=function(v){return M.l+(v-lo)/(hi-lo)*(W-M.l-M.r)},Y=function(v){return M.t+(yt.hi-v)/(yt.hi-yt.lo)*(H-M.t-M.b)},
  Yp=function(v){return M.t+(100-v)/100*(H-M.t-M.b)},s='',hits='',bp=Math.max(1,X(lo+bw)-X(lo)-1);
 var pmn=(W-M.l-M.r)<420,pmL=[],pmE=[];
 if(q.length)[[50,500],[25,750],[10,900],[5,950],[2,980],[1,990]].forEach(function(k){var x=X(q[k[1]]);if(x<M.l||x>W-M.r)return;
  var t=(pmn?'':T('Top ','Top '))+k[0]+'%',w=t.length*6.2+6,r=0;while(pmE[r]!=null&&pmE[r]>x-w/2)r++;pmE[r]=x+w/2;pmL.push([x,t,r])});
 if(pmL.length){var pmR=pmE.length+(pmn?1:0);M.t=14+12*pmR;H+=Math.max(0,M.t-36)}
 yt.t.forEach(function(v){var y=Y(v).toFixed(1);s+='<line class="gl'+(v==0?' z':'')+'" x1="'+M.l+'" x2="'+(W-M.r)+'" y1="'+y+'" y2="'+y+'"/><text x="'+(M.l-6)+'" y="'+(+y+4)+'" text-anchor="end">'+snf(v)+'</text>'});
 snice(lo,hi,Math.max(3,Math.floor((W-M.l-M.r)/70))).t.forEach(function(v){if(v>=lo&&v<=hi)s+='<text x="'+X(v).toFixed(1)+'" y="'+(H-M.b+16)+'" text-anchor="middle">'+v+'</text>'});
 rs.forEach(function(r){var x=X(r[0]);s+='<rect x="'+x.toFixed(1)+'" y="'+Y(r[nr]).toFixed(1)+'" width="'+bp.toFixed(1)+'" height="'+Math.max(0,Y(0)-Y(r[nr])).toFixed(1)+'" fill="#d9a521" fill-opacity=".8"/>';
  hits+='<rect class="hit" x="'+x.toFixed(1)+'" y="'+M.t+'" width="'+(bp+1).toFixed(1)+'" height="'+(H-M.t-M.b)+'" fill="transparent"'+
   stip(r[0]+(r[0]<0?' – ':'–')+(r[0]+bw-1)+' MMR · '+sml(m)+'\n'+(st.dv=='all'?h.runs.map(function(x,i){return T('skan ','scan ')+sdd(x)+'\t'+snf(r[i+1])}).reverse().join('\n'):T('skan ','scan ')+sdd(h.runs[nr-1])+'\t'+snf(r[nr])+' '+un(m,r[nr]))+
     (q.length?'\n'+T('Top ','Top ')+'%\t'+stp(stop(q,r[0]+bw-1))+' – '+stp(stop(q,r[0]-1)):''))+'/>'});
 if(st.dv=='all')for(var i=1;i<nr;i++){var p='';rs.forEach(function(r,j){var x=X(r[0]);p+=(j?'L':'M')+x.toFixed(1)+','+Y(r[i]).toFixed(1)+'L'+(x+bp+1).toFixed(1)+','+Y(r[i]).toFixed(1)});
  s+='<path d="'+p+'" fill="none" stroke="#7fc4ff" stroke-width="1.3" stroke-opacity="'+(0.3+0.6*i/nr).toFixed(2)+'"/>'}
 if(q.length){var p='';for(var k=0;k<=160;k++){var x=lo+(hi-lo)*k/160;p+=(k?'L':'M')+X(x).toFixed(1)+','+Yp(stop(q,x)).toFixed(1)}
  s+='<path d="'+p+'" fill="none" stroke="#6fd16f" stroke-width="1.5" opacity=".7"/>';
  [0,25,50,75,100].forEach(function(v){s+='<text x="'+(W-M.r+6)+'" y="'+(Yp(v)+4).toFixed(1)+'">'+v+'%</text>'});
  if(pmn&&pmL.length)s+='<text class="pml" x="'+M.l+'" y="'+(M.t-8-12*(pmR-1))+'" text-anchor="start">'+esc(T('Top ','Top ')+'%')+'</text>';
  pmL.forEach(function(k){var x=k[0].toFixed(1);
   s+='<line class="pm" x1="'+x+'" x2="'+x+'" y1="'+(M.t-4-12*k[2])+'" y2="'+(H-M.b)+'"/><text class="pml" x="'+x+'" y="'+(M.t-8-12*k[2])+'" text-anchor="middle">'+esc(k[1])+'</text>'})}
 var my=parseInt(st.my,10),msg=T('Wpisz MMR, a pokażę Twoje miejsce.','Type an MMR to see your place.');
 if(my>0&&q.length){var tp=stop(q,my),x=X(Math.max(lo,Math.min(hi,my))),ab=N!=null?Math.round(N*tp/100):null,rt=x>W-M.r-130;
  s+='<line x1="'+x.toFixed(1)+'" x2="'+x.toFixed(1)+'" y1="'+M.t+'" y2="'+(H-M.b)+'" stroke="#2f9bff" stroke-width="2.4"/>'+
   '<text class="pmy" x="'+(x+(rt?-6:6)).toFixed(1)+'" y="'+(M.t+14)+'" text-anchor="'+(rt?'end':'start')+'">'+esc(T('Ty: ','You: ')+T('Top ','Top ')+stp(tp))+'</text>';
  msg=snf(my)+' MMR · '+sml(m)+' · '+T('Top ','Top ')+stp(tp)+(ab!=null?' — '+ins(m.indexOf('arranged')>=0?T('wyżej: {a} z {n} drużyn','above you: {a} of {n} teams'):T('wyżej: {a} z {n} wpisów','above you: {a} of {n} ladder entries'),{a:ab,n:N}):'')}
 if(res)res.textContent=msg;
 el.innerHTML='<svg class="ch" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="'+esc(T('Rozkład MMR','MMR distribution'))+'">'+s+
  saxes(W,H,M,'MMR',T('Liczba w rankingu','Number on the ladder'))+'<text class="al" transform="translate('+(W-8)+','+((M.t+H-M.b)/2).toFixed(1)+') rotate(90)" text-anchor="middle">'+esc(T('Top ','Top ')+'%')+'</text>'+hits+'</svg>'+
  '<div class="chips leg"><span><i style="background:#d9a521"></i>'+T('ostatni pełny skan','latest complete scan')+' ('+esc(sdd(h.runs[nr-1]))+')</span>'+
  (st.dv=='all'&&nr>1?'<span><i style="background:#7fc4ff"></i>'+T('wcześniejsze skany','earlier scans')+' ('+esc(sdd(h.runs[0]))+' – '+esc(sdd(h.runs[nr-2]))+')</span>':'')+
  (q.length?'<span><i style="background:#6fd16f"></i>'+T('Top % (prawa oś)','Top % (right axis)')+'</span>':'')+'</div>'}
function scanTable(S,st,K){
 var L_=[];Object.keys(K.P).forEach(function(m){Object.keys(K.P[m]).forEach(function(r){L_.push([m,r,K.P[m][r],S.scans.filter(function(x){return x[0]==m&&x[1]==r})[0]||[]])})});
 if(!L_.length)return '';
 L_.sort(function(a,b){return b[2]-a[2]||S.modes.indexOf(a[0])-S.modes.indexOf(b[0])});
 var o='<h2>'+T('Lista skanów na stronie','List of scans on the site')+'</h2><div class="tw"><table><tr><th>'+T('Tryb','Mode')+'</th><th>'+T('Skan','Scan')+'</th><th>'+T('Na stronie od','On the site since')+'</th><th class="n">'+T('Czas skanu','Scan time')+'</th><th class="n">'+T('Strony','Pages')+'</th><th class="n">'+T('Wiersze','Rows')+'</th><th class="n">'+T('BattleTagi','BattleTags')+'</th><th class="n">'+T('Pełne składy','Full line-ups')+'</th></tr>';
 L_.slice(0,st.all?L_.length:12).forEach(function(x){var s=x[3];o+='<tr><td>'+esc(sml(x[0]))+'</td><td>'+esc(sdd(x[1]))+'</td><td>'+esc(sdm(x[2]))+'</td><td class="n">'+(s[6]&&s[7]?sdur(s[7]-s[6]):'–')+'</td><td class="n">'+snf(s[2])+'</td><td class="n">'+snf(s[3])+'</td><td class="n">'+(s[5]!=null?spct(s[5])+'%':'–')+'</td><td class="n">'+(/arranged/.test(x[0])?(s[8]!=null?spct(s[8])+'%':'–'):'')+'</td></tr>'});
if(L_.length>12)o+='<tr class="morerow"><td colspan="8"><a href="#" data-sall="1">'+(st.all?'▲ '+T('Zwiń','Collapse')+' ▲':'▼ '+T('Pokaż wszystkie','Show all')+' ('+L_.length+') ▼')+'</a></td></tr>';
 return o+'</table></div><p class="dim small">'+T('W AT BattleTagi to odsetek znanych slotów (członków drużyn), a pełne składy to drużyny, w których znamy wszystkich graczy.',
  'In AT, BattleTags = the share of known slots (team members); full line-ups = teams with every player known.')+' '+
  T('Sloty AT = realni członkowie drużyny (2–4, nazwy w wierszu rankingu); do 09.11 strona liczyła je nominalnie (drużyny × rozmiar trybu) - wszystkie skany są przeliczone.',
  'AT slots = the real members of a team (2-4, names in the ladder row); until 09.11 the site counted them nominally (teams × mode size) - every scan is recalculated.')+'</p>'}
function ppdDraw(S,st){
 var el=document.getElementById('ppd');if(!el)return;var A=S.ppd||[],n=A.length;
 if(!n){el.innerHTML='<p class="dim">'+T('Za mało skanów, żeby policzyć graczy.','Not enough scans to count players yet.')+'</p>';return}
 var W=Math.max(300,el.clientWidth-12),H=Math.round(Math.max(236,Math.min(346,W*.38+16))),M={l:76,r:10,t:10,b:42},t0=sdate(A[0][0])/1000,t1=sdate(sday(A[n-1][0],1))/1000;
 var G={},gl='',gd='',gp=0;(S.ppw||[]).forEach(function(g){G[g[0]]=g[1]});
 var F=sframe(W,H,M,t0,t1,snice(0,Math.max.apply(null,A.map(function(a){return Math.max(a[1]||1,G[a[0]]||0)}))),function(v){return snf(v)}),c=SMC.all,y0=F.Y(0),line='',area='',dots='',hits='',run=[];
 var w=(W-M.l-M.r)/n,r=Math.max(1.6,Math.min(4,w*.28)),P=function(p){return p[0].toFixed(1)+','+p[1].toFixed(1)};
 function flush(){if(run.length>1){line+='M'+run.map(P).join('L');area+='M'+run[0][0].toFixed(1)+','+y0.toFixed(1)+'L'+run.map(P).join('L')+'L'+run[run.length-1][0].toFixed(1)+','+y0.toFixed(1)+'Z'}run=[]}
 A.forEach(function(a){var s=sdate(a[0])/1000,x=F.X(s+43200),y=a[1]==null?0:F.Y(a[1]),t=sdayl(a[0])+'\n'+(a[1]==null?T('brak skanów z tego dnia','no scans of this day'):T('Gracze','Players')+'\t'+snf(a[1])),g=G[a[0]];
  if(g){t+='\nW3Champions\t'+snf(g);var q=P([x,F.Y(g)]).split(',');gl+=(gp?'L':'M')+q.join();gd+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+r.toFixed(1)+'" fill="'+W3C_GOLD+'" stroke="'+W3C_GOLD+'" stroke-width="'+(r<2.5?1:1.8)+'"/>'}gp=g?1:0;
  if(a[1]!=null)S.modes.forEach(function(m,i){t+='\n'+sml(m)+'\t'+(a[4][i]?snf(a[3][i])+(a[4][i]<22||a[4][i]>27?' ('+snf(a[4][i])+' '+T('godz.','h')+')':''):'–')});
  if(a[2])run.push([x,y]);else flush();
  if(a[1]!=null)dots+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r.toFixed(1)+'" fill="'+(a[2]==2?c:'#14110d')+'" stroke="'+c+'" stroke-width="'+(r<2.5?1:1.8)+'"/>';
  hits+='<rect class="hit pc" x="'+(x-w/2).toFixed(1)+'" y="'+M.t+'" width="'+w.toFixed(1)+'" height="'+(y0-M.t).toFixed(1)+'" fill="transparent"'+stip(t)+'/>'});
 flush();
 el.innerHTML='<svg class="ch" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="'+esc(T('Gracze dziennie','Players per day'))+'">'+F.svg+saxes(W,H,M,T('Data','Date'),T('Gracze','Players'))+
  '<path d="'+area+'" fill="'+c+'" opacity=".16"/><path d="'+line+'" fill="none" stroke="'+c+'" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>'+dots+
  (gl?'<path d="'+gl+'" fill="none" stroke="'+W3C_GOLD+'" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>'+gd:'')+hits+'</svg>'}
function upSec(S){
 var U=S.up||{},runs=Object.keys(U).sort(),full=runs.filter(function(r){return S.modes.every(function(m){return U[r][m]})&&U[r].all}),r=full[full.length-1];
 if(!r)return '';
 var a=U[r].all,o='<h2>'+T('Różni gracze w rankingu','Different players on the ladder')+'</h2>'+
  '<div class="cards act"><div class="card"><b>'+snf(a[0])+'</b><span>'+ins(T('{n|BattleTag|różne BattleTagi|różnych BattleTagów} we wszystkich {m} rankingach - każdy gracz raz','different BattleTags on all {m} ladders - every player once'),{n:a[0],m:S.modes.length})+'</span></div>'+
  '<div class="card"><b>'+T('ok. ','about ')+snf(a[3])+'</b><span>'+T('oszacowanie razem z wpisami bez odczytanego BattleTaga','estimate incl. entries without a read BattleTag')+'</span></div>'+
  '<div class="card"><b>'+esc(sdd(r))+'</b><span>'+T('data tego pełnego skanu','date of this full scan')+'</span></div></div>'+
  '<div class="tw"><table><tr><th>'+T('Tryb','Mode')+'</th><th class="n">'+T('Różne BattleTagi','Different BattleTags')+'</th><th class="n">'+T('Wpisy z BattleTagiem','Entries with a BattleTag')+'</th><th class="n">'+
  T('Wpisy bez BattleTaga','Entries without a BattleTag')+'</th><th class="n">'+T('Szacowana liczba graczy','Players estimate')+'</th></tr>';
 S.modes.concat(['all']).forEach(function(m){var x=U[r][m];if(!x)return;var al=m=='all';
  o+='<tr'+(al?' class="key"':'')+'><td>'+(al?'<b>'+T('Wszystkie tryby','All modes')+'</b>':esc(sml(m)))+'</td><td class="n">'+(al?'<b>':'')+snf(x[0])+(al?'</b>':'')+'</td><td class="n">'+snf(x[1])+'</td><td class="n">'+snf(x[2])+'</td><td class="n">'+snf(x[3])+'</td></tr>'});
 return o+'</table></div><p class="dim small">'+T('Gracz z kilkoma rasami albo w kilku trybach liczy się raz; w AT liczą się odczytani członkowie drużyn. Wpisy z BattleTagiem w sumie trybów są większe niż różne BattleTagi, bo ten sam gracz występuje wiele razy. Oszacowanie dolicza wpisy bez BattleTaga w tej samej proporcji.',
  'A player with several races or in several modes counts once; in AT the read team members count. Entries with a BattleTag add up to more than the different BattleTags because one player appears many times. The estimate adds the entries without a BattleTag in the same proportion.')+'</p>'}
function statsDraw(S,st){gpdDraw(S,st);ppdDraw(S,st);poolDraw(S,st);distDraw(S,st);if(window.hoursPage)try{hoursPage(document.getElementById('hours'),{L:L,esc:esc,snf:snf,stip:stip,locFor:locFor})}catch(e){console.error(e)}}
function statsPage(){
 var S=D.stats,root=document.getElementById('app');if(!S){root.innerHTML='';return}
 var st=window._st=window._st||{gm:{},norm:false,w3c:true,pm:'1v1',pv:'delta',pc:'time',all:false,dm:'1v1',dv:'now',my:''},K=strack(S,Math.floor(((root.clientWidth||900)-150)/48));
 S.modes.forEach(function(m){if(!(m in st.gm))st.gm[m]=true});if(!('all' in st.gm))st.gm.all=true;
 if(!(S.pool[st.pm]||[]).length)st.pm=S.modes.filter(function(m){return (S.pool[m]||[]).length})[0]||'1v1';
 if(!(S.hist||{})[st.dm])st.dm=S.modes.filter(function(m){return (S.hist||{})[m]})[0]||'1v1';
 var o=statsGrid(S,K)+(K.runs?'':'<p class="dim small">'+T('Od ','Since ')+esc(sdayl(S.since))+T(' żaden nowy skan nie jest jeszcze na stronie.',' no new scan is on the site yet.')+'</p>');
 o+='<h2>'+T('Gry dziennie','Games per day')+'</h2>'+gpdCtl(S,st)+'<div class="chart" id="gpd"></div><p class="dim small">'+
  T('Linia ciągła: gry w rankingu Battle.net między dwoma kolejnymi skanami trybu, podzielone przez czas między skanami (liczone z graczy obecnych w obu skanach). Linia przerywana: gry dziennie na W3Champions (dni UTC). Znormalizowane, jak na W3Champions: gry 2v2 i FFA liczone podwójnie, 3v3 potrójnie, 4v4 poczwórnie (AT tak samo), żeby porównać popularność trybów.',
   'Solid line: Battle.net ladder games between two consecutive scans of a mode, divided by the time between the scans (counted from players present in both scans). Dashed line: games per day on W3Champions (UTC days). Normalized, as on W3Champions: 2v2 and FFA games count twice, 3v3 three times, 4v4 four times (AT the same), to compare how popular the modes are.')+' '+T('Jeden schodek to mniej więcej doba: krótsze odstępy między skanami są łączone.','One step is about a day: shorter windows between scans are joined.')+'</p>'+
  '<p class="dim small">'+T('Wszystkie (niebieska): suma 8 trybów Battle.net, każda gra liczona raz - tryby to osobne kolejki (gry drużyn zgranych nie liczą się w rankingach losowych drużyn). Część kropkowana: któryś tryb nie miał w tym czasie okna między skanami, więc wzięte jest jego najbliższe zmierzone tempo. W3Champions (złota, przerywana): jego tryby melee razem (1v1, 2v2, 4v4, FFA), bez normalizacji i bez gier na mapach własnych. W3Champions nie ma trybów AT, a w 2v2 i FFA gra się tam bardzo rzadko.','All (blue): the 8 Battle.net modes summed, every game counted once - the modes are separate queues (arranged team games do not count on the random team ladders). Dotted part: some mode had no window between scans at that time, so its nearest measured rate is used. W3Champions (gold, dashed): its melee modes together (1v1, 2v2, 4v4, FFA), without normalization and without custom-map games. W3Champions has no AT modes, and 2v2 and FFA are rarely played there.')+'</p>';
 o+=upSec(S);
 o+='<h2>'+T('Rozkład MMR','MMR distribution')+'</h2>'+distCtl(S,st)+'<div class="chart" id="dist"></div>';
 o+='<h2>'+T('MMR całej puli graczy','MMR of the whole player pool')+'</h2>'+poolCtl(S,st)+'<div id="poolc"></div><div class="chart" id="pool"></div><div id="poolt"></div>';
 if((S.ppd||[]).length)o+='<h2>'+T('Gracze dziennie','Players per day')+'</h2>'+((S.ppw||[]).length?'<div class="chips leg"><span><i style="background:'+SMC.all+'"></i>Battle.net</span><span><i style="background:'+W3C_GOLD+'"></i>W3Champions</span></div>':'')+
  '<div class="chart" id="ppd"></div><p class="dim small">'+
  T('Ilu różnych graczy (BattleTagów) zagrało danego dnia co najmniej jedną grę w rankingu Battle.net, we wszystkich 8 trybach razem. Każdy gracz liczy się raz, nawet gdy grał w kilku trybach albo gdy dzień miał kilka skanów. Pusty punkt: w którymś trybie skany objęły mniej niż 22 albo więcej niż 27 godzin, liczba jest przybliżona. Przerwa w linii: brakuje 1v1, 2v2, 3v3, 4v4 albo FFA. Dzień = czas między skanami, którego środek przypada na ten dzień; dzień, który nie miałby żadnego, dostaje sąsiedni.','How many different players (BattleTags) played at least one Battle.net ladder game that day, in all 8 modes together. Every player counts once, even with games in several modes or on a day with several scans. Hollow point: in some mode the scans covered less than 22 or more than 27 hours, so the number is approximate. Break in the line: 1v1, 2v2, 3v3, 4v4 or FFA is missing. A day = the times between scans whose middle falls on it; a day left without one takes a neighbour’s.')+
  ((S.ppw||[]).length?' '+T('W3Champions (złota): ilu graczy zagrało tam danego dnia, policzone przez samo W3Champions: dni w czasie UTC, każdy gracz raz, wszystkie jego tryby razem, także mapy własne (np. Direct Strike). To porównanie wielkości, a nie tych samych trybów.','W3Champions (gold): how many players played there that day, as counted by W3Champions itself: days in UTC, every player once, all its modes together, custom maps included (e.g. Direct Strike). It compares the size of both, not the same modes.'):'')+'</p>';
 if(window.hoursPage)o+='<div id="hours"></div>';
 root.innerHTML=o;
 statsDraw(S,st);
 root.querySelectorAll('[data-gm]').forEach(function(b){b.onclick=function(){var m=b.dataset.gm;st.gm[m]=!st.gm[m];b.classList.toggle('off',!st.gm[m]);gpdDraw(S,st)}});
 root.querySelectorAll('[data-sw]').forEach(function(b){b.onclick=function(){var k=b.dataset.sw;st[k]=!st[k];b.classList.toggle('on',st[k]);b.setAttribute('aria-pressed',st[k]?'true':'false');gpdDraw(S,st)}});
 root.querySelectorAll('[data-pm]').forEach(function(b){b.onclick=function(){st.pm=b.dataset.pm;root.querySelectorAll('[data-pm]').forEach(function(x){x.classList.toggle('on',x.dataset.pm==st.pm)});poolDraw(S,st)}});
 root.querySelectorAll('[data-pv]').forEach(function(b){b.onclick=function(){st.pv=b.dataset.pv;root.querySelectorAll('[data-pv]').forEach(function(x){x.classList.toggle('on',x.dataset.pv==st.pv)});poolDraw(S,st)}});
 root.querySelectorAll('[data-pc]').forEach(function(b){b.onclick=function(){st.pc=b.dataset.pc;root.querySelectorAll('[data-pc]').forEach(function(x){x.classList.toggle('on',x.dataset.pc==st.pc)});poolDraw(S,st)}});
 root.querySelectorAll('[data-dm]').forEach(function(b){b.onclick=function(){st.dm=b.dataset.dm;root.querySelectorAll('[data-dm]').forEach(function(x){x.classList.toggle('on',x.dataset.dm==st.dm)});distDraw(S,st)}});
 root.querySelectorAll('[data-dv]').forEach(function(b){b.onclick=function(){st.dv=b.dataset.dv;root.querySelectorAll('[data-dv]').forEach(function(x){x.classList.toggle('on',x.dataset.dv==st.dv)});distDraw(S,st)}});
 var mi=document.getElementById('dmmr');if(mi)mi.oninput=function(){var v=mi.valueAsNumber;st.my=mi.validity.valid&&v===Math.floor(v)?String(v):'';distDraw(S,st)};
 var sa=root.querySelector('[data-sall]');if(sa)sa.onclick=function(e){e.preventDefault();st.all=!st.all;var y=window.scrollY;statsPage();window.scrollTo({top:y,behavior:'instant'})};
 var g=root.querySelector('.sgw'),nw=g&&g.querySelector('.sgd.now');if(nw)g.scrollLeft=Math.max(0,nw.offsetLeft-g.clientWidth/2);
 tipInit();
 if(!window._sres){window._sres=1;var tm=0;window.addEventListener('resize',function(){clearTimeout(tm);tm=setTimeout(function(){if(document.body.dataset.page=='stats'&&D.stats)statsDraw(D.stats,window._st)},150)})}}
function homePage(){
 var m=D.modes['1v1'],rc_=m.races,o='<div class="cards">';
 o+='<div class="card"><b>'+m.rows.toLocaleString(locFor())+'</b><span>'+ins(T('{n|wiersz|wiersze|wierszy} rankingu 1v1','1v1 ladder rows'),{n:m.rows})+'</span></div>';
 o+='<div class="card"><b>'+m.mmr_max+'</b><span>'+T('najwyższy MMR (1v1)','highest MMR (1v1)')+'</span></div>';
 o+='<div class="card"><b>'+m.mmr_median+'</b><span>'+T('mediana MMR','median MMR')+'</span></div>';
 var se=(((D.stats||{}).scans||[]).filter(function(x){return x[0]=='1v1'&&x[1]==m.date})[0]||[])[7],q=new Date(se*1000),sd=se?q.getFullYear()+'-'+sp2(q.getMonth()+1)+'-'+sp2(q.getDate()):m.date.slice(0,10);
 o+='<div class="card"><b>'+esc(sd)+'</b><span>'+T('data skanu','scan date')+(se?' · '+shm(se):'')+'</span></div></div>';
 o+='<h2>'+T('Podział ras (1v1)','Race split (1v1)')+'</h2><div class="cards">';
 var known=0;D.races.forEach(function(r){var n=rc_[r]||0;known+=n;o+='<div class="card"><b class="'+RC[r]+'">'+Math.round(n/m.rows*100)+'%</b><span>'+esc(rn(r))+' · '+n.toLocaleString(locFor())+'</span></div>'});
 var unread=Math.max(0,m.rows-known);if(unread)o+='<div class="card"><b>'+unread.toLocaleString(locFor())+'</b><span>'+T('rasa nieodczytana','race not read')+'</span></div>';
 o+='</div><p class="dim small">'+T('Procenty są zaokrąglone. Razem: ','Percentages are rounded. Total: ')+m.rows.toLocaleString(locFor())+' '+ins(T('{n|wpis|wpisy|wpisów} w rankingu','ladder entries'),{n:m.rows})+'.</p><h2>'+T('Top 10 według MMR (1v1)','Top 10 by MMR (1v1)')+'</h2><div class="tw"><table><tr><th class="n">'+T('Miejsce','Ladder rank')+'</th><th>'+T('Gracz','Player')+'</th><th>'+T('Rasa','Race')+'</th><th class="n">MMR</th></tr>';
 m.top.slice().sort(function(a,b){return b[3]-a[3]||a[0]-b[0]}).slice(0,10).forEach(function(r){o+='<tr><td class="n">'+r[0]+'</td><td>'+icon(r[7])+nm(r[1],r[8],r[0])+qa(r)+'</td><td>'+rc(r[2])+'</td><td class="n">'+r[3]+'</td></tr>'});
 o+='</table></div><p class="dim small">'+T('Pozycja w rankingu gry zależy od poziomu wpisu w rankingu, nie od MMR.','The in-game ladder rank follows the level of the ladder entry, not MMR.')+'</p>';
 o+='<h2>'+T('Wszystkie rankingi','All ladders')+'</h2><div class="tw"><table><tr><th>'+T('Tryb','Mode')+'</th><th class="n">'+T('Miejsca w rankingu','Ladder places')+'</th><th class="n">'+T('Na stronie','On the site')+'</th><th>'+T('Skan','Scan')+'</th></tr>';
 Object.keys(D.modes).forEach(function(k){var x=D.modes[k];
  o+='<tr><td><a href="ranking.html?mode='+encodeURIComponent(k)+'">'+esc(k)+'</a></td><td class="n">'+(x.size?x.size.toLocaleString(locFor()):'<span class="dim">≥ '+x.rows.toLocaleString(locFor())+'</span>')+'</td><td class="n">'+x.rows.toLocaleString(locFor())+' <span class="dim">'+un(k,x.rows)+'</span></td><td>'+esc(String(x.date).slice(0,10))+(x.partial?' · <b class="down">'+T('skan niepełny','incomplete scan')+'</b>':'')+'</td></tr>'});
 o+='</table></div><p class="dim small">'+T('Miejsca w rankingu = ostatnia ranga pełnego skanu. Na stronie jest trochę mniej wpisów, bo ukrywamy wiersze odczytane dwa razy (gracz przesunął się w trakcie skanu) i puste wiersze bez gracza.','Ladder places = the last rank of a complete scan. The site shows slightly fewer ladder entries because rows read twice (a player moved during the scan) and empty rows without a player are hidden.')+'</p>';
 document.getElementById('app').innerHTML=o}
function builtText(){return D.built_ts?whenTs(D.built_ts):D.built}
function aboutPage(){document.getElementById('built').textContent=builtText();document.getElementById('patch').textContent=D.patch;document.getElementById('scand').textContent=((D.modes['1v1']||{}).date||'').slice(0,10)}
function render(){
 chrome();var p=document.body.dataset.page;
 if(p=='home')homePage();else if(p=='ranking')rankingPage();else if(p=='records')recordsPage();else if(p=='icons')iconsPage();else if(p=='w3c')w3cPage();else if(p=='activity')activityPage();else if(p=='stats')statsPage();else if(p=='about')aboutPage();
 var f=document.getElementById('foot');if(f)f.textContent=T('Dane: ranking gry Warcraft III · aktualizacja ','Data: Warcraft III in-game ladder · updated ')+builtText()}
document.querySelectorAll('.lang button[data-l]').forEach(function(b){b.onclick=function(){setLang(b.dataset.l)}});
(function(){
 var app=document.getElementById('app');if(!app)return;
 if(window._fopen===undefined)window._fopen=false;
 function deco(){
  var ctls=app.querySelectorAll(':scope > .ctl:not(.tabs):not(.dec)');
  var bar=app.querySelector(':scope > .mbar');
  ctls.forEach(function(c,i){
   c.classList.add('dec');
   if(c.querySelectorAll('select,input').length<3){c.classList.add('few');return}
   if(!window._fopen)c.classList.add('collapsed');
   if(!bar){bar=document.createElement('div');bar.className='mbar';c.parentNode.insertBefore(bar,c)}
   var b=document.createElement('button');b.className='ftog'+(window._fopen?' on':'');b.textContent=(L=='pl'?'Filtry':L=='zh'?'筛选':L=='ko'?'필터':L=='de'?'Filter':'Filters');
   b.onclick=function(){window._fopen=!window._fopen;b.classList.toggle('on',window._fopen);app.querySelectorAll('.ctl.dec').forEach(function(x){x.classList.toggle('collapsed',!window._fopen)})};
   bar.appendChild(b);
   if(app.querySelector('table')&&!bar.querySelector('.ctog')){var t=document.createElement('button');t.className='ctog'+(document.body.classList.contains('cols-all')?' on':'');t.textContent=(L=='pl'?'Wszystkie kolumny':L=='zh'?'全部列':L=='ko'?'모든 열':L=='de'?'Alle Spalten':'All columns');
    t.onclick=function(){t.classList.toggle('on',document.body.classList.toggle('cols-all'))};bar.appendChild(t)}
  });
  var tb=app.querySelector('table.srt');
  if(tb&&!app.querySelector('.ctog')){var w=tb.parentNode,h=w.previousElementSibling,mb=document.createElement('div');mb.className='mbar';
   var t2=document.createElement('button');t2.className='ctog'+(document.body.classList.contains('cols-all')?' on':'');t2.textContent=(L=='pl'?'Wszystkie kolumny':L=='zh'?'全部列':L=='ko'?'모든 열':L=='de'?'Alle Spalten':'All columns');
   t2.onclick=function(){t2.classList.toggle('on',document.body.classList.toggle('cols-all'))};mb.appendChild(t2);(h||w).parentNode.insertBefore(mb,h||w)}
 }
 new MutationObserver(deco).observe(app,{childList:true});
 window._deco=deco;
})();
render();
if(window._deco)window._deco();
(function(){var a=document.querySelector('nav a.on'),n=a&&a.parentNode;if(n&&n.scrollWidth>n.clientWidth)n.scrollLeft=Math.max(0,a.offsetLeft-n.offsetLeft-(n.clientWidth-a.offsetWidth)/2)})();
anchor();
})();
