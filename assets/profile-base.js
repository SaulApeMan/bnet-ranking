(function(){
var LANGS=["en","zh","ko","pl","de"],LOC={en:"en-GB",zh:"zh-CN",ko:"ko-KR",pl:"pl-PL",de:"de-DE"},TR=window.I18N||{},C=window.PROFILE_COMMON,L="",draw=null;
try{L=localStorage.getItem("lang")||""}catch(e){}
var QS=new URLSearchParams(location.search);if(LANGS.indexOf(QS.get("lang"))>=0)L=QS.get("lang");
if(LANGS.indexOf(L)<0)L="en";
var S={
profile:["Profile","个人资料","프로필","Profil","Profil"],
ranking:["Ranking","排名","랭킹","Ranking","Rangliste"],
activity:["Activity","活跃度","활동","Aktywność","Aktivität"],
life:["Lifetime stats","生涯数据","통산 전적","Cała historia","Gesamtstatistik"],
scanned:["Profile scanned: {d}","资料扫描于 {d}","프로필 스캔: {d}","Skan profilu: {d}","Profil gescannt: {d}"],
notread:["Not read yet","尚未读取","아직 읽지 않음","Jeszcze nieodczytane","Noch nicht gelesen"],
allzero:["Profile scanned: {d}. The game showed only zeros.","资料扫描于 {d}。游戏只显示 0。","프로필 스캔: {d}. 게임에 0만 표시되었습니다.","Skan profilu: {d}. Gra pokazała same zera.","Profil gescannt: {d}. Das Spiel zeigte nur Nullen."],
again:["Profile scanned: {d}. The numbers need another scan.","资料扫描于 {d}。数据需要重新扫描。","프로필 스캔: {d}. 수치를 다시 스캔해야 합니다.","Skan profilu: {d}. Liczby wymagają ponownego skanu.","Profil gescannt: {d}. Die Zahlen brauchen einen neuen Scan."],
race:["Race","种族","종족","Rasa","Rasse"],
wins:["Wins","胜","승","Wygrane","Siege"],
losses:["Losses","负","패","Przegrane","Niederl."],
winp:["Win %","胜率","승률","% wygr.","Siege %"],
total:["Total","总计","합계","Razem","Gesamt"],
tourn:["Tournament","锦标赛","토너먼트","Turnieje","Turnier"],
back:["Back","返回","뒤로","Wstecz","Zurück"],
all:["All","全部","전체","Wszystkie","Alle"],
level:["Level","等级","레벨","Poziom","Level"],
withx:["with {x}","队友 {x}","{x} 님과 함께","z: {x}","mit {x}"],
low:["Lowest MMR","最低 MMR","최저 MMR","Najniższy MMR","Niedrigste MMR"],
avg:["Average MMR","平均 MMR","평균 MMR","Średni MMR","Durchschn. MMR"],
high:["Highest MMR","最高 MMR","최고 MMR","Najwyższy MMR","Höchste MMR"],
since:["since {d}","自 {d}","{d}부터","od {d}","seit {d}"],
gpd:["Games per day","每日场数","하루 게임 수","Gry dziennie","Spiele pro Tag"],
gin:["{g} in {n}","{n} {g}","{n} 동안 {g}","{g} w {n}","{g} in {n}"],
dwg:["Days with a game","有对局的天数","게임한 날","Dni z grą","Tage mit Spiel"],
ofd:["{a} of {n}","{n}中的 {a} 天","{n} 중 {a}일","{a} z {n}","{a} von {n}"],
row:["Playing in a row","连续游戏","연속 플레이","Gra z rzędu","Am Stück gespielt"],
longest:["longest since {d}: {x}","自 {d} 最长: {x}","{d}부터 최장: {x}","najdłużej od {d}: {x}","längste Serie seit {d}: {x}"],
most:["Most games in a day","单日最多场数","하루 최다 게임","Najwięcej gier w dniu","Meiste Spiele an einem Tag"],
estb:["Darker bar = estimate: these games cannot be tied to one exact day, so “Most games in a day” leaves them out.","较暗的柱 = 估算：这些对局无法确定是哪一天，因此不计入“单日最多场数”。","어두운 막대 = 추정치: 정확히 어느 날의 게임인지 알 수 없어 ‘하루 최다 게임’에는 넣지 않습니다.","Ciemniejszy słupek = szacunek: tych gier nie da się przypisać do jednego dnia, więc „Najwięcej gier w dniu” ich nie liczy.","Dunklerer Balken = Schätzung: Diese Spiele lassen sich keinem einzelnen Tag zuordnen, „Meiste Spiele an einem Tag“ zählt sie nicht."],
nosince:["no games since {d}","自 {d} 无对局","{d}부터 게임 없음","brak gier od {d}","keine Spiele seit {d}"],
favm:["Favourite mode","最常玩模式","가장 많이 한 모드","Ulubiony tryb","Lieblingsmodus"],
favr:["Favourite race","最常用种族","가장 많이 쓴 종족","Ulubiona rasa","Lieblingsrasse"],
pog:["{p}% of games","{p}% 的对局","게임의 {p}%","{p}% gier","{p}% der Spiele"],
pogat:["{p}% of games outside AT","{p}% 的非 AT 对局","AT 제외 게임의 {p}%","{p}% gier poza AT","{p}% der Spiele ohne AT"],
wr:["Win rate","胜率","승률","% wygranych","Siegquote"],
mact:["Most active in {m}, last 7 days","{m} 最近 7 天活跃榜","{m} 최근 7일 활동 순위","Najaktywniejsi w {m}, 7 dni","Aktivste in {m}, letzte 7 Tage"],
mactall:["Most active in all modes, last 7 days","全模式最近 7 天活跃榜","모든 모드 최근 7일 활동 순위","Najaktywniejsi we wszystkich trybach, 7 dni","Aktivste in allen Modi, letzte 7 Tage"],
ofp:["of {n} entries","共 {n} 条","{n}개 중","z {n} wpisów","von {n} Einträgen"],
modes:["Modes","模式","모드","Tryby","Modi"],
wdays:["Weekdays","星期","요일","Dni tygodnia","Wochentage"],
games:["Games","对局","게임","Gry","Spiele"],
heat:["Heatmap","热力图","히트맵","Kalendarz","Kalender"],
few:["Not enough games yet.","对局数还不够。","아직 게임이 부족합니다.","Za mało gier.","Noch zu wenige Spiele."],
av:["avg","均","평균","śr.","Ø"],
noscan:["no scan","无扫描","스캔 없음","brak skanu","kein Scan"],
zno:["No games since {d}","自 {d} 起无对局","{d}부터 게임 없음","Brak gier od {d}","Keine Spiele seit {d}"],
zlast:["Last game: {d}","最后一局：{d}","마지막 게임: {d}","Ostatnia gra: {d}","Letztes Spiel: {d}"],
zout:["Not in the ranking now","目前不在天梯中","현재 래더에 없음","Teraz nie ma w rankingu","Derzeit nicht in der Rangliste"],
zstart:["None in the rankings shown here since we started scanning.","自我们开始扫描以来，此处显示的天梯均无新对局。","스캔을 시작한 이후 여기 표시된 래더에서 게임이 없습니다.","W pokazanych tu rankingach ani jednej, odkąd skanujemy.","In den hier gezeigten Ranglisten keines, seit wir scannen."],
zafter:["None since then in the rankings shown here.","此后，此处显示的天梯均无新对局。","그 이후 여기 표시된 래더에서 게임이 없습니다.","Od tego dnia w pokazanych tu rankingach ani jednej.","Seitdem keines in den hier gezeigten Ranglisten."],
zfirst:["That is when this player first appeared in our scans.","这是该玩家首次出现在我们扫描中的日期。","이 플레이어가 스캔에 처음 나타난 날입니다.","Wtedy ten gracz pierwszy raz pojawił się w naszych skanach.","An diesem Tag erschien der Spieler erstmals in unseren Scans."],
zback:["Activity needs a place in the ranking.","有排名后才会显示活跃度。","래더에 있어야 활동이 표시됩니다.","Aktywność wymaga miejsca w rankingu.","Für die Aktivität ist ein Platz in der Rangliste nötig."],
nogames:["no games","无对局","게임 없음","brak gier","keine Spiele"],
icons:["Icons","图标","아이콘","Ikony","Symbole"],
show:["Show icons","显示图标","아이콘 보기","Pokaż ikony","Symbole anzeigen"],
close:["Close","关闭","닫기","Zamknij","Schließen"],
now:["Wearing now","当前使用","현재 사용 중","Teraz nosi","Trägt gerade"],
rwins:["{r} wins","{r} 胜场","{r} 승리","Wygrane: {r}","Siege: {r}"],
nwins:["{n} wins","{n} 胜","{n}승","wygranych: {n}","{n} Siege"],
tourns:["Tournaments","锦标赛","토너먼트","Turnieje","Turniere"],
special:["Special","特殊","특별","Specjalne","Besondere"],
seen:["seen","见过","확인됨","widziana","gesehen"],
unseen:["not seen yet","尚未见过","아직 미확인","jeszcze nie","noch nicht gesehen"],
team:["Team","队伍","팀","Drużyna","Team"],
missing:["This player has no page yet.","该玩家还没有页面。","이 플레이어의 페이지가 아직 없습니다.","Ten gracz nie ma jeszcze strony.","Für diesen Spieler gibt es noch keine Seite."],
upd:["Data: Warcraft III in-game ladder · updated ","数据：Warcraft III 游戏内天梯 · 更新于 ","데이터: Warcraft III 게임 내 래더 · 업데이트 ","Dane: ranking gry Warcraft III · aktualizacja ","Daten: Rangliste im Spiel Warcraft III · aktualisiert "],
hall:["Hall of Fame","名人堂","명예의 전당","Hall of Fame","Ruhmeshalle"],
find:["Find yourself","查找自己","나를 찾기","Znajdź siebie","Finde dich"],
pname:["Player name","玩家名称","플레이어 이름","Nazwa gracza","Spielername"],
nofind:["No scanned profile with this name yet.","还没有该名称的已扫描资料。","이 이름의 스캔된 프로필이 아직 없습니다.","Nie ma jeszcze zeskanowanego profilu o tej nazwie.","Noch kein gescanntes Profil mit diesem Namen."],
sofar:["lifetime records so far (one per account and gateway)","份生涯记录（每个账号和网关一份）","개 통산 기록 (계정과 게이트웨이마다 하나)","tyle historii gier mamy już zapisanych (po jednej na konto i bramę)","Gesamtstatistiken bisher (eine pro Konto und Gateway)"],
circles:["Elite Gamer Circles","精英玩家圈","엘리트 게이머 서클","Elitarne kręgi graczy","Elitäre Gamer-Zirkel"],
byrace:["All games by race","各种族对局占比","종족별 전체 게임","Wszystkie gry według ras","Alle Spiele nach Rasse"],
allr:["All races","所有种族","모든 종족","Wszystkie rasy","Alle Rassen"],
players:["{n} entries","{n} 条","{n}개","wpisów: {n}","{n} Einträge"],
openp:["Open profile","打开资料","프로필 열기","Otwórz profil","Profil öffnen"],
scan2:["scanned {d}","扫描于 {d}","{d} 스캔","skan {d}","gescannt {d}"],
pwins:["{p} wins","胜率 {p}","승률 {p}","{p} wygranych","{p} Siege"],
cat:["Category","类别","카테고리","Kategoria","Kategorie"],
g1:["Lifetime","生涯","통산","Cała historia","Gesamt"],
g2:["Special","特殊","특별","Specjalne","Besondere"],
g3:["Tournaments","锦标赛","토너먼트","Turnieje","Turniere"],
a1:["Most games","对局最多","최다 게임","Najwięcej gier","Meiste Spiele"],b1:["every game on the account","账号的全部对局","계정의 모든 게임","wszystkie gry na koncie","alle Spiele des Kontos"],b1r:["games with this race","使用该种族的对局","이 종족으로 한 게임","gry tą rasą","Spiele mit dieser Rasse"],
a2:["Most wins","胜场最多","최다 승리","Najwięcej wygranych","Meiste Siege"],b2:["every win on the account","账号的全部胜场","계정의 모든 승리","wszystkie wygrane na koncie","alle Siege des Kontos"],b2r:["wins with this race","使用该种族的胜场","이 종족으로 거둔 승리","wygrane tą rasą","Siege mit dieser Rasse"],
a3:["Best win rate","最高胜率","최고 승률","Najlepszy % wygranych","Beste Siegquote"],b3:["at least 1,000 games","至少 1,000 场","최소 1,000게임","co najmniej 1000 gier","mindestens 1.000 Spiele"],
a4:["Wins above losses","净胜场","승패 차이","Przewaga wygranych","Siege über Niederlagen"],b4:["wins minus losses","胜场减负场","승리 빼기 패배","wygrane minus przegrane","Siege minus Niederlagen"],
a5:["Never gives up","永不放弃","포기를 모르는","Nigdy się nie poddaje","Gibt niemals auf"],b5:["most losses","负场最多","최다 패배","najwięcej przegranych","meiste Niederlagen"],
a6:["One race only","只玩一族","한 종족만","Tylko jedna rasa","Nur eine Rasse"],b6:["all games with a single race","全部对局使用同一种族","모든 게임을 한 종족으로","wszystkie gry jedną rasą","alle Spiele mit einer Rasse"],
a7:["Master of five","五族大师","다섯 종족의 달인","Mistrz pięciu ras","Meister aller fünf"],b7:["games with the least played race","最少使用种族的对局数","가장 적게 쓴 종족의 게임 수","gry najrzadziej graną rasą","Spiele mit der seltensten Rasse"],
a8:["Perfect balance","完美平衡","완벽한 균형","Idealna równowaga","Perfekte Balance"],b8:["closest to 50%, at least 10,000 games","最接近 50%，至少 10,000 场","50%에 가장 근접, 최소 10,000게임","najbliżej 50%, co najmniej 10 000 gier","am nächsten an 50 %, mindestens 10.000 Spiele"],
a9:["Tournament wins","锦标赛胜场","토너먼트 승리","Wygrane turniejowe","Turniersiege"],b9:["games won in tournaments","锦标赛中赢得的对局","토너먼트에서 이긴 게임","gry wygrane w turniejach","gewonnene Turnierspiele"],
a10:["Tournament win rate","锦标赛胜率","토너먼트 승률","% wygranych w turniejach","Siegquote in Turnieren"],b10:["at least 50 tournament games","至少 50 场锦标赛对局","최소 50 토너먼트 게임","co najmniej 50 gier turniejowych","mindestens 50 Turnierspiele"]};
function t(k,v){var s=S[k][["en","zh","ko","pl","de"].indexOf(L)];return v?s.replace(/\{(\w+)\}/g,function(_,x){return v[x]}):s}
function num(n){var s=String(n);return L==="pl"&&s.length<5?s:s.replace(/(\d)(?=(\d{3})+$)/g,"$1"+({pl:"\u00a0",de:"."}[L]||","))}
function dec(x,k){var s=x.toFixed(k);return L==="pl"||L==="de"?s.replace(".",","):s}
function gm(n){var x=num(n),a=n%10,b=n%100;return L==="zh"?x+" 场":L==="ko"?x+"게임":L==="de"?x+(n===1?" Spiel":" Spiele"):L==="pl"?x+(n===1?" gra":a>1&&a<5&&(b<12||b>14)?" gry":" gier"):x+(n===1?" game":" games")}
function dn(n,nom){return L==="zh"?n+" 天":L==="ko"?n+"일":L==="de"?n+(n===1?" Tag":nom?" Tage":" Tagen"):L==="pl"?n+(n===1?" dzień":" dni"):n+(n===1?" day":" days")}
function wl(w,l){var a={en:["W","L"],zh:["胜","负"],ko:["승","패"],pl:["W","P"],de:["S","N"]}[L];return num(w)+" "+a[0]+" – "+num(l)+" "+a[1]}
function esc(x){return String(x==null?"":x).replace(/[&<>"]/g,function(k){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[k]})}
function dt(s){var p=s.split("-");return new Date(Date.UTC(+p[0],p[1]-1,+p[2].slice(0,2)))}
function dl(d,o){return d.toLocaleDateString(LOC[L],Object.assign({day:"numeric",month:"short",timeZone:"UTC"},o||{}))}
function wk(d){return d.toLocaleDateString(LOC[L],{weekday:"short",timeZone:"UTC"})}
var RN=["Human","Orc","Undead","Night Elf","Random"];
function race(i){return RN[i]===undefined?"?":(C.races[L]||{})[RN[i]]||RN[i]}
function lname(o){return o[L]||o.name||o.en}
function chrome(){
 document.querySelectorAll("[data-en]").forEach(function(e){var en=e.getAttribute("data-en");e.innerHTML=L==="pl"?e.getAttribute("data-pl"):L==="en"?en:((TR[en]||{})[L]||en)});
 document.documentElement.lang=L==="zh"?"zh-Hans":L;
 document.querySelectorAll(".lang button[data-l]").forEach(function(b){var on=b.dataset.l===L;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
 var f=document.getElementById("foot");if(f)f.textContent=t("upd")+new Date(C.ts*1000).toLocaleString(LOC[L],{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});
 var a=document.querySelector("nav a.on"),n=a&&a.parentNode;if(n&&n.scrollWidth>n.clientWidth)n.scrollLeft=Math.max(0,a.offsetLeft-n.offsetLeft-(n.clientWidth-a.offsetWidth)/2)}
document.querySelectorAll(".lang button[data-l]").forEach(function(b){b.onclick=function(){L=b.dataset.l;try{localStorage.setItem("lang",L)}catch(e){}chrome();if(draw)draw()}});
window.PB={t:t,num:num,dec:dec,gm:gm,dn:dn,wl:wl,esc:esc,dt:dt,dl:dl,wk:wk,race:race,lname:lname,RN:RN,RC:["#5b9bf0","#e8553a","#a873e8","#35c3d6","#ec9a3c"],C:C,QS:QS,S:S,lang:function(){return L},
 start:function(f){draw=f;chrome();f()}};
})();
