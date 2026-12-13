/* Verified editorial snapshot: 2026-12-14 KST. Sources listed in MARKET_SOURCES. */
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
 {name:'KPOP-ANALYZER / House · UK Garage', url:'https://www.kpop-analyzer.com/features/kpop-house-ukg-trend/'},
 {name:'Soompi / Super Junior-D&E THE 15/15 (2026.12.09)', url:'https://www.soompi.com/article/1895346wpp/super-junior-de-announces-comeback-schedule-for-studio-album-the-15-15-part-1'},
 {name:'Soompi / Stray Kids SKZ-REPLAY 2026 Pt.2 (2026.12.10)', url:'https://www.soompi.com/article/1896190wpp/stray-kids-unveils-tracklist-for-digital-album-skz-replay-2026-pt-2'},
 {name:'Soompi / NouerA TOAST (2026.12.12)', url:'https://www.soompi.com/article/1896483wpp/nouera-announces-comeback-date-with-toast-teaser'},
 {name:'전자신문 / DK 채로 (2026.12.13)', url:'https://www.etnews.com/20261213000076'},
 {name:'이투데이 / IU 정규 6집 Unknown Person (2026.12.14)', url:'https://www.etoday.co.kr/news/view/2660255'},
 {name:'한국경제 / 머무르 AI 활용곡 인기가요 1위 (2026.11.30)', url:'https://www.hankyung.com/article/202611308683i'},
 {name:'헤럴드경제 / 멜론·지니·플로 빌보드 연동 (2026.12.11)', url:'https://biz.heraldcorp.com/article/10966523'},
 {name:'데일리안 / 겨울 시즌송 카탈로그 (2026.12.10)', url:'https://www.dailian.co.kr/news/view/1725026/'},
 {name:'일간스포츠 / 베스티 역주행 (2026.12.10)', url:'https://isplus.com/article/view/isp202612090054'},
 {name:'아시아경제 / AI 학습료 협상 (2026.12.14)', url:'https://view.asiae.co.kr/article/2026121400242385864'}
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
 ['2026-12-09','AILEE BAND','Run Again','Digital single','2026-12-09','https://sports.khan.co.kr/en/article/202612091729007/'],
 ['2026-12-09','NAM GYU-RI','첫눈이 뭐길래','Digital single','2026-12-09','https://global.topstarnews.net/en/articleView.html?idxno=16277031'],
 ['2026-12-10','LIGHTSUM','Merry Kiss (KR ver.)','Digital single','2026-12-10','https://k-remix.com/en/kpop/comebacks/'],
 ['2026-12-10','ICHILLIN\'','Mirror (Dear. Willing)','Digital single (1st LP pre-release)','2026-12-10','https://www.spotvnews.co.kr/news/articleView.html?idxno=1024658'],
 ['2026-12-11','tripleS Aura','Dream Drip','Digital single (ballad unit)','2026-12-11','https://rki.kbs.co.kr/service/contents_view.htm?board_seq=473236&lang=e&menu_cate=enternews'],
 ['2026-12-11','JUNG SEUNG-HWAN','Whew (훨훨)','Digital single','2026-12-11','https://www.starnewskorea.com/en/music/2026/12/08/2026120807142017180'],
 ['2026-12-13','DK (December)','채로','Digital single (J-rock ballad)','2026-12-13','https://www.etnews.com/20261213000076'],
 ['2026-12-13','YOOK SUNGJAE','발걸음 (Footsteps)','Digital single','2026-12-13','https://k-poptoday.com/en/item/yook-sung-jae-balgeoleum'],
 ['2026-12-13','RIIVET','GLITCH','Debut digital single','2026-12-13','https://blog.konggmusic.com/kgmusic-release-273913/'],
 ['2026-12-14','KIM JI WOONG','NOISE IN BLUE','Solo debut EP','2026-12-14','https://rki.kbs.co.kr/service/contents_view.htm?board_seq=473236&lang=e&menu_cate=enternews'],
 ['2026-12-14','N.Flying','스노우볼 (Snowball)','Winter single album','2026-12-14','https://k-poptoday.com/en/item/n-flying-snowball-winter-single'],
 ['2026-12-14','JEONGHAN X RYOSUKE YAMADA','Afterglow','Digital single (duet)','2026-12-14','https://k-poptoday.com/en/item/jeonghan-yamada-ryosuke-afterglow'],
 ['2026-12-14','PARK JI HYUN','이 밤의 부르스','Digital single (trot)','2026-12-14','https://www.mydaily.co.kr/page/view/2026121408060438395'],
 ['2026-12-14','KO1KEYZ','White Love','Winter single (JP/KR ver.)','2026-12-14','https://www.etnews.com/20261214000005'],
 ['2026-12-15','KIM GUN MO','솔파미레도시라솔','Digital single','2026-12-15','https://k-poptoday.com/en/item/kim-gun-mo-solpamiredo-sirasol'],
 ['2026-12-15','SOLJI (EXID)','아이야','Digital single','2026-12-15','https://m.news.nate.com/view/20261208n18192'],
 ['2026-12-15','HEART OF WOMAN','하얀 겨울','Remake digital single','2026-12-15','https://www.cbci.co.kr/news/articleView.html?idxno=634347'],
 ['2026-12-15','LEE CHANGSUB (BTOB)','내가 죽으려고 생각한 것은','Remake digital single','2026-12-15','https://sports.khan.co.kr/article/202612071023013'],
 ['2026-12-16','SUPER JUNIOR-D&E','FACE CHECK','Pre-release digital single','2026-12-16','https://www.soompi.com/article/1895346wpp/super-junior-de-announces-comeback-schedule-for-studio-album-the-15-15-part-1'],
 ['2026-12-17','Stray Kids','SKZ-REPLAY 2026 Pt.2','Digital album (21 tracks)','2026-12-17','https://www.soompi.com/article/1896190wpp/stray-kids-unveils-tracklist-for-digital-album-skz-replay-2026-pt-2'],
 ['2026-12-17','TIM','As Much as I Loved (Re:Tim)','Digital single (remake)','2026-12-17','https://sports.khan.co.kr/en/article/202612111842007/'],
 ['2026-12-18','H//PE Princess','ARCH//PE 365','Special mini album (1st anniv.)','2026-12-18','https://wmg.jp/hiipe-princess/news/108251'],
 ['2026-12-21','UDTT','UDTT\'s Winter Story','Winter release (title TBA)','2026-12-21','https://sports.khan.co.kr/en/article/202611260951007/'],
 ['2026-12-22','ITZY','ALL IN','Japanese best album (digital)','2026-12-22','https://k-poptoday.com/en/item/itzy-japan-premium-best-all-in'],
 ['2026-12-22','Moon Byul','BDAY RECORD : 1222','Single album','2026-12-22','https://k-poptoday.com/en/item/moonbyul-bday-record-1222'],
 ['2027-01-04','IU','Unknown Person','Studio album (6th LP)','2027-01-04','https://www.etoday.co.kr/news/view/2660255'],
 ['2027-01-04','SUPER JUNIOR-D&E','THE 15/15 Part 1','Studio album (2nd LP)','2027-01-04','https://www.soompi.com/article/1895346wpp/super-junior-de-announces-comeback-schedule-for-studio-album-the-15-15-part-1'],
 ['2027-01-06','NouerA','TOAST','Mini album','2027-01-06','https://www.soompi.com/article/1896483wpp/nouera-announces-comeback-date-with-toast-teaser'],
 ['2027-01-11','oftheblue','out of the blue','Debut mini album','2027-01-11','https://www.allkpop.com/article/2026/11/jyp-entertainments-new-boy-group-oftheblue-to-make-official-debut-on-january-11'],
 ['2027-01-13','AEN','TELEPATHY','Single album','2027-01-13','https://www.kmib.co.kr/article/20261126500952'],
 ['2027-01-14','HWIYOUNG (SF9)','TBA','Mini album','2027-01-14','https://www.topstarnews.net/news/articleView.html?idxno=16288241'],
 ['2027-01-18','ZEROBASEONE','New album (title TBA)','Studio album','2027-01-18','https://www.koreajoongangdaily.com/entertainment/new-zerobaseone-album-to-release-in-january/12985455'],
 ['2027-01-19','Baby DONT Cry','DAYBREAK / Replay -Japanese ver.-','Japanese single','2027-01-19','https://kpopdex.com/schedules'],
 ['2027-01-20','xikers','JOY!','Japanese single','2027-01-20','https://k-remix.com/en/kpop/comebacks/'],
 ['2027-01-27','ALPHA DRIVE ONE','青春同盟 / アカツキ','Japanese single','2027-01-27','https://k-remix.com/en/kpop/comebacks/'],
 ['2027-01-27','tripleS','<LOVE&POP> pt.3','Japanese full album','2027-01-27','https://www.sonymusic.co.jp/artist/tripleS/info/588155'],
 ['2027-02-03','NCT JNJM','Toxic Heart','Japanese single','2027-02-03','https://www.nct-jp.net/news/detail.php?id=1137553']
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
 {tag:'Hyperpop / Digicore', title:'살짝 깨진 전자 질감', detail:'JUSTB "SNOW ANGEL"처럼 하이퍼팝·디지코어를 직접 쓰는 팀이 늘었고, Yves "Cute & Anxiety"(11.20)는 하이퍼팝→하우스팝→트립합으로 건너가는 5곡 EP. 대형 그룹은 이를 팝적으로 순화해 "약간 깨진 전자감"으로 흡수(2026 보도)', bpm:'128–160 BPM (제안)', usage:'피치 시프트 보컬 · 글리치 노이즈 · 과압축 드럼 · 급전환 섹션'},
 {tag:'Vocal-forward R&B', title:'벌거벗은 보컬, 미니멀 프로덕션', detail:'Mark Lee "WINDMILL"(2026.12.04, 12곡)은 대부분 곡을 보컬 전면의 간결한 프로덕션으로 구성. TAEYEON 4집 "Unspecial"(11.30, 12곡)도 R&B·베드룸 팝·팝 소울·하우스 팝을 한 앨범에 담았고, CODE KUNST 6집 "Prankstar"(12.03, R&B/소울)는 게스트 보컬을 얹는 방식', bpm:'76–108 BPM (제안)', usage:'Rhodes · 단선적 드럼 · 보컬 더블링 · 넓은 스테레오'},
 {tag:'Seasonal / Live Band', title:'겨울 시즌 싱글과 밴드 사운드', detail:'12월에 ONF "White"(빅밴드 리메이크), AKMU "손님", CHUU "Christmas Tree", LISA "Christmas Came Early" 등 시즌 싱글이 집중. HYUKOH "33"(11.25, 14곡·73분)과 N.Flying 겨울 싱글처럼 밴드 축도 강하다. 12.13 육성재 "발걸음", 12.14 코이키즈 "White Love"(JP·KR 버전), 12.15 하트오브우먼 "하얀 겨울"·이창섭 "내가 죽으려고 생각한 것은" 리메이크까지 시즌·리메이크 싱글이 이어지고, tripleS Aura 발라드 유닛도 함께 움직임. 멜론 데이터랩(12.8) 기준 최근 3년 겨울 스트리밍 TOP100 중 85곡이 3년 연속 순위권이고, 2025년 12월 톱400에 든 그해 겨울 신곡은 2곡뿐이었다', bpm:'70–124 BPM (제안)', usage:'빅밴드 브라스 · 벨/슬레이벨 · 어쿠스틱 드럼 · 코러스 앤섬'},
 {tag:'Soultronic / Neo R&B', title:'따뜻한 소울과 전자음악의 결합', detail:'TUIDE가 데뷔 앨범에서 공식 설명한 Soultronic 콘셉트. 따뜻한 중저역 보컬, 댐핑감 있는 소울 코드와 전자 리듬 혼합', bpm:'92–118 BPM (제안)', usage:'Rhodes · layered vocal harmony · soft syncopation'},
 {tag:'AI-generated / Suno', title:'AI 생성곡, 차트와 제도 양쪽에 진입', detail:'머무르 "꿈꾸던 어른이 되었나요?"(6.23 발매, 글로리웨이브가 수노로 멜로디·편곡·보컬 생성)가 11.13 멜론 TOP100 1위, 11.29 SBS 인기가요 1위로 AI 활용곡 최초의 지상파 음악방송 1위를 기록. 12.4 유튜브는 완전 AI 생성 음원을 음악 구독 수익 배분에서 제외하고 AI 라벨·가창 음성 탐지를 확대 중이며, 국내 유통사들은 12.14 발매분부터 AI 사용 여부(전체 AI / 일부 공정 / 가수 AI) 기재를 요청. 음저협은 수노와 학습료를 협상 중이고 미합의 시 소송도 검토.', bpm:'— (장르 무관)', usage:'생성 도구는 스케치·보컬 후보 탐색에 쓰고 멜로디·편곡·믹스는 직접 수정 · 크레딧과 프로젝트 파일로 창작 기여 기록 남기기'},
 {tag:'Catalog Revival', title:'13년 전 곡이 1·2위를 다툰다', detail:'베스티 "연애의 조건"(2013)이 숏폼 바이럴로 역주행해 멜론 TOP100 2위, 써클 글로벌 K팝 1위, 빌보드 글로벌 200 3주 연속(최고 145위), 유튜브 뮤직 누적 1억 스트리밍. 써클 기준 상위 400곡 중 발매 18개월 지난 곡 비중은 2025.7 41.9% → 2026.10 58.6%. 다만 이 곡의 저작권은 소니뮤직퍼블리싱(홍콩) 한국지사에 양도돼 역주행 수익이 원작자에게 돌아가지 않는 사례.', bpm:'— (2013년 프로덕션)', usage:'리메이크·샘플링·인터폴레이션 검토 · 원곡 저작권 귀속 먼저 확인 · 후렴 하나로 끝까지 가는 직관적 한글 가사'},
 {tag:'Long-form Structure', title:'숏폼 시대의 3분 28초 정통 구성', detail:'A2O LITE "NEON"(2026.10.13, 이수만 프로듀스·유영진과 Dem Jointz 작사·작곡·편곡)은 2분대 곡이 늘어난 흐름과 반대로 3분 28초 안에 후렴 반복 → 악기 빠진 아카펠라 구간 → 댄스 브레이크 → 고음 확장을 배치. 10.14 멜론 TOP100 1위(발매 29시간, 데뷔곡 최단), 멜론 일간 29일 연속 1위, 12.7 아리랑TV 1위로 음악방송 12관왕.', bpm:'— (원곡 BPM 미확인)', usage:'후렴 반복만으로 끝내지 않기 · 아카펠라/브레이크다운으로 저역 비우기 · 후반 고음 확장'},
 {tag:'Chart Plumbing', title:'국내 스트리밍이 빌보드로 직결', detail:'지니뮤직이 루미네이트와 제휴(2026.12.11)하면서 멜론·플로·지니 3사 데이터가 모두 빌보드 글로벌 200·글로벌 200(미국 제외) 집계에 반영. 빌보드는 2027.1.16 자부터 유료 구독과 광고 기반 스트리밍 환산 비율을 1:2.5에서 1:1.5로 조정하고, 유튜브도 2027년부터 미국 차트에 데이터를 다시 공급.', bpm:'—', usage:'발매 타이밍과 플랫폼별 스트리밍 반응을 국내 차트·글로벌 차트로 나눠 보기'}
];
function marketClean(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function marketInit(){
  if(typeof DB==='undefined') return;
  const TODAY='2026-12-14';
  const byName=n=>DB.groups.find(g=>(g.name||'').toLowerCase().replace(/[^a-z\d]/g,'')===n.toLowerCase().replace(/[^a-z\d]/g,''));
  MARKET_DEBUTS.forEach(d=>{
    const original=byName(d.name);
    if(original){original.debut=original.debut||d.date; if(/pre-debut|unknown|low data|unclear/i.test(original.status||'')) original.status='Active / 2026 debut'; if(!original.agency || /tba|unknown|unclear/i.test(original.agency)) original.agency=d.agency; return;}
    // Conservative minimum dataset for newly confirmed acts: unknown song metadata is never invented.
    DB.groups.push({alias:d.name,name:d.name,gender:d.gender,type:d.gender==='girl'?'Girl group':'Boy group',agency:d.agency,generation:'5th',debut:d.date,status:'New / 2026 debut',archetype:'2026 rookie / 사운드 확인 필요',mood:'검증 필요',genres:'발매 음원 기반 확인 필요',concept:'2026 신규 데뷔 팀',signature:'2026 데뷔가 확인된 아티스트. 개별 곡 사운드 프로파일은 검증 후 업데이트.',note:'출처: kpopping 2026 debuts',song1:'',song2:'',song3:''});
  });
  MARKET_RELEASES.filter(x=>x.date<=TODAY).forEach(r=>{const g=byName(r.artist);if(g){g.latestRelease={date:r.date,title:r.title,source:r.url}; if(/pre-debut|unknown|low data|unclear/i.test(g.status||''))g.status='Active';}});
  let tuide=byName('TUIDE');if(tuide){tuide.agency='ABD (HYBE)';tuide.archetype='Soultronic / Soul + Electronic';tuide.mood='Bright / Relaxed / Soulful';tuide.genres='soultronic / neo soul / dance pop';tuide.song1='SUN KISS';tuide.note='2026.08.24 데뷔 / TUNE & PLAY · Yonhap 보도 근거';}
  let stats=document.getElementById('h-total'); if(stats)stats.title='2026-12-14 기준 보유 DB, 공식 아티스트 전체 명단이 아님';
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
