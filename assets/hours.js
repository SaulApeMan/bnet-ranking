window.hoursPage=(function(){
var L,esc,snf,stip,locFor,O=window.HOURS,BN=336,MIN=30,st={m:'all',d:'all',z:'me'};
var CO={all:'#2f9bff','1v1':'#e8833a','2v2':'#e8679a','3v3':'#3fb37f','4v4':'#a064d6',FFA:'#bdb4a2',AT:'#f3a6c6'},MO=['all','1v1','2v2','3v3','4v4','FFA','AT'];
var LG=['en','zh','ko','pl','de'];
var S={
title:['Popular hours','热门时段','인기 시간대','Popularne godziny','Beliebte Spielzeiten'],
lead:['When do people play on the Battle.net ladder? Pick a mode and see at what time a game is easiest to find.','玩家通常什么时候在战网天梯上对战？选择模式，看看什么时间最容易匹配到对局。','배틀넷 래더에서는 언제 게임을 많이 할까요? 모드를 고르고 게임을 가장 찾기 쉬운 시간을 확인하세요.','O jakich godzinach ludzie grają w rankingu Battle.net? Wybierz tryb i zobacz, kiedy najłatwiej znaleźć grę.','Wann wird auf der Battle.net-Rangliste gespielt? Wähle einen Modus und sieh, wann man am leichtesten ein Spiel findet.'],
all:['All modes','全部模式','모든 모드','Wszystkie tryby','Alle Modi'],
AT:['AT teams','固定组队 (AT)','고정 팀 (AT)','Drużyny AT','AT-Teams'],
days:['All days','每天','모든 요일','Wszystkie dni','Alle Tage'],
wd:['Mon–Fri','周一至周五','월–금','pn–pt','Mo–Fr'],
we:['Sat–Sun','周六、周日','토–일','sob.–niedz.','Sa–So'],
yours:['Your time ({z})','你的时间（{z}）','내 시간 ({z})','Twój czas ({z})','Deine Zeit ({z})'],
mode:['Mode','模式','모드','Tryb','Modus'],
dayg:['Days','日期','요일','Dni','Tage'],
zone:['Time zone','时区','시간대','Strefa czasowa','Zeitzone'],
busy:['Busy time','繁忙时段','붐비는 시간','Duży ruch','Viel Betrieb'],
quiet:['Quiet time','冷清时段','한산한 시간','Mały ruch','Wenig Betrieb'],
ph:['about {n} games an hour','每小时约 {n} 局','시간당 약 {n}게임','ok. {n} gier na godzinę','etwa {n} Spiele pro Stunde'],
wend:['Weekend','周末','주말','Weekend','Wochenende'],
vs:['games a day vs Mon–Fri','每日对局数（与周一至周五相比）','하루 게임 수 (월–금 대비)','gier na dobę wobec pn.–pt.','Spiele pro Tag gegenüber Mo–Fr'],
gph:['Games per hour','每小时对局','시간당 게임','Gry na godzinę','Spiele pro Stunde'],
gphe:['Games per hour (estimate)','每小时对局（估算）','시간당 게임 (추정)','Gry na godzinę (szacunek)','Spiele pro Stunde (Schätzung)'],
hour:['Hour of the day, {z}','一天中的时间，{z}','하루 시간, {z}','Godzina, {z}','Uhrzeit, {z}'],
now:['now','现在','지금','teraz','jetzt'],
rng:['Likely range','可能范围','예상 범위','Prawdopodobny zakres','Wahrscheinlicher Bereich'],
cnt:['Games counted','统计对局数','집계된 게임','Policzone gry','Gezählte Spiele'],
few:['Few games: rough guess','对局较少：仅为粗略估计','게임이 적어 대략적인 추정치','Mało gier: gruby szacunek','Wenige Spiele: grobe Schätzung'],
few2:['fewer than {n} games counted','统计对局少于 {n}','집계된 게임 {n}개 미만','policzone mniej niż {n} gier','weniger als {n} gezählte Spiele'],
bl:['3-hour blocks, because this mode has fewer games','此模式对局较少，按 3 小时分段','이 모드는 게임이 적어 3시간 단위로 표시','bloki po 3 godziny, bo w tym trybie jest mniej gier','3-Stunden-Blöcke, weil dieser Modus weniger Spiele hat'],
dbd:['Day by day','按星期','요일별','Dzień po dniu','Tag für Tag'],
tab:['Busy and quiet time by mode','各模式繁忙与冷清时段','모드별 붐비는 시간과 한산한 시간','Duży i mały ruch według trybu','Viel und wenig Betrieb nach Modus'],
gh:['Games/h','局/小时','게임/시간','Gry/godz.','Spiele/Std.'],
ev:['A new game every','每隔多久一局','새 게임 간격','Nowa gra co','Neues Spiel alle'],
s:['{n} s','{n} 秒','{n}초','{n} s','{n} s'],
mi:['{n} min','{n} 分钟','{n}분','{n} min','{n} Min.'],
n1h:['Where it comes from.','数据来源。','데이터 출처.','Skąd te liczby.','Woher die Zahlen kommen.'],
n1:['A player profile in the game lists the latest games with date and time. We counted {g} different games from the profiles of {p} players, {a} to {b}. The hours come from those lists; the number of games a day and the split between days of the week come from our full ladder scans.','游戏内的玩家资料会列出最近的对局及其日期和时间。我们统计了 {p} 名玩家资料中的 {g} 局不同对局（{a} 至 {b}）。时段来自这些列表；每日对局数和一周内的分布来自我们的完整天梯扫描。','게임 내 플레이어 프로필에는 최근 게임이 날짜와 시간과 함께 나옵니다. {a}부터 {b}까지 플레이어 {p}명의 프로필에서 서로 다른 게임 {g}개를 집계했습니다. 시간대는 이 목록에서, 하루 게임 수와 요일별 분포는 전체 래더 스캔에서 가져옵니다.','Profil gracza w grze pokazuje ostatnie gry z datą i godziną. Policzyliśmy {g} różnych gier z profili {p} graczy, od {a} do {b}. Godziny pochodzą z tych list, a liczba gier na dobę i podział na dni tygodnia z naszych pełnych skanów rankingu.','Ein Spielerprofil im Spiel zeigt die letzten Spiele mit Datum und Uhrzeit. Wir haben {g} verschiedene Spiele aus den Profilen von {p} Spielern gezählt, {a} bis {b}. Die Uhrzeiten kommen aus diesen Listen; die Spiele pro Tag und die Verteilung auf die Wochentage aus unseren vollständigen Ranglisten-Scans.'],
n2:['is the longest stretch of the day with more games than the daily average; quiet time is the rest.','指一天中对局数高于日均水平的最长连续时段；其余为冷清时段。','은 하루 중 게임이 평균보다 많은 가장 긴 구간이고, 나머지는 한산한 시간입니다.','to najdłuższa część doby, w której gier jest więcej niż średnio; reszta to mały ruch.','ist der längste Abschnitt des Tages mit mehr Spielen als im Tagesdurchschnitt; der Rest ist wenig Betrieb.'],
n3h:['What we do not know.','我们不知道的。','알 수 없는 것.','Czego nie wiemy.','Was wir nicht wissen.'],
n3:['These are estimates, not a count of every game. One hour can be off by up to about {a}% (all modes), {b}% (1v1 to 4v4) or {c}% (FFA, AT teams). Profiles show only the last 10–14 games, so people who play all day are seen less; we correct for that, but not perfectly. Other seasons of the year may look different.','这些是估算，并非每一局的统计。单个小时的误差最高可达约 {a}%（全部模式）、{b}%（1v1 至 4v4）或 {c}%（FFA、固定组队）。资料只显示最近 10–14 局，因此整天对战的玩家会被低估；我们对此做了修正，但并不完美。一年中的其他时节可能有所不同。','모든 게임을 센 것이 아니라 추정치입니다. 한 시간의 오차는 최대 약 {a}%(모든 모드), {b}%(1v1–4v4), {c}%(FFA, 고정 팀)일 수 있습니다. 프로필에는 최근 10–14게임만 나오므로 하루 종일 게임하는 사람은 적게 보입니다. 이를 보정하지만 완벽하지는 않습니다. 다른 계절에는 다를 수 있습니다.','To szacunek, a nie policzenie każdej gry. Jedna godzina może się mylić nawet o ok. {a}% (wszystkie tryby), {b}% (1v1 do 4v4) albo {c}% (FFA, drużyny AT). Profile pokazują tylko ostatnie 10–14 gier, więc kto gra cały dzień, jest widoczny słabiej; poprawiamy to, ale nie idealnie. O innej porze roku może być inaczej.','Das sind Schätzungen, keine Zählung jedes Spiels. Eine Stunde kann um bis zu etwa {a}% (alle Modi), {b}% (1v1 bis 4v4) oder {c}% (FFA, AT-Teams) danebenliegen. Profile zeigen nur die letzten 10–14 Spiele, deshalb sieht man Dauerspieler seltener; wir gleichen das aus, aber nicht perfekt. Zu anderen Jahreszeiten kann es anders aussehen.']};
function t(k,v){var i=LG.indexOf(L),x=S[k][i<0?0:i];return v?x.replace(/\{(\w+)\}/g,function(_,n){return v[n]}):x}
function name(m){return S[m]?t(m):m}
if(O&&O.m){
 var ms=Object.keys(O.m),r=[],n=[],e=[],i;for(i=0;i<BN;i++){r[i]=0;n[i]=0;ms.forEach(function(m){r[i]+=O.m[m].r[i];n[i]+=O.m[m].n[i]})}
 for(i=0;i<24;i++){var q=0,w=0;ms.forEach(function(m){var x=0;for(var k=0;k<7;k++)x+=O.m[m].r[k*48+i*2]+O.m[m].r[k*48+i*2+1];w+=x;q+=Math.pow(x*O.m[m].e[i],2)});e[i]=w?Math.sqrt(q)/w:1}
 O.m.all={r:r,n:n,e:e,g:O.games}}
function off(){return st.z=='me'?-new Date().getTimezoneOffset():60}
function zn(o){var a=Math.abs(o);return 'UTC'+(o<0?'−':'+')+Math.floor(a/60)+(a%60?':'+('0'+a%60).slice(-2):'')}
function sh(m){var k=Math.round((off()-60)/30),x=O.m[m],r=[],n=[];for(var i=0;i<BN;i++){var j=((i+k)%BN+BN)%BN;r[j]=x.r[i];n[j]=x.n[i]}return {r:r,n:n}}
function days(d){return d=='wd'?[0,1,2,3,4]:d=='we'?[5,6]:[0,1,2,3,4,5,6]}
function hrs(m,d){var s=sh(m),o=[],q=days(d);for(var h=0;h<24;h++){var v=0,n=0;q.forEach(function(k){v+=(s.r[k*48+h*2]+s.r[k*48+h*2+1])/2;n+=s.n[k*48+h*2]+s.n[k*48+h*2+1]});
 var c=((h-Math.round((off()-60)/60))%24+24)%24;o.push({v:v/q.length,n:n,e:O.m[m].e[c]*Math.sqrt(7/q.length)})}return o}
function f(v){return v>=100?snf(Math.round(v/10)*10):v>=10?snf(Math.round(v)):snf(v,1)}
function hh(h){return ('0'+(h%24)).slice(-2)+':00'}
function busy(a){
 var m=a.reduce(function(p,x){return p+x.v},0)/24,o=a.map(function(x,i){return (a[(i+23)%24].v+x.v+a[(i+1)%24].v)/3>=m}),bi=0,bn=0,i,n,s=0;for(i=0;i<24;i++){n=0;while(n<24&&o[(i+n)%24])n++;if(n>bn){bn=n;bi=i}}
 for(i=0;i<bn;i++)s+=a[(bi+i)%24].v;return {t:hh(bi)+'–'+hh(bi+bn),v:bn?s/bn:0,qt:hh(bi+bn)+'–'+hh(bi),qv:bn<24?(m*24-s)/(24-bn):0}}
function ev(v){if(!v)return '–';var s=3600/v;return s<90?t('s',{n:Math.round(s)}):t('mi',{n:s<600?snf(s/60,1).replace(/[.,]0$/,''):Math.round(s/60)})}
function nice(m){var p=Math.pow(10,Math.floor(Math.log(m)/Math.LN10));return [.2,.25,.5,1,2,2.5,5].map(function(x){return x*p}).filter(function(s){return m/s<=5})[0]}
function top4(x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h));return 'M'+x+','+(y+h)+'V'+(y+r)+'Q'+x+','+y+' '+(x+r)+','+y+'H'+(x+w-r)+'Q'+(x+w)+','+y+' '+(x+w)+','+(y+r)+'V'+(y+h)+'Z'}
var HAT='<defs><pattern id="hp" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#221c15"/><rect width="2" height="5" fill="#4a3e2e"/></pattern></defs>';
function mix(c,k){var a=[42,35,26],b=[1,3,5].map(function(i){return parseInt(c.substr(i,2),16)});return 'rgb('+a.map(function(x,i){return Math.round(x+(b[i]-x)*k)}).join(',')+')'}
function wday(d,w){return new Date(Date.UTC(2026,11,7+d)).toLocaleDateString(locFor(),{weekday:w||'short',timeZone:'UTC'})}
function date(s){var p=s.split('-');return new Date(+p[0],p[1]-1,+p[2]).toLocaleDateString(locFor(),{day:'numeric',month:'long',year:'numeric'})}
function chart(el){
 var c=CO[st.m],a=hrs(st.m,st.d),W=Math.max(300,el.clientWidth-12),P=W<600,Hh=P?240:320,Lf=P?38:58,R=6,Tp=22,Bo=P?46:44,
  nowH=Math.floor((((Date.now()/60000+off())%1440)+1440)%1440/60),ym=Math.max.apply(0,a.map(function(x){return x.v}))||1,stp=nice(ym*1.02),hi=Math.ceil(ym*1.02/stp)*stp,
  Y=function(v){return Tp+(1-v/hi)*(Hh-Tp-Bo)},cw=(W-Lf-R)/24,bw=Math.min(24,cw-(P?3:8)),s='',v,
  mx=a.reduce(function(p,x,i){return x.v>a[p].v?i:p},0),mn=a.reduce(function(p,x,i){return x.v<a[p].v?i:p},0),dt=t(st.d=='all'?'days':st.d);
 for(v=0;v<=hi+1e-9;v+=stp)s+='<line class="gl'+(v?'':' z')+'" x1="'+Lf+'" x2="'+(W-R)+'" y1="'+Y(v).toFixed(1)+'" y2="'+Y(v).toFixed(1)+'"/><text x="'+(Lf-6)+'" y="'+(Y(v)+4).toFixed(1)+'" text-anchor="end">'+snf(+v.toFixed(1),v%1?1:0)+'</text>';
 a.forEach(function(x,h){var X=Lf+cw*h+(cw-bw)/2,y=Y(x.v),low=x.n<MIN||x.e>.3,tp=hh(h)+'–'+hh(h+1)+' '+zn(off())+'\n'+name(st.m)+', '+dt+'\n'+t('gph')+'\t'+f(x.v)+'\n'+t('rng')+'\t'+f(x.v*(1-2*Math.min(.45,x.e)))+'–'+f(x.v*(1+2*x.e))+'\n'+t('cnt')+'\t'+snf(x.n)+(low?'\n'+t('few'):'');
  s+='<g class="b"'+stip(tp)+' role="img" aria-label="'+esc(tp.replace(/[\n\t]/g,' '))+'"><rect class="hit" fill="transparent" x="'+(Lf+cw*h).toFixed(1)+'" y="'+Tp+'" width="'+cw.toFixed(1)+'" height="'+(Hh-Tp-Bo)+'"/><path class="m" d="'+top4(+X.toFixed(1),+y.toFixed(1),+bw.toFixed(1),+(Y(0)-y).toFixed(1),4)+'" fill="'+(low?'url(#hp)':c)+'"/></g>';
  if(h==mx||(h==mn&&!P))s+='<text class="v" x="'+(Lf+cw*(h+.5)).toFixed(1)+'" y="'+(y-6).toFixed(1)+'" text-anchor="middle">'+f(x.v)+'</text>';
  if(!P||h%3==0)s+='<text x="'+(Lf+cw*(h+.5)).toFixed(1)+'" y="'+(Hh-Bo+16)+'" text-anchor="middle"'+(h==nowH?' class="now"':'')+'>'+('0'+h).slice(-2)+'</text>'});
 s+='<path d="M'+(Lf+cw*(nowH+.5)).toFixed(1)+','+(Hh-Bo+(P&&nowH%3?8:20))+'l4,6h-8z" fill="#d9a521"/><text class="al" x="'+(Lf+(W-Lf-R)/2)+'" y="'+(Hh-4)+'" text-anchor="middle">'+esc(t('hour',{z:zn(off())}))+(P||st.z=='me'?'':' (CET)')+' · ▴ '+esc(t('now'))+'</text>'+
  (P?'<text class="al" x="4" y="12">'+esc(t('gph'))+'</text>':'<text class="al" transform="translate(13,'+(Tp+(Hh-Tp-Bo)/2)+') rotate(-90)" text-anchor="middle">'+esc(t('gphe'))+'</text>');
 el.innerHTML='<svg class="ch" viewBox="0 0 '+W+' '+Hh+'" width="'+W+'" height="'+Hh+'" role="group" aria-label="'+esc(t('gph'))+'">'+HAT+s+'</svg>'}
