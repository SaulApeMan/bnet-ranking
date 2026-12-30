(function(){var B=window.PB,D=window.TOURNAMENTS,h=B.esc,app=document.getElementById("app"),cur=0,rs=0,all=false,older=false,N=12;
var LG=["en","zh","ko","pl","de"],LOC={en:"en-GB",zh:"zh-CN",ko:"ko-KR",pl:"pl-PL",de:"de-DE"};
var S={
champ:["Champion","冠军","우승","Zwycięzca","Sieger"],
champs:["Champions","冠军","우승","Zwycięzcy","Sieger"],
lchamp:["Latest champion","最新冠军","최근 우승자","Ostatni zwycięzca","Letzter Sieger"],
lchamps:["Latest champions","最新冠军","최근 우승자","Ostatni zwycięzcy","Letzte Sieger"],
nochamp:["No champion","无冠军","우승자 없음","Bez zwycięzcy","Kein Sieger"],
nofin:["Nobody won the final.","决赛无人获胜。","결승에서 이긴 선수가 없습니다.","Nikt nie wygrał finału.","Niemand hat das Finale gewonnen."],
beat:["Won against {x}","击败 {x}","{x} 상대로 승리","Pokonani: {x}","Siege gegen {x}"],
tour:["Tournament","赛事","토너먼트","Turniej","Turnier"],
start:["Started","开始时间","시작","Początek","Beginn"],
players:["Players","选手","플레이어","Gracze","Spieler"],
teams:["Teams","队伍","팀","Drużyny","Teams"],
player:["Player","选手","플레이어","Gracz","Spieler"],
team:["Team","队伍","팀","Drużyna","Team"],
bracket:["Bracket","淘汰赛","대진표","Drabinka","Turnierbaum"],
r16:["Round of {n}","{n} 强","{n}강","1/{k} finału","Runde der letzten {n}"],
r8:["Quarter-finals","四分之一决赛","8강","Ćwierćfinały","Viertelfinale"],
r4:["Semi-finals","半决赛","4강","Półfinały","Halbfinale"],
r2:["Final","决赛","결승","Finał","Finale"],
s16:["Last {n}","{n} 强","{n}강","1/{k}","Letzte {n}"],
s8:["Quarters","八强","8강","1/4","Viertel"],
s4:["Semis","四强","4강","1/2","Halb"],
b8:["Quarter-final","四分之一决赛","8강","Ćwierćfinał","Viertelfinale"],
b4:["Semi-final","半决赛","4강","Półfinał","Halbfinale"],
b0:["Preliminary round","预赛","예선","Eliminacje","Vorrunde"],
bye:["bye (no opponent)","轮空（无对手）","부전승 (상대 없음)","wolny los (bez rywala)","Freilos (kein Gegner)"],
none:["no match","无比赛","경기 없음","bez meczu","kein Spiel"],
nobody:["nobody won this match","此场无人获胜","승자 없는 경기","nikt nie wygrał tego meczu","niemand hat dieses Spiel gewonnen"],
gone:["removed","已移除","삭제됨","usunięto","entfernt"],
won:["Won","胜","승","Wygr.","Siege"],
lost:["Lost","负","패","Przegr.","Niederl."],
draw:["Draw","平","무","Remis","Unent."],
pts:["Points","积分","승점","Punkty","Punkte"],
cut:["the best {n} play in the bracket","前 {n} 名进入淘汰赛","상위 {n}이(가) 본선 진출","najlepsza {n} gra w drabince","die besten {n} kommen in den Turnierbaum"],
cut2:["{n} play in the bracket","{n} 个进入淘汰赛","{n}이(가) 본선 진출","w drabince gra {n}","{n} spielen im Turnierbaum"],
allp:["All players went on to the bracket.","所有选手均进入淘汰赛。","모든 플레이어가 본선에 진출했습니다.","Wszyscy gracze weszli do drabinki.","Alle Spieler kamen in den Turnierbaum."],
allt:["All teams went on to the bracket.","所有队伍均进入淘汰赛。","모든 팀이 본선에 진출했습니다.","Wszystkie drużyny weszły do drabinki.","Alle Teams kamen in den Turnierbaum."],
next:["Next tournaments","即将举行","다음 토너먼트","Najbliższe turnieje","Nächste Turniere"],
inh:["in {n} h","{n} 小时后","{n}시간 후","za {n} godz.","in {n} Std."],
ind:["in {n} days","{n} 天后","{n}일 후","za {n} dni","in {n} Tagen"],
soon:["starts soon","即将开始","곧 시작","zaraz początek","gleich"],
hist:["All tournaments","全部赛事","전체 토너먼트","Wszystkie turnieje","Alle Turniere"],
date:["Date","日期","날짜","Data","Datum"],
mode:["Mode","模式","모드","Tryb","Modus"],
older:["Show all {n} tournaments","显示全部 {n} 场赛事","토너먼트 {n}개 모두 보기","Pokaż wszystkie turnieje ({n})","Alle {n} Turniere zeigen"],
most:["Most tournaments played","参赛次数最多","최다 참가 플레이어","Najwięcej turniejów","Meiste Turniere"],
since:["Counted since {d}. Tournaments: {t}, players: {p}.","自 {d} 起统计。赛事 {t} 场，选手 {p} 名。","{d}부터 집계. 토너먼트 {t}개, 플레이어 {p}명.","Liczone od {d}. Turnieje: {t}, gracze: {p}.","Gezählt seit {d}. Turniere: {t}, Spieler: {p}."],
played:["Played","参赛","참가","Udział","Gespielt"],
best:["Best result","最佳成绩","최고 성적","Najlepszy wynik","Bestes Ergebnis"],
more:["Show all {n} players","显示全部 {n} 名选手","플레이어 {n}명 모두 보기","Pokaż wszystkich graczy ({n})","Alle {n} Spieler zeigen"],
less:["Show the first 10","只显示前 10 名","상위 10명만 보기","Pokaż pierwszych 10","Nur die ersten 10 zeigen"],
note:["Results as shown in the game. Times are in your time zone.","结果以游戏内显示为准。时间为您所在时区。","결과는 게임에 표시된 그대로입니다. 시간은 접속한 곳의 시간대입니다.","Wyniki tak, jak pokazała je gra. Godziny w Twojej strefie czasowej.","Ergebnisse wie im Spiel angezeigt. Zeiten in deiner Zeitzone."]};
function t(k,v){var s=S[k][LG.indexOf(B.lang())];return v?s.replace(/\{(\w+)\}/g,function(_,x){return v[x]}):s}
function day(s,o){return new Date(s*1000).toLocaleDateString(LOC[B.lang()],o||{day:"numeric",month:"short",year:"numeric"})}
function hour(s){return new Date(s*1000).toLocaleTimeString(LOC[B.lang()],{hour:"2-digit",minute:"2-digit"})}
function go(p,x){return p[2]?'<a class="ia" tabindex="-1" aria-hidden="true" title="'+h(p[0])+'" href="player.html?p='+p[2]+'">'+x+"</a>":x}
function ic(p,c){return go(p,p[1]?'<img'+(c?' class="ic"':"")+' src="icons/icon-'+p[1]+'.png" alt="">':'<span class="'+(c?"ic ":"")+'np"></span>')}
function nm(p,c){return p[2]?'<a'+(c?' class="'+c+'"':"")+' href="player.html?p='+p[2]+'">'+h(p[0])+"</a>":'<span'+(c?' class="'+c+'"':"")+">"+h(p[0])+"</span>"}
function who(T,n){var a=T.tm[n];return a?a.map(function(i){return T.p[i]}):[[t("gone"),"",""]]}
function side(T,n,k){
  if(n==null)return'<div class="r e"><span>'+h(t("bye"))+"</span></div>";
  var a=who(T,n);return'<div class="r '+k+'">'+(a.length>1?'<div class="pr">'+a.map(function(p){return"<div>"+ic(p)+nm(p)+"</div>"}).join("")+"</div>":ic(a[0])+nm(a[0]))+"</div>"}
function rounds(T){
  var r={};T.br.forEach(function(m){(r[m[0]]=r[m[0]]||[]).push(m)});
  return Object.keys(r).sort(function(a,b){return a-b}).map(function(k){return r[k]}).filter(function(v,i){return i||v.some(function(m){return m[1]!=null&&m[2]!=null})})}
function rname(n,s){var k=2*n,v={n:k,k:n};return n===1?t("r2"):n===2?t(s?"s4":"r4"):n===4?t(s?"s8":"r8"):t(s?"s16":"r16",v)}
function bname(b){return b===1?t("champ"):b===2?t("r2"):b===4?t("b4"):b===8?t("b8"):b?t("r16",{n:b,k:b/2}):t("b0")}
function names(T,n,c,j){return who(T,n).map(function(p){return c?ic(p,1)+nm(p,c):nm(p)}).join(j)}
function pick(i){cur=i;rs=0;draw();var u=new URL(location.href);u.searchParams.set("t",D.t[i].id);try{history.replaceState(null,"",u)}catch(e){}}
function draw(){
  var T=D.t[cur],R=rounds(T),team=T.pre.some(function(x){return(T.tm[x[1]]||[]).length>1}),whole=team?T.pre.filter(function(x){return(T.tm[x[1]]||[]).length>1}).length:T.pre.length,ch=T.ch,C=ch==null?[]:who(T,ch),beat=[],o="";
  T.br.forEach(function(m){if(ch!=null&&m[3]===ch){var l=m[1]===ch?m[2]:m[1];if(l!=null)beat.push(who(T,l).map(function(p){return h(p[0])}).join(" + "))}});
  o+='<div class="pick">'+D.t.slice(0,8).map(function(x,i){return'<button type="button" data-i="'+i+'" aria-pressed="'+(i===cur)+'">'+h(x.m)+" · "+day(x.s,{day:"numeric",month:"short"})+"</button>"}).join("")+(cur>7?'<button type="button" data-i="'+cur+'" aria-pressed="true">'+h(T.m)+" · "+day(T.s)+"</button>":"")+"</div>";
  var F=R.length?R[R.length-1]:[],nf=ch==null&&F.length===1&&F[0][1]!=null&&F[0][2]!=null&&F[0][3]==null;
  o+='<div class="hero'+(ch==null?" n":"")+'">'+(ch==null?"":'<div class="pic'+(C.length>1?" d":"")+'">'+C.map(function(p){return go(p,p[1]?'<img src="icons-large/'+p[1]+'.png" alt="">':'<span class="np"></span>')}).join("")+"</div>")+"<div><small>"+(ch==null?h(T.m)+" · "+day(T.s,{day:"numeric",month:"short"}):"♛ "+h(t((cur?"":"l")+"champ"+(C.length>1?"s":""))))+'</small><div class="who">'+(ch==null?"<span>"+h(t("nochamp"))+"</span>":C.map(function(p){return nm(p)}).join(" <i>+</i> "))+"</div>"+(nf?"<p>"+h(t("nofin"))+"</p>":"")+(beat.length?"<p>"+h(t("beat")).replace("{x}",function(){return"<b>"+beat.join("</b>, <b>")+"</b>"})+"</p>":"")+
    '</div><div class="facts"><div>'+h(t("tour"))+"<b>"+h(T.k)+"</b></div><div>"+h(t("start"))+"<b>"+day(T.s)+", "+hour(T.s)+"</b></div><div>"+h(t(team?"teams":"players"))+"<b>"+B.num(whole)+(whole<T.pre.length?"+":"")+"</b></div></div></div>";
  if(R.length)o+="<h2>"+h(t("bracket"))+'</h2><div class="rsel seg">'+R.map(function(v,i){return'<button type="button" data-r="'+i+'" class="'+(i===rs?"on":"")+'" aria-pressed="'+(i===rs)+'">'+h(rname(v.length,1))+"</button>"}).join("")+'</div><div class="brk">'+R.map(function(v,i){
    return'<div class="rd'+(i===rs?" on":"")+'"><h4>'+h(rname(v.length))+'</h4><div class="ms">'+v.map(function(m){
      var a=m[1],b=m[2],w=m[3];return'<div class="sl"><div class="mt'+(ch!=null&&w===ch?" c":"")+'">'+(a==null&&b==null?'<div class="r e"><span>'+h(t("none"))+"</span></div>":side(T,a,w!=null&&w===a?"w":"l")+side(T,b,w!=null&&w===b?"w":"l"))+(w==null&&a!=null&&b!=null?'<div class="nw">'+h(t("nobody"))+"</div>":"")+"</div></div>"}).join("")+"</div></div>"}).join("")+"</div>";
  var cut=T.pre.filter(function(x){return x[6]}).length,every=cut===T.pre.length,best=T.pre.every(function(x){return!x[6]||x[0]!=null&&x[0]<=cut});
  o+='<div class="two"><section><h2>'+h(t("b0"))+'</h2><div class="tw pre"><table><thead><tr><th class="n">#</th><th>'+h(t(team?"team":"player"))+'</th><th class="n">'+["won","lost","draw","pts"].map(function(k){return h(t(k))}).join('</th><th class="n">')+"</th></tr></thead><tbody>"+T.pre.map(function(x,i){
    return'<tr class="'+(x[6]?i===cut-1&&!every?"cut":"":"out")+'"><td class="n">'+(x[0]==null?"–":x[0])+"</td><td>"+who(T,x[1]).map(function(p){return'<span class="g">'+ic(p,1)+nm(p,"pl")+"</span>"}).join('<span class="dim pl2"> + </span>')+'</td><td class="n">'+x.slice(2,6).map(function(v){return v==null?"–":v}).join('</td><td class="n">')+"</td></tr>"+
      (i===cut-1&&!every?'<tr class="cl"><td colspan="6">'+h(t(best?"cut":"cut2",{n:cut}))+"</td></tr>":"")}).join("")+"</tbody></table></div>"+(every?'<p class="small dim">'+h(t(team?"allt":"allp"))+"</p>":"")+"</section><section>";
  var now=Date.now()/1000,nx=D.cal.filter(function(x){return x[0]>now}).slice(0,5);
  if(nx.length)o+="<h2>"+h(t("next"))+'</h2><div class="up">'+nx.map(function(x){var n=Math.floor((x[0]-now)/3600);return"<div><b>"+h(x[1])+"</b><span>"+day(x[0],{weekday:"long",day:"numeric",month:"short"})+", "+hour(x[0])+"</span><small>"+h(n<1?t("soon"):n<48?t("inh",{n:n}):t("ind",{n:Math.floor(n/24)}))+"</small></div>"}).join("")+"</div>";
  o+="<h2>"+h(t("hist"))+'</h2><div class="tw"><table><thead><tr><th>'+["date","mode","champ"].map(function(k){return h(t(k))}).join("</th><th>")+"</th></tr></thead><tbody>"+D.t.slice(0,older?1e4:N).map(function(x,i){
    return'<tr><td><button type="button" class="lk" data-i="'+i+'">'+day(x.s,{day:"numeric",month:"short"})+"</button></td><td>"+h(x.m)+'</td><td class="wr">'+(x.ch==null?'<span class="dim">'+h(t("nochamp"))+"</span>":names(x,x.ch,"pl",' <span class="dim">+</span> '))+"</td></tr>"}).join("")+"</tbody></table></div>"+(D.t.length>N&&!older?'<button type="button" class="more ol">'+h(t("older",{n:B.num(D.t.length)}))+"</button>":"");
  var pos=0;o+="<h2>"+h(t("most"))+'</h2><p class="small dim topn">'+h(t("since",{d:day(D.t[D.t.length-1].s),t:B.num(D.t.length),p:B.num(D.top.length)}))+'</p><div class="tw top"><table><thead><tr><th class="n">#</th><th>'+h(t("player"))+'</th><th class="n">'+h(t("played"))+'</th><th class="n">'+h(t("won"))+"</th><th>"+h(t("best"))+"</th></tr></thead><tbody>"+D.top.map(function(x,i){
    var y=D.top[i-1];if(!y||y[3]!==x[3]||y[4]!==x[4]||y[5]!==x[5])pos=i+1;
    return i>=(all?1e4:10)?"":'<tr class="'+(x[5]===1?"ch":"")+'"><td class="n">'+pos+"</td><td>"+ic(x,1)+nm(x,"pl")+'</td><td class="n">'+x[3]+'</td><td class="n">'+(x[4]||"–")+'</td><td class="res">'+(x[5]===1?"♛ ":"")+h(bname(x[5]))+"</td></tr>"}).join("")+"</tbody></table></div>"+(D.top.length>10?'<button type="button" class="more al">'+h(all?t("less"):t("more",{n:B.num(D.top.length)}))+"</button>":"")+'</section></div><p class="small dim tnote">'+h(t("note"))+"</p>";
  app.className="tn";app.innerHTML=o}
app.onclick=function(e){
  var b=e.target.closest("button");if(!b)return;
  if(b.dataset.i!=null){pick(+b.dataset.i);if(b.className==="lk")window.scrollTo(0,0)}
  else if(b.dataset.r!=null){rs=+b.dataset.r;draw()}
  else if(b.classList.contains("al")){all=!all;draw()}
  else if(b.classList.contains("ol")){older=true;draw()}};
var q=B.QS.get("t");D.t.forEach(function(x,i){if(x.id===q)cur=i});
B.start(draw)})();
