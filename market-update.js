/* Verified editorial snapshot: 2026-12-09 KST. Sources listed in MARKET_SOURCES. */
'use strict';
const MARKET_SOURCES = [
 {name:'K-pop Today / 공식·보도 구분 캘린더', url:'https://k-poptoday.com/en/'},
 {name:'Kpopgo / 발매 일정', url:'https://kpopgo.com/comebacks'},
 {name:'K-Remix / 공식 확인 발매 일정', url:'https://k-remix.com/en/kpop/comebacks/'},
 {name:'KBS WORLD / 12월 컴백 정리 (2026.12.04)', url:'https://rki.kbs.co.kr/service/contents_view.htm?board_seq=473236&lang=e&menu_cate=enternews'},
 {name:'kpopping / 2026 데뷔 그룹 목록', url:'https://kpopping.com/categories/debut/2026'},
 {name:'Hallyu Wiki / 2026 하반기 신인 데뷔 검증', url:'https://hallyu.wiki/en/guides/kpop-rookie-debuts-2026-h2/'},
 {name:'kpop-fandom / 신인 도착 목록 (2026.12.02)', url:'https://kpop-fandom.com/stories/new-arrivals/'},
 {name:'YG / BIGBANG GiiiRIP 공식', url:'https://www.ygfamily.com/en/news/report/7605'},
 {name:'Soompi / EXO-KASE 유닛 데뷔', url:'https://www.soompi.com/article/1885364wpp/exos-kai-and-sehun-gear-up-for-unit-debut-as-exo-kase-with-waking-up-the-city-teaser'},
 {name:'Yonhap / Mark WINDMILL', url:'https://en.yna.co.kr/view/AEN20261123001200315'},
 {name:'Yonhap / LISA Christmas Came Early', url:'https://en.yna.co.kr/view/AEN20261204005000315'},
 {name:'Melon / CODE KUNST Prankstar', url:'https://www.melon.com/album/detail.htm?albumId=15233079'},
 {name:'allkpop / oftheblue 2027.01.11 데뷔', url:'https://www.allkpop.com/article/2026/11/jyp-entertainments-new-boy-group-oftheblue-to-make-official-debut-on-january-11'},
 {name:'JoongAng / ZEROBASEONE 2027.01.18', url:'https://www.koreajoongangdaily.com/entertainment/new-zerobaseone-album-to-release-in-january/12985455'},
 {name:'Chartmetric / K-pop 하드 댄스 (2026.10)', url:'https://hmc.chartmetric.com/katseye-blackpink-kpop-hard-techno-dance/'},
 {name:'KPOP-ANALYZER / Jersey Club 킥', url:'https://www.kpop-analyzer.com/features/kpop-jersey-club-bounce/'},
 {name:'KPOP-ANALYZER / House · UK Garage', url:'https://www.kpop-analyzer.com/features/kpop-house-ukg-trend/'}
];
const MARKET_RELEASES = [
 ['2026-01-16','ENHYPEN','THE SIN : VANISH','Mini album','2026-01-16','https://www.tenasia.com/music/2026011650354'],
 ['2026-02-06','ATEEZ','GOLDEN HOUR : Part.4','Mini album','2026-02-06','https://koreajoongangdaily.joins.com/news/2026-02-05/entertainment/kpop/Boy-band-Ateez-to-extend-golden-streak-with-13th-EP-Golden-Hour-Part-4/2517326'],
 ['2026-02-27','BLACKPINK','DEADLINE','Mini album','2026-02-27','https://ygfamily.com/ko/artists/blackpink/discography/1652'],
 ['2026-04-27','NEXZ','Mmchk','Release','2026-04-27','https://kpoplogs.com/comebacks/2026'],
 ['2026-08-24','NCT 127','BLINGY','Studio album','2026-08-24','https://music.apple.com/us/album/blingy-the-7th-album/6798956146'],
 ['2026-08-24','TUIDE','TUNE & PLAY / SUN KISS','Debut EP','2026-08-24','https://en.yna.co.kr/view/AEN20260824010400315'],
 ['2026-09-11','LE SSERAFIM','Made My Night','Single','2026-09-11','https://kpopdex.com/schedules'],
 ['2026-09-30','CLOSE YOUR EYES','256th Note','Mini album','2026-09-30','https://www.koreatimes.co.kr/entertainment/k-pop/20260930/close-your-eyes-channels-jazz-fueled-swagger-on-256th-note'],
 ['2026-10-12','NCT WISH','I SPY','Release','2026-10-12','https://kpopdex.com/schedules'],
 ['2026-10-19','NMIXX','Strange Muse','Release','2026-10-19','https://kpopdex.com/schedules'],
 ['2026-10-20','ONEW','Illusion','Single','2026-10-20','https://kpopgo.com/comebacks'],
 ['2026-10-23','LISA','PRESS PLAY','Mini album','2026-10-23','https://kpopgo.com/comebacks'],
 ['2026-10-23','BABYMONSTER','DESERVE','Single','2026-10-23','https://kpopgo.com/comebacks'],
 ['2026-10-26','IVE','Looks Can Kill','Mini album','2026-10-26','https://kpopgo.com/comebacks'],
 ['2026-10-26','RIIZE','Insomnia','Single','2026-10-26','https://kpopgo.com/comebacks'],
 ['2026-10-26','ILLIT','BREAK EVEN','Mini album','2026-10-26','https://kpopgo.com/comebacks'],
 ['2026-10-26','WE GO-6','Lucky Charm','Debut single','2026-10-26','https://hallyu.wiki/en/guides/kpop-rookie-debuts-2026-h2/'],
 ['2026-11-02','TREASURE','SHOCK','Single','2026-11-02','https://k-poptoday.com/en/'],
 ['2026-11-02','TWS','TO US','Single','2026-11-02','https://kpopgo.com/comebacks'],
 ['2026-11-02','xikers','ROUTE ZERO : The CALLING','Mini album','2026-11-02','https://kpopgo.com/comebacks'],
 ['2026-11-03','RESCENE','PULSE','Mini album','2026-11-03','https://kpopgo.com/comebacks'],
 ['2026-11-05','ADAP','ALL DREAMS ARE POSSIBLE','Debut mini album','2026-11-05','https://hallyu.wiki/en/guides/kpop-rookie-debuts-2026-h2/'],
 ['2026-11-06','P1Harmony','BLOW UP','Mini album','2026-11-06','https://kpopgo.com/comebacks'],
 ['2026-11-06','XG','DEPENDS','Single','2026-11-06','https://kpopgo.com/comebacks'],
 ['2026-11-09','CHAERYEONG','Lovesick','Solo mini album','2026-11-09','https://k-poptoday.com/en/'],
 ['2026-11-09','NCT DREAM','DREAM AFTER DREAM','Studio album','2026-11-09','https://k-poptoday.com/en/'],
 ['2026-11-09','KEYVITUP','NA-GARI','Mini album','2026-11-09','https://kpopgo.com/comebacks'],
 ['2026-11-09','A2O SOUL','SUPERSTAR','Debut album','2026-11-09','https://hallyu.wiki/en/guides/kpop-rookie-debuts-2026-h2/'],
 ['2026-11-10','LNGSHOT','S.W.I.S.H.','Mini album','2026-11-10','https://k-poptoday.com/en/'],
 ['2026-11-11','KYUHYUN','CONTINUE','Mini album','2026-11-11','https://k-poptoday.com/en/'],
 ['2026-11-12','LUCY','Again!','Single','2026-11-12','https://kpopgo.com/comebacks'],
 ['2026-11-13','ATEEZ','GOLDEN HOUR : Part.6','Mini album','2026-11-13','https://k-poptoday.com/en/'],
 ['2026-11-13','Girlset','young and dumb','Single','2026-11-13','https://kpopgo.com/comebacks'],
 ['2026-11-16','TOMORROW X TOGETHER','PERFECT STORM','Mini album','2026-11-16','https://k-poptoday.com/en/'],
 ['2026-11-17','AMPERS&ONE','PATHFINDER','Studio album','2026-11-17','https://kpopgo.com/comebacks'],
 ['2026-11-17','WE GO-6','SIX HEARTS','1st EP','2026-11-17','https://hallyu.wiki/en/guides/kpop-rookie-debuts-2026-h2/'],
 ['2026-11-20','ENHYPEN','THE SIN : PARALLEL WORLD','Single album','2026-11-20','https://k-poptoday.com/en/'],
 ['2026-11-20','NAYEON','NA-sty','Single','2026-11-20','https://kpopgo.com/comebacks'],
 ['2026-11-20','YVES','Cute & Anxiety','Mini album (EP)','2026-11-20','https://www.nme.com/news/music/yves-interview-cute-and-anxiety-ep-akriila-3976501'],
 ['2026-11-20','BIGBANG','GiiiRIP','Digital single','2026-11-20','https://www.ygfamily.com/en/news/report/7605'],
 ['2026-11-25','Stray Kids','SUIATSU','Mini album','2026-11-25','https://kpopgo.com/comebacks'],
 ['2026-11-25','HYUKOH','33','Studio album (6년 만)','2026-11-25','https://www.koreaherald.com/article/10950354'],
 ['2026-11-27','WINKX','HALO','Debut single (virtual)','2026-11-27','https://www.yna.co.kr/view/AKR20261125148100005'],
 ['2026-11-30','TAEYEON','Unspecial','Studio album (4th LP)','2026-11-30','https://www.koreatimes.co.kr/entertainment/k-pop/20261130/taeyeon-finds-meaning-in-ordinary-with-deeply-personal-new-album-unspecial'],
 ['2026-12-01','EXO-KASE','Waking Up The City','Unit debut mini','2026-12-01','https://www.soompi.com/article/1885364wpp/exos-kai-and-sehun-gear-up-for-unit-debut-as-exo-kase-with-waking-up-the-city-teaser'],
 ['2026-12-01','AKMU','손님 (The Guest)','Digital single','2026-12-01','https://kprofiles.com/december-2026-kpop-comebacks-debuts-releases/'],
 ['2026-12-01','Apink · Whee In · HUI','2026 Winter With US : Christmas Recipe','Seasonal single','2026-12-01','https://rki.kbs.co.kr/service/contents_view.htm?board_seq=473236&lang=e&menu_cate=enternews'],
 ['2026-12-02','ONF','White','Winter special single','2026-12-02','https://rki.kbs.co.kr/service/contents_view.htm?board_seq=473236&lang=e&menu_cate=enternews'],
 ['2026-12-02','IVE','Renegade','Digital single (PUBG THE SQUAD)','2026-12-02','https://k-remix.com/en/kpop/comebacks/'],
 ['2026-12-03','CODE KUNST','Prankstar','Studio album (6th LP)','2026-12-03','https://www.melon.com/album/detail.htm?albumId=15233079'],
 ['2026-12-04','MARK (Mark Lee)','WINDMILL','Studio album','2026-12-04','https://en.yna.co.kr/view/AEN20261123001200315'],
 ['2026-12-04','LISA','Christmas Came Early','Digital single','2026-12-04','https://en.yna.co.kr/view/AEN20261204005000315'],
 ['2026-12-04','KIM JONGHYEON','행복지수 (Happiness Score)','Single','2026-12-04','https://rki.kbs.co.kr/service/contents_view.htm?board_seq=473236&lang=e&menu_cate=enternews'],
 ['2026-12-08','CHUU','Christmas Tree','Digital single','2026-12-08','https://k-poptoday.com/en/item/chuu-christmas-tree'],
 ['2026-12-08','JUNGGIGO','Wonderland','Studio album (jazz)','2026-12-08','https://www.yna.co.kr/view/AKR20261203069400005'],
 ['2026-12-09','NMIXX','N=MIXX','Studio album','2026-12-09','https://k-poptoday.com/en/'],
 ['2026-12-09','1VERSE','UNCHARTED','1st EP','2026-12-09','https://www.koreajoongangdaily.com/entertainment/boy-band-1verse-releases-dancing-in-the-rain/12984598'],
 ['2026-12-10','LIGHTSUM','Merry Kiss (KR ver.)','Digital single','2026-12-10','https://k-remix.com/en/kpop/comebacks/'],
 ['2026-12-11','tripleS Aura','Dream Drip','Digital single (ballad unit)','2026-12-11','https://rki.kbs.co.kr/service/contents_view.htm?board_seq=473236&lang=e&menu_cate=enternews'],
 ['2026-12-14','KIM JI WOONG','NOISE IN BLUE','Solo debut EP','2026-12-14','https://rki.kbs.co.kr/service/contents_view.htm?board_seq=473236&lang=e&menu_cate=enternews'],
 ['2026-12-14','N.Flying','스노우볼 (Snowball)','Winter single album','2026-12-14','https://k-poptoday.com/en/item/n-flying-snowball-winter-single'],
 ['2027-01-11','oftheblue','out of the blue','Debut mini album','2027-01-11','https://www.allkpop.com/article/2026/11/jyp-entertainments-new-boy-group-oftheblue-to-make-official-debut-on-january-11'],
 ['2027-01-18','ZEROBASEONE','New album (title TBA)','Studio album','2027-01-18','https://www.koreajoongangdaily.com/entertainment/new-zerobaseone-album-to-release-in-january/12985455'],
 ['2027-01-19','Baby DONT Cry','DAYBREAK / Replay -Japanese ver.-','Japanese single','2027-01-19','https://kpopdex.com/schedules'],
 ['2027-01-20','xikers','JOY!','Japanese single','2027-01-20','https://k-remix.com/en/kpop/comebacks/'],
 ['2027-01-27','ALPHA DRIVE ONE','青春同盟 / アカツキ','Japanese single','2027-01-27','https://k-remix.com/en/kpop/comebacks/']
].map(([date,artist,title,type,checked,url])=>({date,artist,title,type,url}));
const MARKET_DEBUTS = [
 ['2026-01-05','yesw8are','MODHAUS (idntt unit)','boy'],
 ['2026-01-08','LATENCY','ODDINARY RECORDS','girl'],
 ['2026-01-12','ALPHA DRIVE ONE','WAKEONE','boy'],
 ['2026-01-13','LNGSHOT','MORE VISION','boy'],
 ['2026-01-21','dodree','INNIT Entertainment (JYP 산하)','girl'],
 ['2026-02-03','NAVILLERA','Troy Entertainment','girl'],
 ['2026-02-23','NCT JNJM','SM Entertainment','boy'],
 ['2026-02-23','DAILY:DIRECTION','ODDWAVE','boy'],
 ['2026-03-03','TUNEXX','IST Entertainment','boy'],
 ['2026-04-08','KEYVITUP','iNKODE','boy'],
 ['2026-04-21','UNCHILD','소속사 재검증 필요','boy'],
 ['2026-05-26','AND2BLE','YH Entertainment','boy'],
 ['2026-07-06','VAYONN','iNKODE','boy'],
 ['2026-08-19','OURBIRTHDAY','INNIT Entertainment (JYP 산하)','girl'],
 ['2026-08-24','TUIDE','ABD (HYBE)','girl'],
 ['2026-10-01','AIWEO','Authentic','girl (band)'],
 ['2026-10-13','A2O LITE','A2O Entertainment','girl'],
 ['2026-10-26','WE GO-6','23rd Century Kids','boy'],
 ['2026-11-05','ADAP','FC ENM','boy'],
 ['2026-11-09','A2O SOUL','A2O Entertainment','boy'],
 ['2026-11-27','WINKX','Titan Content (버추얼)','boy'],
 ['2026-12-13','RIIVET','소속사 확인 필요','girl'],
 ['2027-01-11','oftheblue','JYP Entertainment (SQU4D)','boy']
].map(([date,name,agency,gender])=>({date,name,agency,gender,source:'https://kpopping.com/categories/debut/2026'}));
const MARKET_TRENDS = [
 {tag:'Hard Dance / Hardstyle', title:'하드 댄스가 메인스트림으로', detail:'KATSEYE 투어와 LE SSERAFIM "CELEBRATION", BLACKPINK "JUMP", ILLIT "It\'s Me", IVE "BANG BANG"이 하드스타일·테크노 계열로 이동했다는 2026년 10월 보도. BPM 상승과 타격감 있는 킥이 퍼포먼스 곡의 기본값이 되는 흐름', bpm:'150–160 BPM (제안)', usage:'하드스타일 킥 · 오프비트 스탭 · 짧은 브레이크다운 · 안티앨럼 후렴'},
 {tag:'Jersey Club / Bounce', title:'140 근처의 바운스 킥', detail:'뉴저지 클럽 문법(잘게 쪼갠 클랩·짧고 튀는 킥)이 K-pop 프로덕션과 라벨 카피에 정착. 4/4 하우스도 하드 테크노도 아닌 세 번째 킥 레인', bpm:'138–142 BPM (제안)', usage:'오프비트 바운스 킥 · 촙 클랩 · 짧은 보컬 샷 · 하프/더블 타임 전환'},
 {tag:'UK Garage / 90s House', title:'클럽 문법의 팝화', detail:'KiiiKiii "404 (New Era)"(2026.01)가 UK 개러지·UK 하우스를 전면에 세운 사례. 126 BPM 전후의 스테디 그루브에 토크싱잉과 콜앤리스폰스를 얹는 방식', bpm:'124–132 BPM', usage:'2-step 스네어 · 사이드체인 베이스 · 토크싱잉 벌스 · 짧은 룸 리버브'},
 {tag:'Hyperpop / Digicore', title:'살짝 깨진 전자 질감', detail:'JUSTB "SNOW ANGEL"처럼 하이퍼팝·디지코어를 직접 쓰는 팀이 늘었고, Yves "Cute & Anxiety"(11.20)는 하이퍼팝→하우스팝→트립합으로 건너가는 5곱 EP. 대형 그룹은 이를 팝적으로 순화해 "약간 깨진 전자감"으로 흡수(2026 보도)', bpm:'128–160 BPM (제안)', usage:'피치 시프트 보컬 · 글리치 노이즈 · 과압축 드럼 · 급전환 섹션'},
 {tag:'Vocal-forward R&B', title:'벌거벗은 보컬, 미니멀 프로덕션', detail:'Mark Lee "WINDMILL"(2026.12.04, 12곡)은 대부분 곡을 보컬 전면의 간결한 프로덕션으로 구성. TAEYEON 4집 "Unspecial"(11.30, 12곡)도 R&B·베드룸 팝·팝 소울·하우스 팝을 한 앨범에 담았고, CODE KUNST 6집 "Prankstar"(12.03, R&B/소울)는 게스트 보컬을 얹는 방식', bpm:'76–108 BPM (제안)', usage:'Rhodes · 단선적 드럼 · 보컬 더블링 · 넓은 스테레오'},
 {tag:'Seasonal / Live Band', title:'겨울 시즌 싱글과 밴드 사운드', detail:'12월에 ONF "White"(빅밴드 리메이크), AKMU "손님", CHUU "Christmas Tree", LISA "Christmas Came Early" 등 시즌 싱글이 집중. HYUKOH "33"(11.25, 14곱·73분)과 N.Flying 겨울 싱글처럼 밴드 축도 강하고, tripleS Aura 발라드 유닛도 함께 움직임', bpm:'70–124 BPM (제안)', usage:'빅밴드 브라스 · 벨/슬레이벨 · 어쿠스틱 드럼 · 코러스 앤섬'},
 {tag:'Soultronic / Neo R&B', title:'따뜻한 소울과 전자음악의 결합', detail:'TUIDE가 데뷔 앨범에서 공식 설명한 Soultronic 콘셉트. 따뜻한 중저역 보컬, 댐핑감 있는 소울 코드와 전자 리듬 혼합', bpm:'92–118 BPM (제안)', usage:'Rhodes · layered vocal harmony · soft syncopation'}
];
function marketClean(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function marketInit(){
  if(typeof DB==='undefined') return;
  const TODAY='2026-12-09';
  const byName=n=>DB.groups.find(g=>(g.name||'').toLowerCase().replace(/[^a-z\d]/g,'')===n.toLowerCase().replace(/[^a-z\d]/g,''));
  MARKET_DEBUTS.forEach(d=>{
    const original=byName(d.name);
    if(original){original.debut=original.debut||d.date; if(/pre-debut|unknown|low data|unclear/i.test(original.status||'')) original.status='Active / 2026 debut'; if(!original.agency || /tba|unknown|unclear/i.test(original.agency)) original.agency=d.agency; return;}
    // Conservative minimum dataset for newly confirmed acts: unknown song metadata is never invented.
    DB.groups.push({alias:d.name,name:d.name,gender:d.gender,type:d.gender==='girl'?'Girl group':'Boy group',agency:d.agency,generation:'5th',debut:d.date,status:'New / 2026 debut',archetype:'2026 rookie / 사운드 확인 필요',mood:'검증 필요',genres:'발매 음원 기반 확인 필요',concept:'2026 신규 데뷔 팀',signature:'2026 데뷔가 확인된 아티스트. 개별 곡 사운드 프로파일은 검증 후 업데이트.',note:'출처: kpopping 2026 debuts',song1:'',song2:'',song3:''});
  });
  MARKET_RELEASES.filter(x=>x.date<=TODAY).forEach(r=>{const g=byName(r.artist);if(g){g.latestRelease={date:r.date,title:r.title,source:r.url}; if(/pre-debut|unknown|low data|unclear/i.test(g.status||''))g.status='Active';}});
  let tuide=byName('TUIDE');if(tuide){tuide.agency='ABD (HYBE)';tuide.archetype='Soultronic / Soul + Electronic';tuide.mood='Bright / Relaxed / Soulful';tuide.genres='soultronic / neo soul / dance pop';tuide.song1='SUN KISS';tuide.note='2026.08.24 데뷔 / TUNE & PLAY · Yonhap 보도 근거';}
  let stats=document.getElementById('h-total'); if(stats)stats.title='2026-12-09 기준 보유 DB, 공식 아티스트 전체 명단이 아님';
  const el=document.getElementById('market-release-list');if(!el)return;
  const total=document.getElementById('market-release-total');if(total)total.textContent=MARKET_RELEASES.length;
  const render=()=>{
    let filter=document.getElementById('market-filter')?.value||'all';let q=(document.getElementById('market-search')?.value||'').toLowerCase();
    const rows=MARKET_RELEASES.filter(x=>(filter==='all'||(filter==='released'?x.date<=TODAY:x.date>TODAY))&&[x.artist,x.title,x.type].join(' ').toLowerCase().includes(q));
    el.innerHTML=rows.map(r=>'<div class="market-release"><div class="mr-date">'+marketClean(r.date.slice(5))+'</div><div class="mr-main"><b>'+marketClean(r.artist)+'</b><span>'+marketClean(r.title)+'</span><small>'+marketClean(r.type)+'</small></div><span class="mr-state '+(r.date<=TODAY?'out':'soon')+'">'+(r.date<TODAY?'발매':r.date===TODAY?'오늘':'예정')+'</span><a href="'+marketClean(r.url)+'" target="_blank" rel="noopener">근거 ↗</a></div>').join('') || '<p class="lh-muted">해당되는 발매 일정이 없어요.</p>';
    document.getElementById('market-release-count').textContent=rows.length+' releases';
  };
  document.getElementById('market-filter').addEventListener('change',render);document.getElementById('market-search').addEventListener('input',render);render();
  document.getElementById('market-debuts').innerHTML=MARKET_DEBUTS.map(d=>'<div class="market-rookie"><small>'+marketClean(d.date)+'</small><b>'+marketClean(d.name)+'</b><span>'+marketClean(d.agency)+'</span></div>').join('');
  document.getElementById('market-trend-cards').innerHTML=MARKET_TRENDS.map(t=>'<div class="market-trend"><span class="mk-tag">'+marketClean(t.tag)+'</span><h3>'+marketClean(t.title)+'</h3><p>'+marketClean(t.detail)+'</p><div class="mk-foot">'+marketClean(t.bpm)+'<br>'+marketClean(t.usage)+'</div></div>').join('');
  document.getElementById('market-sources').innerHTML=MARKET_SOURCES.map(s=>'<a href="'+marketClean(s.url)+'" target="_blank" rel="noopener">'+marketClean(s.name)+' ↗</a>').join('');
}
marketInit();