function heat(el,lg){
 var c=CO[st.m],s0=sh(st.m),W=Math.max(280,el.clientWidth),P=W<600,Lf=P?48:58,R=6,ch=P?20:26,Tp=4,bl=(st.m=='FFA'||st.m=='AT')?3:1,nc=24/bl,cw=(W-Lf-R)/nc,C=[],mx=0,mi=1e9,s='',any=0,d,k,h;
 for(d=0;d<7;d++)for(k=0;k<nc;k++){var v=0,n=0;for(var i=0;i<bl*2;i++){v+=s0.r[d*48+k*bl*2+i];n+=s0.n[d*48+k*bl*2+i]}v/=bl*2;C.push([d,k,v,n]);if(n>=MIN){mx=Math.max(mx,v);mi=Math.min(mi,v)}}
 if(mi>mx)mi=mx=0;
 C.forEach(function(x){var lo=x[3]<MIN;if(lo)any=1;var u=Math.max(0,Math.min(1,(x[2]-mi)/(mx-mi||1))),h=x[1]*bl,tp=wday(x[0],'long')+' '+hh(h)+'–'+hh(h+bl)+' '+zn(off())+'\n'+name(st.m)+'\n'+t('gph')+'\t'+f(x[2])+'\n'+t('cnt')+'\t'+snf(x[3])+(lo?'\n'+t('few'):'');
  s+='<g class="b" data-tip="'+esc(tp)+'"><rect class="hit" fill="transparent" x="'+(Lf+cw*x[1]).toFixed(1)+'" y="'+(Tp+ch*x[0])+'" width="'+cw.toFixed(1)+'" height="'+ch+'"/><rect class="m" x="'+(Lf+cw*x[1]+1).toFixed(1)+'" y="'+(Tp+ch*x[0]+1)+'" width="'+(cw-2).toFixed(1)+'" height="'+(ch-2)+'" rx="'+(P?3:5)+'" fill="'+(lo?'url(#hp)':mix(c,.08+.92*u))+'"/></g>'});
 for(d=0;d<7;d++)s+='<text x="'+(Lf-7)+'" y="'+(Tp+ch*(d+.5)+4)+'" text-anchor="end">'+esc(wday(d))+'</text>';
 for(h=0;h<24;h+=(P||bl>1?3:1))s+='<text x="'+(bl>1?Lf+cw*(h/3+.5):Lf+cw*(h+.5)).toFixed(1)+'" y="'+(Tp+ch*7+15)+'" text-anchor="middle">'+('0'+h).slice(-2)+(bl>1&&!P?'–'+('0'+(h+3)%24).slice(-2):'')+'</text>';
 var Hh=Tp+ch*7+36;s+='<text class="al" x="'+(Lf+(W-Lf-R)/2)+'" y="'+(Hh-3)+'" text-anchor="middle">'+esc(t('hour',{z:zn(off())}))+'</text>';
 el.innerHTML='<svg class="ch" viewBox="0 0 '+W+' '+Hh+'" width="'+W+'" height="'+Hh+'" role="img" aria-label="'+esc(t('dbd')+': '+t('gph'))+'">'+HAT+s+'</svg>';
 lg.innerHTML='<span>'+f(mi)+'<i class="sc" style="background:linear-gradient(90deg,'+mix(c,.08)+','+c+')"></i>'+f(mx)+' · '+esc(t('gph'))+'</span>'+(any?'<span><i class="ht"></i>'+esc(t('few2',{n:MIN}))+'</span>':'')+(bl>1?'<span>'+esc(t('bl'))+'</span>':'')}
function table(){
 return '<table><tr><th>'+esc(t('mode'))+'</th><th>'+esc(t('busy'))+'</th><th class="n">'+esc(t('gh'))+'</th><th class="n dk">'+esc(t('ev'))+'</th><th>'+esc(t('quiet'))+'</th><th class="n">'+esc(t('gh'))+'</th><th class="n dk">'+esc(t('ev'))+'</th><th class="n dk">'+esc(t('cnt'))+'</th></tr>'+
 MO.map(function(m){var b=busy(hrs(m,st.d)),H=function(x){return '<span class="dk">'+x+'</span><span class="sm">'+x.replace(/:00/g,'')+'</span>'};
  return '<tr><td><i style="background:'+CO[m]+'"></i>'+esc(name(m))+'</td><td>'+H(b.t)+'</td><td class="n">'+f(b.v)+'</td><td class="n dk">'+esc(ev(b.v))+'</td><td>'+H(b.qt)+'</td><td class="n">'+f(b.qv)+'</td><td class="n dk">'+esc(ev(b.qv))+'</td><td class="n dk">'+snf(O.m[m].g)+'</td></tr>'}).join('')+'</table>'}
function pct(L_){return Math.max(1,Math.round(200*Math.max.apply(0,[].concat.apply([],L_.map(function(m){return O.m[m].e})))))}
function draw(box){
 var b=function(k,L_,cl){return L_.map(function(x){var on=st[k]==x[0];return '<button type="button" data-hk="'+k+'" data-hv="'+x[0]+'" aria-pressed="'+on+'" class="'+(cl?'sw':'')+(on?' on':'')+'">'+(x[2]?'<i style="background:'+x[2]+'"></i>':'')+esc(x[1])+'</button>'}).join('')},
  a=hrs(st.m,st.d),q=busy(a),sum=function(d){return hrs(st.m,d).reduce(function(p,x){return p+x.v},0)},pc=Math.round((sum('we')/(sum('wd')||1)-1)*100),nt=function(k,v){return esc(t(k,v))};
 box.innerHTML='<h2>'+nt('title')+'</h2><p class="dim">'+nt('lead')+'</p><div class="chips" role="group" aria-label="'+nt('mode')+'">'+b('m',MO.map(function(m){return [m,name(m),CO[m]]}),1)+'</div>'+
  '<div class="hrow"><div class="seg" role="group" aria-label="'+nt('dayg')+'">'+b('d',[['all',t('days')],['wd',t('wd')],['we',t('we')]])+'</div><div class="seg" role="group" aria-label="'+nt('zone')+'">'+b('z',[['me',t('yours',{z:zn(-new Date().getTimezoneOffset())})],['cet','CET']])+'</div></div>'+
  '<div class="hcards"><div class="card"><span>'+nt('busy')+'</span><b>'+q.t+'</b><em>'+nt('ph',{n:f(q.v)})+'</em></div><div class="card"><span>'+nt('quiet')+'</span><b>'+q.qt+'</b><em>'+nt('ph',{n:f(q.qv)})+'</em></div><div class="card"><span>'+nt('wend')+'</span><b>'+(pc>=0?'+':'−')+Math.abs(pc)+'%</b><em>'+nt('vs')+'</em></div></div>'+
  '<div class="chart" id="hmain"></div><h2>'+nt('dbd')+'</h2><div class="chart"><div id="hheat"></div><div class="hleg" id="hhleg"></div></div><h2>'+nt('tab')+'</h2><div class="tw htab">'+table()+'</div>'+
  '<div class="note"><p><b>'+nt('n1h')+'</b> '+nt('n1',{g:snf(O.games),p:snf(O.players),a:date(O.from),b:date(O.to)})+'</p><p><b>'+nt('busy')+'</b>'+(L=='ko'?'':' ')+nt('n2')+'</p><p><b>'+nt('n3h')+'</b> '+nt('n3',{a:pct(['all']),b:pct(['1v1','2v2','3v3','4v4']),c:pct(['FFA','AT'])})+'</p></div>';
 chart(document.getElementById('hmain'));heat(document.getElementById('hheat'),document.getElementById('hhleg'));
 box.querySelectorAll('button[data-hk]').forEach(function(x){x.onclick=function(){var k=x.dataset.hk,v=x.dataset.hv,y=window.scrollY;st[k]=v;draw(box);window.scrollTo({top:y,behavior:'instant'});
  var z=box.querySelector('button[data-hk="'+k+'"][data-hv="'+v+'"]');if(z)z.focus({preventScroll:true})}})}
return function(box,h){if(!box||!O||!O.m||!O.m.all)return;L=h.L;esc=h.esc;snf=h.snf;stip=h.stip;locFor=h.locFor;draw(box)}})();
