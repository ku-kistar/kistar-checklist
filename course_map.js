/**
 * course_map.js — 학수번호 → 체크리스트 칸 연결표 (한 벌) + 이수 판정 엔진
 *   2026-12-02 · 작업현황 T208 — admin.html 의 COURSE_CODE_MAPS · RECOG_DATA · FREE_DATA 를 그대로 옮겼다.
 *   관리자 성적 입력(admin.html) · 학생 체크리스트 5개 · 이수현황(admin_progress.html)이 이 파일 하나를 같이 쓴다.
 *
 *   ⚠ 연결표를 고치면 → check_course_map.py · check_codes.py 를 돌리고 올릴 것 (마스터 §11-12)
 *   ⚠ judge() 는 admin.html runAutoCheck 와 한 글자도 다르지 않은 순서·상한 규칙을 따른다.
 *      admin.html 판정 규칙을 고치면 judge() 도 같이 고치고, 이수현황 시트 값과 다시 대조할 것.
 *   이 파일에는 학생 데이터가 없다 (공개 저장소).
 */
(function (G) {
'use strict';

var COURSE_CODE_MAPS = {
  // ══ 신소재공학부 ══
  mseng: {
    // 전공필수
    KISE302: {action:'ai'},   // AI반도체개론
    KMSE330: {action:'ai'},   // AI반도체개론
    // [1] 전공트랙
    KECE415: {action:'track',track:'sojai',rowIndex:2},   // 나노전자공학
    KECE462: {action:'track',track:'socha',rowIndex:1},   // ASIC설계
    KECE493: {action:'track',track:'gongjeong',rowIndex:1},   // 반도체프로세스
    KECE496: {action:'track',track:'gongjeong',rowId:'row-digital',rowIndex:2},   // 디지털집적회로
    KISE304: {action:'track',track:'sojai',rowIndex:0},   // AI반도체신소재개론
    KISE402: {action:'track',track:'gongjeong',rowIndex:0},   // 고급AI반도체공정및응용
    KISE404: {action:'track',track:'socha',rowIndex:0},   // 고급AI반도체소자
    KMSE312: {action:'track',track:'sojai',rowId:'row-bando',rowIndex:1},   // 반도체재료
    AMSE312: {action:'track',track:'sojai',rowId:'row-bando',rowIndex:1},   // ★ 2026-11-10 옛 번호 = KMSE312 (2023-03 전 · 코드집 폐지과목)
    PHYS466: {action:'track',track:'socha',rowIndex:2},   // 인공지능물리학
    // [1] 전공트랙 패키징
    KISE306: {action:'pkg',key:'pkg1'},   // 반도체패키징Ⅰ
    KISE406: {action:'pkg',key:'pkg2'},   // 반도체패키징Ⅱ
    KMSE332: {action:'pkg',key:'pkg1'},   // 반도체패키징Ⅰ
    // [2] 공동운영
    '312KISE': {action:'gd',key:'gd3'},   // 반도체머신러닝 (인제대)
    '313KISE': {action:'gd',key:'gd2'},   // 진공장비실습 (인제대)
    KISE301: {action:'gd',key:'gd1'},   // 반도체공정실습
    // [3] 산학연계
    KISE407: {action:'pbl',type:'pbl',id:'pbl1'},   // PBL산학프로젝트Ⅰ
    KISE408: {action:'pbl',type:'pbl',id:'pbl2'},   // PBL산학프로젝트Ⅱ
    KISE409: {action:'pbl',type:'col',id:'col1'},   // 차세대반도체콜로키움Ⅰ
    KISE410: {action:'pbl',type:'col',id:'col2'},   // 차세대반도체콜로키움Ⅱ
    // [5] 학부인정
    AMSE201: {action:'recog',name:'물리화학 1'},
    AMSE202: {action:'recog',name:'물리화학 2'},
    AMSE204: {action:'recog',name:'재료전자기물성'},
    AMSE205: {action:'recog',name:'재료구조물성'},
    AMSE214: {action:'recog',name:'반응속도론'},
    AMSE219: {action:'recog',name:'공학수학 1'},
    AMSE220: {action:'recog',name:'공학수학 2'},
    KMSE201: {action:'recog',name:'물리화학 1'},   // 물리화학Ⅰ
    KMSE202: {action:'recog',name:'물리화학 2'},   // 물리화학Ⅱ
    KMSE203: {action:'recog',name:'재료구조물성'},   // 재료구조물성
    KMSE204: {action:'recog',name:'재료전자기물성'},   // 재료전자기물성
    KMSE205: {action:'recog',name:'공학수학 1'},   // 공학수학Ⅰ
    KMSE206: {action:'recog',name:'공학수학 2'},   // 공학수학Ⅱ
    KMSE213: {action:'recog',name:'반응속도론'},   // 반응속도론
    KMSE301: {action:'recog',name:'전자및반도체재료공학'},   // 전자및반도체재료공학
    AMSE303: {action:'recog',name:'전자및반도체재료공학'},   // ★ 2026-11-10 옛 번호 = KMSE301 (2023-03 전 · 코드집 폐지과목)
    KMSE303: {action:'recog',name:'재료열역학'},   // 재료열역학
    AMSE315: {action:'recog',name:'재료열역학'},   // ★ 2026-11-10 옛 번호 = KMSE303 (2023-03 전 · 코드집 폐지과목)
    KMSE306: {action:'recog',name:'상평형론'},   // 상평형론
    AMSE318: {action:'recog',name:'상평형론'},   // ★ 2026-11-10 옛 번호 = KMSE306 (2023-03 전 · 코드집 폐지과목)
    KMSE308: {action:'recog',name:'열전달및확산'},   // 열전달및확산
    AMSE336: {action:'recog',name:'열전달및확산'},   // ★ 2026-11-10 옛 번호 = KMSE308 (2023-03 전 · 코드집 폐지과목)
    KMSE417: {action:'recog',name:'융합기술및신소재응용'},   // 융합기술및신소재응용
    AMSE419: {action:'recog',name:'융합기술및신소재응용'},   // ★ 2026-11-10 옛 번호 = KMSE417 (2023-03 전 · 코드집 폐지과목)
    // [4] 자유이수 본과
    KMSE207: {action:'free',freeIndex:0},   // 세라믹재료개론
    AMSE211: {action:'free',freeIndex:0},   // ★ 2026-11-10 옛 번호 = KMSE207 (2023-03 전 · 코드집 폐지과목)
    KMSE210: {action:'free',freeIndex:2},   // 유기재료개론
    AMSE208: {action:'free',freeIndex:2},   // ★ 2026-11-10 옛 번호 = KMSE210 (2023-03 전 · 코드집 폐지과목)
    KMSE215: {action:'free',freeIndex:1},   // 유기재료화학
    AMSE217: {action:'free',freeIndex:1},   // 유기재료화학 (2023-03 전 옛 번호)
    KMSE309: {action:'free',freeIndex:3},   // X-선결정학
    AMSE301: {action:'free',freeIndex:3},   // X-선결정학 (옛 번호)
    KMSE314: {action:'free',freeIndex:5},   // 박막공학
    AMSE326: {action:'free',freeIndex:5},   // ★ 2026-11-10 옛 번호 = KMSE314 (2023-03 전 · 코드집 폐지과목)
    KMSE316: {action:'free',freeIndex:4},   // 고체물리
    AMSE334: {action:'free',freeIndex:4},   // ★ 2026-11-10 옛 번호 = KMSE316 (2023-03 전 · 코드집 폐지과목)
    KMSE405: {action:'free',freeIndex:6},   // 반도체공정
    AMSE415: {action:'free',freeIndex:6},   // ★ 2026-11-10 옛 번호 = KMSE405 (2023-03 전 · 코드집 폐지과목)
    KMSE407: {action:'free',freeIndex:7},   // 광소재및소자
    AMSE335: {action:'free',freeIndex:7},   // ★ 2026-11-10 옛 번호 = KMSE407 (2023-03 전 · 코드집 폐지과목)
    AMSE443: {action:'free',freeIndex:7},   // ★ 2026-11-10 옛 번호 = KMSE407 (2023-03 전 · 코드집 폐지과목)
    KMSE410: {action:'free',freeIndex:8},   // 전자재료응용물성
    AMSE409: {action:'free',freeIndex:8},   // ★ 2026-11-10 옛 번호 = KMSE410 (2023-03 전 · 코드집 폐지과목)
    AMSE438: {action:'free',freeIndex:8},   // ★ 2026-11-10 옛 번호 = KMSE410 (2023-03 전 · 코드집 폐지과목)
    KMSE412: {action:'free',freeIndex:9},   // 디스플레이소재및공정
    AMSE328: {action:'free',freeIndex:9},   // 디스플레이소재및공정 (옛 번호)
    KMSE416: {action:'free',freeIndex:10},   // 나노소재
    AMSE329: {action:'free',freeIndex:10},   // ★ 2026-11-10 옛 번호 = KMSE416 (2023-03 전 · 코드집 폐지과목)
    // [4] 자유이수 크로스
    CHBE308: {action:'crossFree',crossIndex:4},   // 반도체화학공정
    KECE414: {action:'crossFree',crossIndex:1},   // 정보기억소자
    KECE463: {action:'crossFree',crossIndex:0},   // VLSI설계및실험
    MECH463: {action:'crossFree',crossIndex:2},   // 마이크로프로세서프로그래밍
    MECH482: {action:'crossFree',crossIndex:3},   // 나노공학입문
    PHYS481: {action:'crossFree',crossIndex:5},   // 광학
  },
  // ══ 전기전자공학부 ══
  ee: {
    // 전공필수
    KISE302: {action:'ai'},   // AI반도체개론
    KMSE330: {action:'ai'},   // AI반도체개론
    // [1] 전공트랙
    KECE415: {action:'track',track:'sojai',rowIndex:2},   // 나노전자공학
    KECE462: {action:'track',track:'socha',rowIndex:1},   // ASIC설계
    KECE493: {action:'track',track:'gongjeong',rowIndex:1},   // 반도체프로세스
    KECE496: {action:'track',track:'gongjeong',rowId:'row-digital',rowIndex:2},   // 디지털집적회로
    KISE304: {action:'track',track:'sojai',rowIndex:0},   // AI반도체신소재개론
    KISE402: {action:'track',track:'gongjeong',rowIndex:0},   // 고급AI반도체공정및응용
    KISE404: {action:'track',track:'socha',rowIndex:0},   // 고급AI반도체소자
    KMSE312: {action:'track',track:'sojai',rowId:'row-bando'},   // 반도체재료
    AMSE312: {action:'track',track:'sojai',rowId:'row-bando'},   // ★ 2026-11-10 옛 번호 = KMSE312 (2023-03 전 · 코드집 폐지과목)
    PHYS466: {action:'track',track:'socha',rowIndex:2},   // 인공지능물리학
    // [1] 전공트랙 패키징
    KISE306: {action:'pkg',key:'pkg1'},   // 반도체패키징Ⅰ
    KISE406: {action:'pkg',key:'pkg2'},   // 반도체패키징Ⅱ
    KMSE332: {action:'pkg',key:'pkg1'},   // 반도체패키징Ⅰ
    // [2] 공동운영
    '312KISE': {action:'gd',key:'gd3'},   // 반도체머신러닝 (인제대)
    '313KISE': {action:'gd',key:'gd2'},   // 진공장비실습 (인제대)
    KISE301: {action:'gd',key:'gd1'},   // 반도체공정실습
    // [3] 산학연계
    KISE407: {action:'pbl',type:'pbl',id:'pbl1'},   // PBL산학프로젝트Ⅰ
    KISE408: {action:'pbl',type:'pbl',id:'pbl2'},   // PBL산학프로젝트Ⅱ
    KISE409: {action:'pbl',type:'col',id:'col1'},   // 차세대반도체콜로키움Ⅰ
    KISE410: {action:'pbl',type:'col',id:'col2'},   // 차세대반도체콜로키움Ⅱ
    // [5] 학부인정
    KECE206: {action:'recog',name:'전자기학'},   // 전자기학
    KECE231: {action:'recog',name:'공학수학 1'},   // 공학수학Ⅰ
    KECE232: {action:'recog',name:'공학수학 2'},   // 공학수학Ⅱ
    KECE301: {action:'recog',name:'전자회로 1'},   // 전자회로I
    KECE303: {action:'recog',name:'전자회로 설계 및 실험 1'},   // 전자회로설계및실험I
    KECE304: {action:'recog',name:'전자회로 설계 및 실험 2'},   // 전자회로설계및실험II
    // [4] 자유이수 본과
    KECE212: {action:'free',freeIndex:0},   // 물성전자공학
    KECE302: {action:'free',freeIndex:3},   // 전자회로Ⅱ
    KECE331: {action:'free',freeIndex:1},   // 반도체공학Ⅰ
    KECE334: {action:'free',freeIndex:2},   // 반도체공학Ⅱ
    KECE414: {action:'free',freeIndex:5},   // 정보기억소자
    KECE463: {action:'free',freeIndex:4},   // VLSI설계및실험
    // [4] 자유이수 크로스
    CHBE308: {action:'crossFree',crossIndex:1},   // 반도체화학공정
    KMSE314: {action:'crossFree',crossIndex:0},   // 박막공학
    AMSE326: {action:'crossFree',crossIndex:0},   // ★ 2026-11-10 옛 번호 = KMSE314 (2023-03 전 · 코드집 폐지과목)
    KMSE405: {action:'crossFree',crossIndex:2},   // 반도체공정
    AMSE415: {action:'crossFree',crossIndex:2},   // ★ 2026-11-10 옛 번호 = KMSE405 (2023-03 전 · 코드집 폐지과목)
    KMSE407: {action:'crossFree',crossIndex:3},   // 광소재및소자
    AMSE335: {action:'crossFree',crossIndex:3},   // ★ 2026-11-10 옛 번호 = KMSE407 (2023-03 전 · 코드집 폐지과목)
    AMSE443: {action:'crossFree',crossIndex:3},   // ★ 2026-11-10 옛 번호 = KMSE407 (2023-03 전 · 코드집 폐지과목)
    KMSE410: {action:'crossFree',crossIndex:6},   // 전자재료응용물성
    AMSE409: {action:'crossFree',crossIndex:6},   // ★ 2026-11-10 옛 번호 = KMSE410 (2023-03 전 · 코드집 폐지과목)
    AMSE438: {action:'crossFree',crossIndex:6},   // ★ 2026-11-10 옛 번호 = KMSE410 (2023-03 전 · 코드집 폐지과목)
    KMSE412: {action:'crossFree',crossIndex:7},   // 디스플레이소재및공정
    AMSE328: {action:'crossFree',crossIndex:7},   // 디스플레이소재및공정 (옛 번호)
    KMSE416: {action:'crossFree',crossIndex:8},   // 나노소재
    AMSE329: {action:'crossFree',crossIndex:8},   // ★ 2026-11-10 옛 번호 = KMSE416 (2023-03 전 · 코드집 폐지과목)
    MECH463: {action:'crossFree',crossIndex:4},   // 마이크로프로세서프로그래밍
    MECH482: {action:'crossFree',crossIndex:9},   // 나노공학입문
    PHYS481: {action:'crossFree',crossIndex:5},   // 광학
  },
  // ══ 화공생명공학과 ══
  cbe: {
    // 전공필수
    KISE302: {action:'ai'},   // AI반도체개론
    KMSE330: {action:'ai'},   // AI반도체개론
    // [1] 전공트랙
    KECE415: {action:'track',track:'sojai',rowIndex:2},   // 나노전자공학
    KECE462: {action:'track',track:'socha',rowIndex:1},   // ASIC설계
    KECE493: {action:'track',track:'gongjeong',rowIndex:1},   // 반도체프로세스
    KECE496: {action:'track',track:'gongjeong',rowId:'row-digital',rowIndex:2},   // 디지털집적회로
    KISE304: {action:'track',track:'sojai',rowIndex:0},   // AI반도체신소재개론
    KISE402: {action:'track',track:'gongjeong',rowIndex:0},   // 고급AI반도체공정및응용
    KISE404: {action:'track',track:'socha',rowIndex:0},   // 고급AI반도체소자
    KMSE312: {action:'track',track:'sojai',rowId:'row-bando'},   // 반도체재료
    AMSE312: {action:'track',track:'sojai',rowId:'row-bando'},   // ★ 2026-11-10 옛 번호 = KMSE312 (2023-03 전 · 코드집 폐지과목)
    PHYS466: {action:'track',track:'socha',rowIndex:2},   // 인공지능물리학
    // [1] 전공트랙 패키징
    KISE306: {action:'pkg',key:'pkg1'},   // 반도체패키징Ⅰ
    KISE406: {action:'pkg',key:'pkg2'},   // 반도체패키징Ⅱ
    KMSE332: {action:'pkg',key:'pkg1'},   // 반도체패키징Ⅰ
    // [2] 공동운영
    '312KISE': {action:'gd',key:'gd3'},   // 반도체머신러닝 (인제대)
    '313KISE': {action:'gd',key:'gd2'},   // 진공장비실습 (인제대)
    KISE301: {action:'gd',key:'gd1'},   // 반도체공정실습
    // [3] 산학연계
    KISE407: {action:'pbl',type:'pbl',id:'pbl1'},   // PBL산학프로젝트Ⅰ
    KISE408: {action:'pbl',type:'pbl',id:'pbl2'},   // PBL산학프로젝트Ⅱ
    KISE409: {action:'pbl',type:'col',id:'col1'},   // 차세대반도체콜로키움Ⅰ
    KISE410: {action:'pbl',type:'col',id:'col2'},   // 차세대반도체콜로키움Ⅱ
    // [5] 학부인정
    CHBE207: {action:'recog',name:'물리화학'},   // ★ 2026-11-10 CHBE101→207 (코드집 대조)
    CHBE222: {action:'recog',name:'화공생명공학입문'},   // ★ 2026-11-10 CHBE111→222
    CHBE345: {action:'recog',name:'화공생명공학연구방법및동향'},   // ★ 2026-11-10 CHBE200→345
    CHBE211: {action:'recog',name:'공학수학 1'},   // ★ 2026-11-10 CHBE225→211
    CHBE417: {action:'recog',name:'공정및제품설계'},   // 공정및제품설계
    // [4] 자유이수 본과
    CHBE226: {action:'free',freeIndex:0},   // 공학수학II
    CHBE308: {action:'free',freeIndex:4},   // 반도체화학공정
    CHBE319: {action:'free',freeIndex:3},   // 양자및표면화학
    CHBE320: {action:'free',freeIndex:2},   // 공정제어
    CHBE342: {action:'free',freeIndex:1},   // 화공재료과학
    // [4] 자유이수 크로스
    KECE414: {action:'crossFree',crossIndex:9},   // 정보기억소자
    KECE463: {action:'crossFree',crossIndex:3},   // VLSI설계및실험
    KMSE314: {action:'crossFree',crossIndex:0},   // 박막공학
    AMSE326: {action:'crossFree',crossIndex:0},   // ★ 2026-11-10 옛 번호 = KMSE314 (2023-03 전 · 코드집 폐지과목)
    KMSE405: {action:'crossFree',crossIndex:1},   // 반도체공정
    AMSE415: {action:'crossFree',crossIndex:1},   // ★ 2026-11-10 옛 번호 = KMSE405 (2023-03 전 · 코드집 폐지과목)
    KMSE407: {action:'crossFree',crossIndex:2},   // 광소재및소자
    AMSE335: {action:'crossFree',crossIndex:2},   // ★ 2026-11-10 옛 번호 = KMSE407 (2023-03 전 · 코드집 폐지과목)
    AMSE443: {action:'crossFree',crossIndex:2},   // ★ 2026-11-10 옛 번호 = KMSE407 (2023-03 전 · 코드집 폐지과목)
    KMSE410: {action:'crossFree',crossIndex:6},   // 전자재료응용물성
    AMSE409: {action:'crossFree',crossIndex:6},   // ★ 2026-11-10 옛 번호 = KMSE410 (2023-03 전 · 코드집 폐지과목)
    AMSE438: {action:'crossFree',crossIndex:6},   // ★ 2026-11-10 옛 번호 = KMSE410 (2023-03 전 · 코드집 폐지과목)
    KMSE412: {action:'crossFree',crossIndex:7},   // 디스플레이소재및공정
    AMSE328: {action:'crossFree',crossIndex:7},   // 디스플레이소재및공정 (옛 번호)
    KMSE416: {action:'crossFree',crossIndex:8},   // 나노소재
    AMSE329: {action:'crossFree',crossIndex:8},   // ★ 2026-11-10 옛 번호 = KMSE416 (2023-03 전 · 코드집 폐지과목)
    MECH463: {action:'crossFree',crossIndex:4},   // 마이크로프로세서프로그래밍
    MECH482: {action:'crossFree',crossIndex:10},   // 나노공학입문
    PHYS481: {action:'crossFree',crossIndex:5},   // 광학
  },
  // ══ 기계공학부 ══
  me: {
    // 전공필수
    KISE302: {action:'ai'},   // AI반도체개론
    KMSE330: {action:'ai'},   // AI반도체개론
    // [1] 전공트랙
    KECE415: {action:'track',track:'sojai',rowIndex:2},   // 나노전자공학
    KECE462: {action:'track',track:'socha',rowIndex:1},   // ASIC설계
    KECE493: {action:'track',track:'gongjeong',rowIndex:1},   // 반도체프로세스
    KECE496: {action:'track',track:'gongjeong',rowId:'row-digital',rowIndex:2},   // 디지털집적회로
    KISE304: {action:'track',track:'sojai',rowIndex:0},   // AI반도체신소재개론
    KISE402: {action:'track',track:'gongjeong',rowIndex:0},   // 고급AI반도체공정및응용
    KISE404: {action:'track',track:'socha',rowIndex:0},   // 고급AI반도체소자
    KMSE312: {action:'track',track:'sojai',rowId:'row-bando',rowIndex:1},   // 반도체재료
    AMSE312: {action:'track',track:'sojai',rowId:'row-bando',rowIndex:1},   // ★ 2026-11-10 옛 번호 = KMSE312 (2023-03 전 · 코드집 폐지과목)
    PHYS466: {action:'track',track:'socha',rowIndex:2},   // 인공지능물리학
    // [1] 전공트랙 패키징
    KISE306: {action:'pkg',key:'pkg1'},   // 반도체패키징Ⅰ
    KISE406: {action:'pkg',key:'pkg2'},   // 반도체패키징Ⅱ
    KMSE332: {action:'pkg',key:'pkg1'},   // 반도체패키징Ⅰ
    // [2] 공동운영
    '312KISE': {action:'gd',key:'gd3'},   // 반도체머신러닝 (인제대)
    '313KISE': {action:'gd',key:'gd2'},   // 진공장비실습 (인제대)
    KISE301: {action:'gd',key:'gd1'},   // 반도체공정실습
    // [3] 산학연계
    KISE407: {action:'pbl',type:'pbl',id:'pbl1'},   // PBL산학프로젝트Ⅰ
    KISE408: {action:'pbl',type:'pbl',id:'pbl2'},   // PBL산학프로젝트Ⅱ
    KISE409: {action:'pbl',type:'col',id:'col1'},   // 차세대반도체콜로키움Ⅰ
    KISE410: {action:'pbl',type:'col',id:'col2'},   // 차세대반도체콜로키움Ⅱ
    // [5] 학부인정
    MECH201: {action:'recog',name:'열역학 1'},   // 열역학I
    MECH204: {action:'recog',name:'유체역학 1'},   // 유체역학I
    MECH222: {action:'recog',name:'열역학 2'},   // 열역학II
    MECH323: {action:'recog',name:'유체역학 2'},   // 유체역학II
    // [4] 자유이수 본과
    MECH215: {action:'free',freeIndex:0},   // 공업수학I
    MECH216: {action:'free',freeIndex:1},   // 공업수학II
    MECH386: {action:'free',freeIndex:2},   // 전기전자공학개론
    MECH457: {action:'free',freeIndex:3},   // 수치해석
    MECH463: {action:'free',freeIndex:4},   // 마이크로프로세서프로그래밍
    MECH482: {action:'free',freeIndex:5},   // 나노공학입문
    // [4] 자유이수 크로스
    CHBE308: {action:'crossFree',crossIndex:1},   // 반도체화학공정
    KECE414: {action:'crossFree',crossIndex:9},   // 정보기억소자
    KECE463: {action:'crossFree',crossIndex:4},   // VLSI설계및실험
    KMSE314: {action:'crossFree',crossIndex:0},   // 박막공학
    AMSE326: {action:'crossFree',crossIndex:0},   // ★ 2026-11-10 옛 번호 = KMSE314 (2023-03 전 · 코드집 폐지과목)
    KMSE405: {action:'crossFree',crossIndex:2},   // 반도체공정
    AMSE415: {action:'crossFree',crossIndex:2},   // ★ 2026-11-10 옛 번호 = KMSE405 (2023-03 전 · 코드집 폐지과목)
    KMSE407: {action:'crossFree',crossIndex:3},   // 광소재및소자
    AMSE335: {action:'crossFree',crossIndex:3},   // ★ 2026-11-10 옛 번호 = KMSE407 (2023-03 전 · 코드집 폐지과목)
    AMSE443: {action:'crossFree',crossIndex:3},   // ★ 2026-11-10 옛 번호 = KMSE407 (2023-03 전 · 코드집 폐지과목)
    KMSE410: {action:'crossFree',crossIndex:6},   // 전자재료응용물성
    AMSE409: {action:'crossFree',crossIndex:6},   // ★ 2026-11-10 옛 번호 = KMSE410 (2023-03 전 · 코드집 폐지과목)
    AMSE438: {action:'crossFree',crossIndex:6},   // ★ 2026-11-10 옛 번호 = KMSE410 (2023-03 전 · 코드집 폐지과목)
    KMSE412: {action:'crossFree',crossIndex:7},   // 디스플레이소재및공정
    AMSE328: {action:'crossFree',crossIndex:7},   // 디스플레이소재및공정 (옛 번호)
    KMSE416: {action:'crossFree',crossIndex:8},   // 나노소재
    AMSE329: {action:'crossFree',crossIndex:8},   // ★ 2026-11-10 옛 번호 = KMSE416 (2023-03 전 · 코드집 폐지과목)
    PHYS481: {action:'crossFree',crossIndex:5},   // 광학
  },
  // ══ 물리학과 ══
  phys: {
    // 전공필수
    KISE302: {action:'ai'},   // AI반도체개론
    KMSE330: {action:'ai'},   // AI반도체개론
    // [1] 전공트랙
    KECE415: {action:'track',track:'sojai',rowIndex:2},   // 나노전자공학
    KECE462: {action:'track',track:'socha',rowIndex:1},   // ASIC설계
    KECE493: {action:'track',track:'gongjeong',rowIndex:1},   // 반도체프로세스
    KECE496: {action:'track',track:'gongjeong',rowId:'row-digital',rowIndex:2},   // 디지털집적회로
    KISE304: {action:'track',track:'sojai',rowIndex:0},   // AI반도체신소재개론
    KISE402: {action:'track',track:'gongjeong',rowIndex:0},   // 고급AI반도체공정및응용
    KISE404: {action:'track',track:'socha',rowIndex:0},   // 고급AI반도체소자
    KMSE312: {action:'track',track:'sojai',rowId:'row-bando',rowIndex:1},   // 반도체재료
    AMSE312: {action:'track',track:'sojai',rowId:'row-bando',rowIndex:1},   // ★ 2026-11-10 옛 번호 = KMSE312 (2023-03 전 · 코드집 폐지과목)
    PHYS466: {action:'track',track:'socha',rowIndex:2},   // 인공지능물리학
    // [1] 전공트랙 패키징
    KISE306: {action:'pkg',key:'pkg1'},   // 반도체패키징Ⅰ
    KISE406: {action:'pkg',key:'pkg2'},   // 반도체패키징Ⅱ
    KMSE332: {action:'pkg',key:'pkg1'},   // 반도체패키징Ⅰ
    // [2] 공동운영
    '312KISE': {action:'gd',key:'gd3'},   // 반도체머신러닝 (인제대)
    '313KISE': {action:'gd',key:'gd2'},   // 진공장비실습 (인제대)
    KISE301: {action:'gd',key:'gd1'},   // 반도체공정실습
    // [3] 산학연계
    KISE407: {action:'pbl',type:'pbl',id:'pbl1'},   // PBL산학프로젝트Ⅰ
    KISE408: {action:'pbl',type:'pbl',id:'pbl2'},   // PBL산학프로젝트Ⅱ
    KISE409: {action:'pbl',type:'col',id:'col1'},   // 차세대반도체콜로키움Ⅰ
    KISE410: {action:'pbl',type:'col',id:'col2'},   // 차세대반도체콜로키움Ⅱ
    // [5] 학부인정
    PHYS203: {action:'recog',name:'전자물리학및실험'},   // 전자물리학및실험
    PHYS224: {action:'recog',name:'전자기학 1'},   // 전자기학Ⅰ
    PHYS331: {action:'recog',name:'전자기학 2'},   // 전자기학Ⅱ
    PHYS361: {action:'recog',name:'양자역학 1'},   // 양자역학I
    PHYS362: {action:'recog',name:'양자역학 2'},   // 양자역학Ⅱ
    // [4] 자유이수 본과
    PHYS462: {action:'free',freeIndex:3},   // 원자물리학
    PHYS463: {action:'free',freeIndex:0},   // 양자정보물리학
    PHYS481: {action:'free',freeIndex:1},   // 광학
    PHYS482: {action:'free',freeIndex:2},   // 고체물리학
    // [4] 자유이수 크로스
    CHBE308: {action:'crossFree',crossIndex:1},   // 반도체화학공정
    KECE414: {action:'crossFree',crossIndex:9},   // 정보기억소자
    KECE463: {action:'crossFree',crossIndex:4},   // VLSI설계및실험
    KMSE314: {action:'crossFree',crossIndex:0},   // 박막공학
    AMSE326: {action:'crossFree',crossIndex:0},   // ★ 2026-11-10 옛 번호 = KMSE314 (2023-03 전 · 코드집 폐지과목)
    KMSE405: {action:'crossFree',crossIndex:2},   // 반도체공정
    AMSE415: {action:'crossFree',crossIndex:2},   // ★ 2026-11-10 옛 번호 = KMSE405 (2023-03 전 · 코드집 폐지과목)
    KMSE407: {action:'crossFree',crossIndex:3},   // 광소재및소자
    AMSE335: {action:'crossFree',crossIndex:3},   // ★ 2026-11-10 옛 번호 = KMSE407 (2023-03 전 · 코드집 폐지과목)
    AMSE443: {action:'crossFree',crossIndex:3},   // ★ 2026-11-10 옛 번호 = KMSE407 (2023-03 전 · 코드집 폐지과목)
    KMSE410: {action:'crossFree',crossIndex:6},   // 전자재료응용물성
    AMSE409: {action:'crossFree',crossIndex:6},   // ★ 2026-11-10 옛 번호 = KMSE410 (2023-03 전 · 코드집 폐지과목)
    AMSE438: {action:'crossFree',crossIndex:6},   // ★ 2026-11-10 옛 번호 = KMSE410 (2023-03 전 · 코드집 폐지과목)
    KMSE412: {action:'crossFree',crossIndex:7},   // 디스플레이소재및공정
    AMSE328: {action:'crossFree',crossIndex:7},   // 디스플레이소재및공정 (옛 번호)
    KMSE416: {action:'crossFree',crossIndex:8},   // 나노소재
    AMSE329: {action:'crossFree',crossIndex:8},   // ★ 2026-11-10 옛 번호 = KMSE416 (2023-03 전 · 코드집 폐지과목)
    MECH463: {action:'crossFree',crossIndex:5},   // 마이크로프로세서프로그래밍
    MECH482: {action:'crossFree',crossIndex:10},   // 나노공학입문
  },
};


var RECOG_DATA = {
  mseng: [
    {name:'반응속도론',sub:'전공선택'},
    {name:'융합기술및신소재응용',sub:'전공선택'},
    {name:'공학수학 1',sub:'전공필수'},
    {name:'공학수학 2',sub:'전공필수'},
    {name:'물리화학 1',sub:'전공필수'},
    {name:'물리화학 2',sub:'전공필수'},
    {name:'재료열역학',sub:'전공필수'},
    {name:'전자및반도체재료공학',sub:'전공필수'},
    {name:'재료구조물성',sub:'전공필수'},
    {name:'재료전자기물성',sub:'전공필수'},
    {name:'상평형론',sub:'전공선택'},
    {name:'열전달및확산',sub:'전공선택'},
  ],
  ee: [
    {name:'공학수학 1',sub:'전공필수'},
    {name:'공학수학 2',sub:'전공필수'},
    {name:'전자기학',sub:'전공필수'},
    {name:'전자회로 1',sub:'전공필수'},
    {name:'전자회로설계및실험 1',sub:'전공필수',credit:1},
    {name:'전자회로설계및실험 2',sub:'전공선택',credit:1},   // ★ 2026-12-06 T223 학사 코드집 기준 전공선택
  ],
  cbe: [
    {name:'공학수학 1',sub:'전공필수'},
    {name:'물리화학',sub:'전공필수'},
    {name:'화공생명공학입문',sub:'전공필수',credit:2},
    {name:'화공생명공학연구방법및동향',sub:'전공필수',credit:1},
    {name:'공정및제품설계',sub:'전공선택'},
  ],
  me: [
    {name:'열역학 1',sub:'전공필수'},
    {name:'유체역학 1',sub:'전공필수'},
    {name:'열역학 2',sub:'전공선택'},
    {name:'유체역학 2',sub:'전공선택'},
  ],
  phys: [
    {name:'전자물리학및실험',sub:'전공필수'},
    {name:'전자기학 1',sub:'전공필수'},
    {name:'전자기학 2',sub:'전공필수'},
    {name:'양자역학 1',sub:'전공필수'},
    {name:'양자역학 2',sub:'전공필수'},
  ],
};
var FREE_DATA = {
  mseng: {
    self:[
      {name:'세라믹재료개론'},{name:'유기재료화학'},{name:'유기재료개론'},
      {name:'X-선 결정학'},{name:'고체물리'},{name:'박막공학'},
      {name:'반도체공정'},{name:'광소재 및 소자'},{name:'전자재료응용물성'},
      {name:'디스플레이소재및공정'},{name:'나노소재'},
    ],
    cross:[
      {name:'VLSI설계 및 실험',sub:'전기전자공학부',tag:'전'},
      {name:'정보기억소자',sub:'전기전자공학부',tag:'전'},
      {name:'마이크로프로세서프로그래밍',sub:'기계공학부',tag:'기'},
      {name:'나노공학입문',sub:'기계공학부',tag:'기'},
      {name:'반도체화학공정',sub:'화공생명공학과',tag:'화'},
      {name:'광학',sub:'물리학과',tag:'물'},
    ],
    selfTag:'신',
  },
  ee: {
    self:[
      {name:'물성전자공학'},{name:'반도체공학 1'},{name:'반도체공학 2'},
      {name:'전자회로 2'},{name:'VLSI 설계 및 실험'},{name:'정보기억소자'},
    ],
    cross:[
      {name:'박막공학',sub:'신소재공학부',tag:'신'},
      {name:'반도체화학공정',sub:'화공생명공학과',tag:'화'},
      {name:'반도체공정',sub:'신소재공학부',tag:'신'},
      {name:'광소재 및 소자',sub:'신소재공학부',tag:'신'},
      {name:'마이크로프로세서프로그래밍',sub:'기계공학부',tag:'기'},
      {name:'광학',sub:'물리학과',tag:'물'},
      {name:'전자재료응용물성',sub:'신소재공학부',tag:'신'},
      {name:'디스플레이소재및공정',sub:'신소재공학부',tag:'신'},
      {name:'나노소재',sub:'신소재공학부',tag:'신'},
      {name:'나노공학입문',sub:'기계공학부',tag:'기'},
    ],
    selfTag:'전',
  },
  cbe: {
    self:[
      {name:'공학수학 2'},{name:'화공재료과학'},{name:'공정제어'},
      {name:'양자 및 표면 화학'},{name:'반도체화학공정'},
    ],
    cross:[
      {name:'박막공학',sub:'신소재공학부',tag:'신'},
      {name:'반도체공정',sub:'신소재공학부',tag:'신'},
      {name:'광소재 및 소자',sub:'신소재공학부',tag:'신'},
      {name:'VLSI 설계 및 실험',sub:'전기전자공학부',tag:'전'},
      {name:'마이크로프로세서프로그래밍',sub:'기계공학부',tag:'기'},
      {name:'광학',sub:'물리학과',tag:'물'},
      {name:'전자재료응용물성',sub:'신소재공학부',tag:'신'},
      {name:'디스플레이소재및공정',sub:'신소재공학부',tag:'신'},
      {name:'나노소재',sub:'신소재공학부',tag:'신'},
      {name:'정보기억소자',sub:'전기전자공학부',tag:'전'},
      {name:'나노공학입문',sub:'기계공학부',tag:'기'},
    ],
    selfTag:'화',
  },
  me: {
    self:[
      {name:'공업수학 1'},{name:'공업수학 2'},{name:'전기전자공학개론'},
      {name:'수치해석'},{name:'마이크로프로세서프로그래밍'},{name:'나노공학입문'},
    ],
    cross:[
      {name:'박막공학',sub:'신소재공학부',tag:'신'},
      {name:'반도체화학공정',sub:'화공생명공학과',tag:'화'},
      {name:'반도체공정',sub:'신소재공학부',tag:'신'},
      {name:'광소재 및 소자',sub:'신소재공학부',tag:'신'},
      {name:'VLSI 설계 및 실험',sub:'전기전자공학부',tag:'전'},
      {name:'광학',sub:'물리학과',tag:'물'},
      {name:'전자재료응용물성',sub:'신소재공학부',tag:'신'},
      {name:'디스플레이소재및공정',sub:'신소재공학부',tag:'신'},
      {name:'나노소재',sub:'신소재공학부',tag:'신'},
      {name:'정보기억소자',sub:'전기전자공학부',tag:'전'},
    ],
    selfTag:'기',
  },
  phys: {
    self:[
      {name:'양자정보물리학'},{name:'광학'},{name:'고체물리학'},{name:'원자물리학'},
    ],
    cross:[
      {name:'박막공학',sub:'신소재공학부',tag:'신'},
      {name:'반도체화학공정',sub:'화공생명공학과',tag:'화'},
      {name:'반도체공정',sub:'신소재공학부',tag:'신'},
      {name:'광소재 및 소자',sub:'신소재공학부',tag:'신'},
      {name:'VLSI 설계 및 실험',sub:'전기전자공학부',tag:'전'},
      {name:'마이크로프로세서프로그래밍',sub:'기계공학부',tag:'기'},
      {name:'전자재료응용물성',sub:'신소재공학부',tag:'신'},
      {name:'디스플레이소재및공정',sub:'신소재공학부',tag:'신'},
      {name:'나노소재',sub:'신소재공학부',tag:'신'},
      {name:'정보기억소자',sub:'전기전자공학부',tag:'전'},
      {name:'나노공학입문',sub:'기계공학부',tag:'기'},
    ],
    selfTag:'물',
  },
};


var DEPTS = ['mseng','ee','cbe','me','phys'];
var DEPT_KEY = {'신소재공학부':'mseng','전기전자공학부':'ee','화공생명공학과':'cbe','기계공학부':'me','물리학과':'phys'};
var DEPT_NAME = {mseng:'신소재공학부',ee:'전기전자공학부',cbe:'화공생명공학과',me:'기계공학부',phys:'물리학과'};

/* ── 칸 목록 ─────────────────────────────────────────────────
   칸 ID — trk:<트랙>:<0~2> · pkg1 · pkg2 · ai · gd1~3 · pbl1 · pbl2 · col1 · col2 · free:<i> · cross:<i> · recog:<i>
   트랙 칸 순서는 admin.html 렌더 순서와 같다 (소재 1번 = 반도체재료 row-bando · 공정 2번 = 디지털집적회로 row-digital)
   ─────────────────────────────────────────────────────────── */
var TRACK_ROWS = {
  socha:     ['고급 AI 반도체소자','ASIC 설계','인공지능물리학'],
  gongjeong: ['고급 AI 반도체공정및응용','반도체프로세스','디지털집적회로'],
  sojai:     ['AI반도체신소재개론','반도체재료','나노전자공학'],
};
var TRACK_NAME = {socha:'소자',gongjeong:'공정',sojai:'소재',packaging:'패키징'};
var FILE = {mseng:'checklist_mseng_simple.html',ee:'checklist_ee_new.html',cbe:'checklist_cbe_new.html',me:'checklist_me_new.html',phys:'checklist_phys_new.html'};

function cells(dept) {
  var out = [];
  ['socha','gongjeong','sojai'].forEach(function (t) {
    TRACK_ROWS[t].forEach(function (nm, i) { out.push({id:'trk:'+t+':'+i, area:'track', track:t, name:nm, credit:3}); });
  });
  out.push({id:'pkg1', area:'track', track:'packaging', name:'반도체패키징 1', credit:3});
  out.push({id:'pkg2', area:'track', track:'packaging', name:'반도체패키징 2', credit:3});
  out.push({id:'ai',  area:'joint', name:'AI반도체개론', credit:3});
  out.push({id:'gd1', area:'joint', name:'반도체공정실습', credit:3});
  out.push({id:'gd2', area:'joint', name:'진공장비실습', credit:3});
  out.push({id:'gd3', area:'joint', name:'반도체머신러닝', credit:3});
  out.push({id:'pbl1', area:'industry', name:'PBL산학프로젝트 1', credit:3});
  out.push({id:'pbl2', area:'industry', name:'PBL산학프로젝트 2', credit:3});
  out.push({id:'col1', area:'industry', name:'차세대반도체콜로키움 1', credit:3});
  out.push({id:'col2', area:'industry', name:'차세대반도체콜로키움 2', credit:3});
  var F = FREE_DATA[dept];
  F.self.forEach(function (c, i) { out.push({id:'free:'+i, area:'free', name:c.name, credit:3}); });
  F.cross.forEach(function (c, i) { out.push({id:'cross:'+i, area:'free', name:c.name, credit:3, sub:c.sub}); });
  RECOG_DATA[dept].forEach(function (c, i) { out.push({id:'recog:'+i, area:'recog', name:c.name, credit:c.credit || 3}); });
  return out;
}

/* admin.html recog 행 글자 — 과목명 + 이수구분(course-sub). 이름 매칭이 이 글자를 본다 */
function recogText(c) { return c.name + (c.sub ? ' ' + c.sub : ''); }

/** 학수번호 → 칸 ID (연결표에 없으면 ''). recog 는 admin.html 처럼 이름이 들어 있는 첫 칸 */
function cellOf(dept, code) {
  var info = (COURSE_CODE_MAPS[dept] || {})[code];
  if (!info) return '';
  return _cellOfInfo(dept, info)[0] || '';
}
/** info → 칸 ID 목록. recog 는 admin.html runAutoCheck 처럼 이름이 들어 있는 칸 전부 */
function _cellOfInfo(dept, info) {
  switch (info.action) {
    case 'ai': return ['ai'];
    case 'gd': return [info.key];
    case 'pkg': return [info.key];
    case 'pbl': return [info.id];
    case 'track':
      if (info.rowId === 'row-bando') return ['trk:sojai:1'];
      if (info.rowId === 'row-digital') return ['trk:gongjeong:2'];
      if (info.rowId) return [];
      return (info.rowIndex >= 0 && info.rowIndex < 3) ? ['trk:' + info.track + ':' + info.rowIndex] : [];
    case 'free': return (info.freeIndex < FREE_DATA[dept].self.length) ? ['free:' + info.freeIndex] : ['__bad'];
    case 'crossFree': return (info.crossIndex < FREE_DATA[dept].cross.length) ? ['cross:' + info.crossIndex] : ['__bad'];
    case 'recog':
      var out = [], want = String(info.name).replace(/ /g, '');
      RECOG_DATA[dept].forEach(function (c, i) {
        if (recogText(c).replace(/ /g, '').indexOf(want) !== -1) out.push('recog:' + i);
      });
      return out;
  }
  return [];
}
/** 칸 → 그 칸에 연결된 학수번호 (연결표 순서). 계획 체크한 칸을 판정에 넣을 때 첫 번호를 쓴다 */
function codesOf(dept, cellId) {
  var M = COURSE_CODE_MAPS[dept] || {}, out = [];
  Object.keys(M).forEach(function (code) { if (_cellOfInfo(dept, M[code]).indexOf(cellId) > -1) out.push(code); });
  return out;
}

/* ── 판정 — admin.html runAutoCheck 와 같은 규칙 ─────────────
   입력: 학과 키 · 학수번호 배열 (F·재수강·포기는 이미 빠진 것 — 이수현황 V열)
   출력: state[칸] = 'checked'(영역 인정) · 'auto-free'(자유이수 전환) · 'taken'(이수했으나 상한·충족 초과)
         raw · 영역 학점(min 적용) · 트랙 O/X · 전공필수 · 산학 · 충족 여부
   ─────────────────────────────────────────────────────────── */
var ACT_ORDER = {ai:0,gd:1,track:2,pkg:3,pbl:4,recog:5,free:6,crossFree:7};

function judge(dept, codeList) {
  var CMAP = COURSE_CODE_MAPS[dept];
  if (!CMAP) throw new Error('학과 키 오류: ' + dept);
  var found = [];
  (codeList || []).forEach(function (c) {
    var u = String(c || '').trim().toUpperCase();
    if (u && CMAP[u] && found.indexOf(u) < 0) found.push(u);
  });
  var raw = {1:0,2:0,3:0,4:0,5:0};
  var trackCounts = {socha:0,gongjeong:0,sojai:0,packaging:0};
  var autoState = {bando:'unchecked',pkg1:'unchecked',pkg2:'unchecked'};
  var aiChecked = false, gdChecked = {}, pblChecked = null, colChecked = null;
  var st = {};                      // 칸 → 'checked' | 'auto-free' | 'taken'
  var dim = {};                     // 학부인정 흐림 (admin updateRecogDim)
  var how = {};                     // 칸 → 사유 ('트랙 충족분 초과' 등)
  var gdFree = {};                  // 공동운영 6학점 뒤 자유이수로 넘어간 실습 (admin 은 row-gdX-free 「자유이수 반영됨」 행으로 보인다)
  var C = cells(dept), recogCells = C.filter(function (c) { return c.area === 'recog'; });
  var credit = {}; C.forEach(function (c) { credit[c.id] = c.credit; });
  var isOn = function (id) { return st[id] === 'checked' || st[id] === 'auto-free'; };
  var markTaken = function (id, why) {
    if (!id || isOn(id)) return false;
    st[id] = 'taken'; how[id] = why; delete dim[id]; return true;
  };
  var updateRecogDim = function () {
    recogCells.forEach(function (c) {
      if (st[c.id] === 'checked') { delete dim[c.id]; return; }
      if (raw[3] >= 6) dim[c.id] = 1; else delete dim[c.id];
    });
  };
  var countOtherSojai = function () {
    var n = 0; [0, 2].forEach(function (i) { if (st['trk:sojai:' + i] === 'checked') n++; }); return n;
  };

  var slot = function (i) {
    return String(i.key || i.id || i.rowId || i.name ||
      (i.rowIndex !== undefined && i.rowIndex !== null ? i.rowIndex :
       (i.freeIndex !== undefined && i.freeIndex !== null ? i.freeIndex :
        (i.crossIndex !== undefined && i.crossIndex !== null ? i.crossIndex : ''))));
  };
  var ord = function (a) { var v = ACT_ORDER[a]; return (v === undefined || v === null) ? 9 : v; };
  found.sort(function (a, b) {
    var ia = CMAP[a], ib = CMAP[b];
    var d = ord(ia.action) - ord(ib.action);
    return d || slot(ia).localeCompare(slot(ib)) || a.localeCompare(b);
  });

  found.forEach(function (code) {
    var info = CMAP[code], id;
    switch (info.action) {
      case 'ai':
        if (!aiChecked) { aiChecked = true; st.ai = 'checked'; raw[2] += 3; }
        break;
      case 'gd':
        if (!gdChecked[info.key]) {
          var otherGd = Object.keys(gdChecked).filter(function (k) { return k !== info.key && gdChecked[k] === true; }).length;
          var isExtra = otherGd >= 1;   // ★ 2026-12-06 T223 — AI반도체개론 유무와 관계없이 두 번째 실습부터 자유이수
          var isFull = isExtra ? (raw[5] >= 6) : (raw[2] >= 6);
          if (isFull) markTaken(info.key, isExtra ? '자유이수 6학점 상한 초과' : '공동운영 6학점 상한 초과');
          else {
            gdChecked[info.key] = true; st[info.key] = 'checked';
            if (isExtra) { raw[5] += 3; gdFree[info.key] = 1; } else raw[2] += 3;
          }
        }
        break;
      case 'track':
        id = _cellOfInfo(dept, info)[0];
        if (!id) break;
        if (!isOn(id)) {
          if (trackCounts[info.track] >= 1) markTaken(id, '트랙 충족분 초과');
          else if (id === 'trk:sojai:1') {                 // toggleBando
            if (autoState.bando === 'unchecked') {
              if (countOtherSojai() >= 1) { st[id] = 'auto-free'; raw[5] += 3; autoState.bando = 'free'; }
              else { st[id] = 'checked'; raw[1] += 3; trackCounts.sojai += 1; autoState.bando = 'track'; }
            }
          } else {                                          // toggleTrack
            st[id] = 'checked'; trackCounts[info.track] += 1; raw[1] += 3;
            if (info.track === 'sojai' && autoState.bando !== 'unchecked') {   // reevaluateBando
              var others = countOtherSojai();
              if (others >= 1 && autoState.bando === 'track') {
                st['trk:sojai:1'] = 'auto-free'; raw[1] -= 3; raw[5] += 3;
                trackCounts.sojai = Math.max(0, trackCounts.sojai - 1); autoState.bando = 'free';
              }
            }
          }
        }
        break;
      case 'pkg':
        if (autoState[info.key] === 'unchecked') {         // togglePackaging (unchecked 경로만)
          var other = info.key === 'pkg1' ? 'pkg2' : 'pkg1';
          if (autoState[other] === 'track') { st[info.key] = 'auto-free'; raw[5] += 3; autoState[info.key] = 'free'; }
          else { st[info.key] = 'checked'; raw[1] += 3; trackCounts.packaging += 1; autoState[info.key] = 'track'; }
        }
        break;
      case 'recog':
        _cellOfInfo(dept, info).forEach(function (rid) {
          if (st[rid] === 'checked') return;
          if (dim[rid]) { markTaken(rid, '6학점 상한 초과'); return; }
          if (st[rid] === 'taken') return;                  // admin: taken-only 행은 dim 이 풀려 있어 toggleRecog 가 체크한다
          st[rid] = 'checked'; raw[3] += credit[rid]; updateRecogDim();
        });
        break;
      case 'pbl':
        id = info.id;
        if (st[id] !== 'checked') {
          var done = info.type === 'pbl' ? pblChecked !== null : colChecked !== null;
          if (done) markTaken(id, '영역 충족분 초과');
          else {
            if (info.type === 'pbl') pblChecked = id; else colChecked = id;
            st[id] = 'checked'; raw[4] += 3;
          }
        }
        break;
      case 'free':
      case 'crossFree':
        id = _cellOfInfo(dept, info)[0];
        if (!id || id === '__bad') break;
        if (st[id] !== 'checked') {
          if (raw[5] >= 6) markTaken(id, '6학점 상한 초과');
          else { st[id] = 'checked'; raw[5] += 3; }
        }
        break;
    }
  });

  var c1 = Math.min(raw[1],12), c2 = Math.min(raw[2],6), c3 = Math.min(raw[3],6), c4 = Math.min(raw[4],6), c5 = Math.min(raw[5],6);
  var tracks = {}; ['socha','gongjeong','sojai','packaging'].forEach(function (t) { tracks[t] = trackCounts[t] >= 1; });
  var gdMain = Object.keys(gdChecked).some(function (k) { return gdChecked[k] === true; });
  return {
    dept: dept, state: st, why: how, gdFree: gdFree, raw: raw, trackCounts: trackCounts,
    area: { track: c1, joint: c2, industry: c4, free: c5, recog: c3 },
    total: c1 + c2 + c3 + c4 + c5,
    tracks: tracks, ai: aiChecked, gd: gdMain,
    pbl: pblChecked !== null, col: colChecked !== null,
    ok: { track: tracks.socha && tracks.gongjeong && tracks.sojai && tracks.packaging,
          joint: aiChecked && gdMain, industry: pblChecked !== null && colChecked !== null,
          free: c5 >= 6, recog: c3 >= 6 },
    codes: found
  };
}

/** admin.html collectCodes 와 같은 규칙 — 칸 상태에서 V열 값을 다시 만든다 (대조용) */
function collect(dept, res) {
  var M = COURSE_CODE_MAPS[dept], out = [];
  Object.keys(M).forEach(function (code) {
    var ids = _cellOfInfo(dept, M[code]);
    // admin collectCodes 는 recog 에서 이름이 들어 있는 마지막 행 하나만 본다
    var id = (M[code].action === 'recog') ? ids[ids.length - 1] : ids[0];
    if (id && res.state[id]) out.push(code);
  });
  return out;
}

/** 무엇이 더 필요한가 — 문장 목록 */
function needs(res) {
  var L = [];
  var miss = ['socha','gongjeong','sojai','packaging'].filter(function (t) { return !res.tracks[t]; })
    .map(function (t) { return TRACK_NAME[t]; });
  if (miss.length) L.push('[1] 전공트랙 — ' + miss.join('·') + ' 트랙 각 1과목');
  if (!res.ai) L.push('[2] AI반도체개론 (전공필수)');
  if (!res.gd) L.push('[2] 공동운영 — 반도체공정실습·진공장비실습·반도체머신러닝 중 1과목');
  if (!res.pbl) L.push('[3] PBL산학프로젝트 1과목');
  if (!res.col) L.push('[3] 차세대반도체콜로키움 1과목');
  if (res.area.free < 6) L.push('[4] 자유이수 ' + (6 - res.area.free) + '학점 더');
  if (res.area.recog < 6) L.push('[5] 학부인정 ' + (6 - res.area.recog) + '학점 더');
  return L;
}

G.KISTAR_COURSE = {
  MAPS: COURSE_CODE_MAPS, RECOG_DATA: RECOG_DATA, FREE_DATA: FREE_DATA,
  DEPTS: DEPTS, DEPT_KEY: DEPT_KEY, DEPT_NAME: DEPT_NAME, TRACK_NAME: TRACK_NAME,
  cells: cells, cellOf: cellOf, cellsOfCode: function (d, code) { var i = (COURSE_CODE_MAPS[d] || {})[code]; return i ? _cellOfInfo(d, i) : []; },
  codesOf: codesOf, judge: judge, collect: collect, needs: needs
};


/* ══════════════════════════════════════════════════════════════════════
   학생 체크리스트 「사업단 확인 이수 내역」 보기 (2026-12-02 · T208)
     각 checklist_*.html 맨 아래에서 KISTAR_COURSE.myView('mseng') 한 줄로 켠다.
     · 학생이 직접 체크한 내용(localStorage kistar_<학과>)은 읽지도 고치지도 않는다 — 활동계획서·결과보고서가 그 값을 읽는다.
     · 사업단 확인 내역은 화면 위에 덧입힌다. 표시 준비에 하나라도 어긋나면(칸 이름 불일치·시트 학점 불일치)
       덧입히지 않고 지금처럼 직접 체크 화면으로 둔다 — 틀린 내역을 보여 주느니 안 보여 준다.
   ══════════════════════════════════════════════════════════════════════ */
var KV = {
  OPEN: false,                         // ★ 2026-12-07 05:20 다시 끔 (선생님 결정 — 제출·확인 요청 노출 방식 고친 뒤 재공개). 켤 때 서버 KV_OPEN=1 과 함께
  TESTERS: ['2025111111'],
  HUB: 'https://script.google.com/macros/s/AKfycbz-RfQ4-4xNSY4TZS1Mx31qEogYpvKTRZ7aqQVV3csrUDCJlC6u05rNaCs7j-mlQPZo/exec'
};

function _norm(t) { return String(t || '').replace(/[\s·]/g, '').replace(/Ⅰ/g, '1').replace(/Ⅱ/g, '2').toLowerCase(); }
function _txt(row) {
  var n = row && row.querySelector('.course-name'); if (!n) return '';
  var c = n.cloneNode(true);
  c.querySelectorAll('.auto-tag,.course-sub,.reflected-tag,.required-badge,.kv-tag,span[style]').forEach(function (e) { e.remove(); });
  return c.textContent.replace(/\s+/g, ' ').trim();
}

/** 학생 화면의 행 ↔ 칸 ID. 이름이 하나라도 다르면 null (덧입히지 않음) */
function _rowMap(dept, doc) {
  var map = {}, bad = [];
  var put = function (id, row) {
    var want = (cells(dept).filter(function (c) { return c.id === id; })[0] || {}).name;
    if (!row || _norm(_txt(row)) !== _norm(want)) { bad.push(id + ' ' + (row ? _txt(row) : '(없음)') + ' ≠ ' + want); return; }
    map[id] = row;
  };
  ['socha','gongjeong','sojai'].forEach(function (t) {
    var rows = doc.querySelectorAll('#sec1 .course-row[data-track="' + t + '"]');
    [0, 1, 2].forEach(function (i) { put('trk:' + t + ':' + i, rows[i]); });
  });
  put('pkg1', doc.getElementById('row-pkg1')); put('pkg2', doc.getElementById('row-pkg2'));
  put('ai', doc.getElementById('row-ai'));
  ['gd1','gd2','gd3','pbl1','pbl2','col1','col2'].forEach(function (k) { put(k, doc.getElementById(k.indexOf('gd') === 0 ? 'row-' + k : k)); });
  var fr = Array.prototype.slice.call(doc.querySelectorAll('.course-row[onclick^="toggleFree"]'));
  var sc = FREE_DATA[dept].self.length, cc = FREE_DATA[dept].cross.length;
  if (fr.length !== sc + cc) bad.push('자유이수 행 수 ' + fr.length + ' ≠ ' + (sc + cc));
  fr.forEach(function (r, i) { put(i < sc ? 'free:' + i : 'cross:' + (i - sc), r); });
  var rr = Array.prototype.slice.call(doc.querySelectorAll('.course-row[onclick^="toggleRecog"]'));
  if (rr.length !== RECOG_DATA[dept].length) bad.push('학부인정 행 수 ' + rr.length + ' ≠ ' + RECOG_DATA[dept].length);
  rr.forEach(function (r, i) {
    put('recog:' + i, r);
    var want = RECOG_DATA[dept][i] && (RECOG_DATA[dept][i].credit || 3);
    if (r && String(r.dataset.credit) !== String(want)) bad.push('recog:' + i + ' 학점 ' + r.dataset.credit + ' ≠ ' + want);
  });
  return bad.length ? { bad: bad } : { map: map };
}

function _jsonp(params, ms) {
  return new Promise(function (resolve, reject) {
    var cb = '__kv_' + Date.now() + '_' + Math.floor(Math.random() * 1e6);
    var sc = document.createElement('script'); sc.crossOrigin = 'anonymous';
    var settled = false, called = false;
    // 응답이 HTML 이면 스크립트로 읽히며 문법 오류가 난다 — 이 요청 주소에서 난 오류는 페이지 오류로 올리지 않는다
    var onErr = function (ev) { if (ev && ev.filename && ev.filename.indexOf(KV.HUB) === 0) { ev.preventDefault(); ev.stopImmediatePropagation(); } };
    window.addEventListener('error', onErr, true);
    // 정리(콜백 이름·오류 감시)는 스크립트가 실제로 끝났을 때만 한다 — 시간초과 뒤 늦게 온 응답도 오류 없이 흘려보냄(7차)
    function cleanup() {
      window.removeEventListener('error', onErr, true);
      try { delete window[cb]; } catch (e) { window[cb] = undefined; }
      if (sc.parentNode) sc.parentNode.removeChild(sc);
    }
    function finish(ok, v) { if (settled) return; settled = true; clearTimeout(t); if (ok) resolve(v); else reject(v); }
    var t = setTimeout(function () { finish(false, new Error('timeout')); }, ms || 25000);
    window[cb] = function (r) { called = true; finish(true, r); };
    var q = Object.keys(params).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]); }).join('&');
    sc.src = KV.HUB + '?' + q + '&callback=' + cb;
    sc.onerror = function () { finish(false, new Error('network')); setTimeout(cleanup, 0); };
    // 응답이 JSONP 가 아니면(로그인·오류 HTML 등) 콜백 없이 끝난다 → 25초 기다리지 않고 바로 실패
    sc.onload = function () { setTimeout(function () { if (!called) finish(false, new Error('bad response')); cleanup(); }, 0); };
    document.head.appendChild(sc);
  });
}

var CSS = [
  '#kv-panel{max-width:1000px;margin:0 auto 1rem;font-family:"Noto Sans KR",sans-serif}',
  '#kv-panel .kv-box{background:#fff;border:1px solid #c9d9ec;border-radius:12px;padding:14px 16px}',
  '#kv-panel,#kv-freenote,#kv-bar{word-break:keep-all;overflow-wrap:break-word}',   // 8차 — 안내 글도 단어 단위로 줄바꿈
  '#kv-panel .kv-note{white-space:pre-line;font-size:12.5px;line-height:1.7;color:#3d4a5c;background:#f5f8fc;border:1px solid #dde6f0;border-radius:10px;padding:10px 14px}',
  '#kv-panel .kv-warn{background:#fff8ed;border-color:#f0d9a8;color:#7a4b06}',
  /* ★ 2026-12-09 불러오는 중 — 위 상자 + 하단 고정 바. 불러오는 동안 예전 자가 체크 카드(0/36 · 이수현황 제출)는 숨긴다 */
  '#kv-panel .kv-load{display:flex;align-items:center;gap:10px;white-space:normal;background:#eaf2fd;border-color:#b9d1f3;color:#1d4f95;font-weight:700;font-size:13.5px}',
  '.kv-spin{flex:0 0 auto;width:16px;height:16px;border-radius:50%;border:2.5px solid #b9d1f3;border-top-color:#2b6cc4;animation:kvspin .8s linear infinite}',
  '@keyframes kvspin{to{transform:rotate(360deg)}}',
  '@keyframes kvpulse{0%,100%{transform:translateY(0)}30%{transform:translateY(-4px)}60%{transform:translateY(2px)}}',
  'body.kv-loading #progressWrap,body.kv-loading #floatCard,body.kv-loading #sec-submit,body.kv-loading #resetBtn{display:none!important}',
  'body.kv-loading{padding-bottom:72px}body.kv-loading.kv-failing{padding-bottom:150px}',
  'body.kv-loading .section-status,body.kv-loading .section-credits,body.kv-loading .track-status,body.kv-loading #recogCapLabel,body.kv-loading #freeCapLabel{display:none!important}',   // 불러오는 동안 「미충족 · 0/12학점」 같은 자가 체크 숫자도 감춤
  '#kv-loadbar{position:fixed;left:0;right:0;bottom:0;z-index:902;background:#1f3a5f;color:#fff;display:flex;align-items:center;justify-content:center;gap:10px;padding:14px 16px calc(14px + env(safe-area-inset-bottom));font-family:"Noto Sans KR",sans-serif;font-size:14px;font-weight:700;box-shadow:0 -4px 16px rgba(0,0,0,.12);word-break:keep-all;text-align:center;line-height:1.45}',
  '#kv-loadbar .kv-spin{border-color:rgba(255,255,255,.35);border-top-color:#fff}',
  '#kv-loadbar.kv-poke{animation:kvpulse .45s ease}',
  '#kv-loadbar.kv-fail{background:#fff8ed;color:#7a4b06;border-top:1px solid #f0d9a8;flex-wrap:wrap}',
  '#kv-loadbar button{font-family:inherit;border:0;border-radius:8px;padding:8px 14px;font-size:13px;font-weight:700;cursor:pointer;min-height:40px}',
  '#kv-loadbar .kv-rl{background:#1f3a5f;color:#fff}#kv-loadbar .kv-x{background:#fff;color:#7a4b06;border:1px solid #f0d9a8}',
  '@media (max-width:600px){#kv-loadbar{font-size:13px;padding:12px 12px calc(12px + env(safe-area-inset-bottom))}}',
  '#kv-panel .kv-cards{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
  '#kv-panel .kv-card{border-radius:10px;padding:12px 14px}',
  '#kv-panel .kv-card.ok{background:#edf7f1;border:1px solid #b7e4c7}',
  '#kv-panel .kv-card.pl{background:#fff6ec;border:1px solid #f3cf9c}',
  '#kv-panel .kv-lab{font-size:12px;font-weight:700;color:#3d4a5c}',
  '#kv-panel .kv-num{font-size:26px;font-weight:800;letter-spacing:-.5px;margin-top:2px}',
  '#kv-panel .kv-card.ok .kv-num{color:#2d7a4f}#kv-panel .kv-card.pl .kv-num{color:#b25b00}',
  '#kv-panel .kv-sub{font-size:11.5px;color:#5f6b7a;margin-top:2px;line-height:1.55}',
  '#kv-panel ul.kv-need{margin:6px 0 0;padding-left:16px;font-size:12px;line-height:1.7;color:#7a4b06}',
  /* ★ 2026-12-09 범례 — 팝업 대신 실제 과목 줄과 같은 모양(체크 색 + 배지)으로 보여 준다 */
  '.kv-legend{display:flex;flex-wrap:wrap;gap:6px 14px;margin:12px 0 4px;padding-top:10px;border-top:1px dashed #dde6f0}',
  '.kv-lg{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:#4a5566;line-height:1.4}',
  '.kv-lg .kv-lg-s{display:inline-flex;align-items:center;gap:4px;border-radius:7px;padding:3px 7px 3px 5px;white-space:nowrap}',
  '.kv-lg .kv-lg-c{display:inline-flex;align-items:center;justify-content:center;width:14px;height:14px;border-radius:4px;flex:0 0 auto}',
  '.kv-lg .kv-lg-c svg{width:10px;height:10px}',
  '.kv-lg .kv-tag{margin-left:0!important}',
  '.kv-lg.ok .kv-lg-s{background:#edf7f1}.kv-lg.ok .kv-lg-c{background:#2d7a4f}',
  '.kv-lg.now .kv-lg-s{background:#eaf2fd}.kv-lg.now .kv-lg-c{background:#2b6cc4}',
  '.kv-lg.plan .kv-lg-s{background:#fff6ec}.kv-lg.plan .kv-lg-c{background:#e08a1e}',
  '.kv-lg.over .kv-lg-s{background:#f4f5f7}.kv-lg.over .kv-lg-c{background:#9aa3ae}',
  '#kv-panel .kv-hint{font-size:12px;color:#5f6b7a;line-height:1.6;margin-top:10px}',
  '#kv-bar .kv-lgbtn{background:#fff;color:#1f3a5f;border:1px solid #c9d9ec!important;padding:8px 12px;font-size:12.5px;min-height:40px}',
  '#kv-bar .kv-lgbtn[aria-expanded="true"]{background:#eef5fc}',
  '#kv-lgpop{position:fixed;z-index:901;left:50%;transform:translateX(-50%);bottom:calc(64px + env(safe-area-inset-bottom));width:min(380px,calc(100vw - 20px));box-sizing:border-box;background:#fff;border:1px solid #c9d9ec;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.12);padding:12px 14px;font-family:"Noto Sans KR",sans-serif;word-break:keep-all}',
  '#kv-lgpop .kv-legend{flex-direction:column;gap:8px;margin:0;padding:0;border:0}',
  '#kv-lgpop .kv-lgpop-t{font-size:12.5px;font-weight:700;color:#1f3a5f;margin-bottom:8px}',
  '#kv-panel .kv-btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}',
  '#kv-panel button,#kv-bar button{font-family:inherit;border:none;border-radius:8px;padding:10px 16px;font-size:13px;font-weight:700;cursor:pointer;min-height:44px}',
  '#kv-panel .kv-submit,#kv-bar .kv-submit{background:#1f3a5f;color:#fff}',
  '#kv-panel .kv-req{background:#fff;color:#1f3a5f;border:1px solid #c9d9ec!important;text-decoration:none;display:inline-flex;align-items:center;border-radius:8px;padding:10px 16px;font-size:13px;font-weight:700;min-height:44px;box-sizing:border-box}',
  '#kv-panel .kv-msg{font-size:12.5px;margin-top:8px;line-height:1.6}',
  'body.kv-on #progressWrap,body.kv-on #floatCard,body.kv-on #sec-submit,body.kv-on #resetBtn{display:none!important}',
  'body.kv-on .course-row.readonly-free{display:none!important}',
  'body.kv-on .section-status,body.kv-on .section-credits,body.kv-on .track-status,body.kv-on #recogCapLabel,body.kv-on #freeCapLabel{display:none!important}',
  'body.kv-on .course-row{background:#fff!important;opacity:1!important;pointer-events:auto!important}',
  'body.kv-on .course-row .checkbox{background:#fff!important;border-color:#c3ccd8!important}',
  'body.kv-on .course-row .checkbox svg{display:none!important}',
  'body.kv-on .course-row .auto-tag{display:none!important}',
  'body.kv-on .course-row .course-credit{color:var(--text3)!important;background:var(--surface2)!important}',
  'body.kv-on .course-row.kv-ok .course-credit{color:#2d7a4f!important;background:#d8f0e1!important}',
  'body.kv-on .course-row.kv-ok{background:#edf7f1!important;cursor:default}',
  'body.kv-on .course-row.kv-ok .checkbox{background:#2d7a4f!important;border-color:#2d7a4f!important}',
  'body.kv-on .course-row.kv-now{background:#eaf2fd!important;cursor:default}',
  'body.kv-on .course-row.kv-now .checkbox{background:#2b6cc4!important;border-color:#2b6cc4!important}',
  'body.kv-on .course-row.kv-over{background:#f4f5f7!important;cursor:default}',
  'body.kv-on .course-row.kv-over .checkbox{background:#9aa3ae!important;border-color:#9aa3ae!important}',
  'body.kv-on .course-row.kv-plan{background:#fff6ec!important}',
  'body.kv-on .course-row.kv-plan .checkbox{background:#e08a1e!important;border-color:#e08a1e!important}',
  'body.kv-on .course-row.kv-ok .checkbox svg,body.kv-on .course-row.kv-now .checkbox svg,body.kv-on .course-row.kv-over .checkbox svg,body.kv-on .course-row.kv-plan .checkbox svg{display:block!important}',
  'body.kv-on .kv-tag{display:inline-block;font-size:10.5px;font-weight:700;border-radius:99px;padding:1px 8px;margin-left:6px;vertical-align:1px;white-space:nowrap}',
  '.kv-tag.ok{background:#d8f0e1;color:#1f6b40}.kv-tag.now{background:#d9e7fb;color:#1d4f95}.kv-tag.over{background:#e3e6ea;color:#4a5563}.kv-tag.plan{background:#fde3c3;color:#8a4a00}.kv-tag.lock{background:none;color:#2d7a4f;padding:0;margin-left:4px}',
  'body.kv-on .kv-sec{font-size:11.5px;font-weight:700;color:#1f3a5f;background:#eef5fc;border-radius:99px;padding:3px 10px;white-space:nowrap}',
  'body.kv-on .kv-sec.done{background:#d8f0e1;color:#1f6b40}',
  '#kv-bar{position:fixed;left:0;right:0;bottom:0;z-index:900;background:#fff;border-top:1px solid #c9d9ec;box-shadow:0 -4px 16px rgba(0,0,0,.06);display:flex;align-items:center;justify-content:center;gap:12px;padding:8px 12px calc(8px + env(safe-area-inset-bottom));font-family:"Noto Sans KR",sans-serif}',
  '#kv-bar .kv-bar-t{font-size:13px;color:#1f3a5f;font-weight:700}',
  'body.kv-on{padding-bottom:72px}',
  'body.kv-on .kv-sec .kv-s{display:none}',
  '@media (max-width:600px){#kv-panel .kv-cards{grid-template-columns:1fr}#kv-panel .kv-num{font-size:22px}#kv-panel{padding:0 10px}body.kv-on .kv-sec{font-size:10.5px;padding:2px 7px}body.kv-on .kv-sec .kv-l{display:none}body.kv-on .section-title{white-space:normal;overflow:visible;min-width:0;line-height:1.3;word-break:keep-all}body.kv-on .kv-sec{flex-shrink:0}body.kv-on .kv-sec .kv-s{display:inline}#kv-bar .kv-bar-t{font-size:12px}#kv-bar{gap:8px}#kv-bar .kv-lgbtn{padding:8px 10px}.kv-legend{gap:6px 10px}.kv-lg{font-size:11.5px}}',
  '@media print{#kv-bar,#kv-loadbar,#kv-lgpop,#kv-panel .kv-btns{display:none!important}}'
].join('\n');

function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }

function myView(dept) {
  if (!FREE_DATA[dept]) return;
  var start = function () {
    var auth = null, a2 = null;
    try { auth = JSON.parse(localStorage.getItem('kistar_auth') || 'null'); } catch (e) {}
    try { a2 = JSON.parse(localStorage.getItem('kistar_auth_url2') || 'null'); } catch (e) {}
    var q = new URLSearchParams(location.search);
    var pv = (q.get('kvpreview') || '').replace(/[^0-9]/g, '');
    var tok = a2 && String(a2.birth || '');
    var isPreview = !!(pv && a2 && a2.isAdmin && /^\d{24}$/.test(tok) && (!a2.tokenExp || Date.now() < a2.tokenExp));
    if (pv && !isPreview) { _panel(dept).appendChild(el('div', 'kv-note kv-warn', '관리자 미리보기는 데이터허브 대문에서 관리자 로그인한 뒤 이수현황 화면에서 열어 주세요.')); return; }
    var sid = isPreview ? pv : (auth && auth.studentId ? String(auth.studentId) : '');
    if (!sid || (auth && (auth.isStaff || auth.isAdmin) && !isPreview)) return;           // 직원·관리자 일반 보기 — 손대지 않음
    if (!isPreview && !KV.OPEN && KV.TESTERS.indexOf(sid) < 0) return;                    // 공개 전
    // 남의 학과 화면 — 소속변경 학생은 시트 학과가 이 화면일 수 있어 불러는 보되, 아니면 조용히 아무것도 안 그린다
    var otherDept = !isPreview && !!(auth && auth.dept && DEPT_KEY[auth.dept] && DEPT_KEY[auth.dept] !== dept);
    var birth = '';
    if (!isPreview) {
      birth = String((auth && (auth.birth || auth.birthDate)) || '').replace(/[^0-9]/g, '');
      if (birth.length !== 8 && a2 && String(a2.studentId) === sid) birth = String(a2.birth || '').replace(/[^0-9]/g, '');
      if (birth.length !== 8) {
        if (otherDept) return;
        var n = el('div', 'kv-note', '');
        n.appendChild(document.createTextNode('사업단이 성적으로 확인한 이수 내역을 보려면 '));
        var b = el('b', '', '학번·생년월일로 다시 로그인'); b.style.whiteSpace = 'nowrap';   /* ★ 9차③ — 이 문구는 한 줄로(가운데점 앞뒤에서 줄이 갈리지 않게) */ n.appendChild(b);
        n.appendChild(document.createTextNode('해 주세요. (데이터허브에서 바로 넘어오면 생년월일 확인이 없어 보이지 않습니다)'));
        _panel(dept).appendChild(n); return;
      }
    }
    var params = isPreview
      ? { action: 'getStudyViewAdmin', studentId: sid, reqId: a2.studentId, reqBirth: tok }
      : { action: 'getMyCourses', studentId: sid, birthDate: birth };
    var box = _panel(dept);
    var wait = el('div', 'kv-note kv-load'); wait.appendChild(el('span', 'kv-spin'));
    var waitT = el('span', '', '사업단 확인 이수 내역을 불러오는 중입니다… 잠시만 기다려 주세요'); wait.appendChild(waitT);
    box.appendChild(wait);
    var lbar = null, lbarT = null, slowT = null, pokeT = null, baseTxt = '사업단 확인 이수 내역을 불러오는 중… 잠시만 기다려 주세요';
    if (otherDept) { box.style.display = 'none'; }
    else {
      // ★ 2026-12-09 — 스크롤 위치와 상관없이 보이게 하단에 고정 표시 · 예전 0/36 카드는 숨김
      document.body.classList.add('kv-loading');
      lbar = el('div'); lbar.id = 'kv-loadbar'; lbar.setAttribute('role', 'status');
      lbar.appendChild(el('span', 'kv-spin')); lbarT = el('span', '', '사업단 확인 이수 내역을 불러오는 중… 잠시만 기다려 주세요'); lbar.appendChild(lbarT);
      document.body.appendChild(lbar);
      slowT = setTimeout(function () {             // 8초 넘으면 멈춘 게 아니라는 걸 알린다
        baseTxt = '조금 더 걸리고 있습니다… 화면을 닫지 말고 기다려 주세요';
        if (lbarT) lbarT.textContent = baseTxt; waitT.textContent = baseTxt;
      }, 8000);
    }
    // 실패 — 하단 바를 안내로 바꾸고(새로고침 · 닫기), 닫으면 예전 직접 체크 화면으로 돌아간다
    var failBar = function (text) {
      if (!lbar) { document.body.classList.remove('kv-loading'); return; }
      while (lbar.firstChild) lbar.removeChild(lbar.firstChild);
      lbar.className = 'kv-fail'; document.body.classList.add('kv-failing');
      lbar.appendChild(el('span', '', text));
      var rl = el('button', 'kv-rl', '새로고침'); rl.type = 'button'; rl.addEventListener('click', function () { location.reload(); });
      var x = el('button', 'kv-x', '닫기'); x.type = 'button';
      x.addEventListener('click', function () { if (lbar.parentNode) lbar.parentNode.removeChild(lbar); lbar = null; document.body.classList.remove('kv-loading', 'kv-failing'); });
      lbar.appendChild(rl); lbar.appendChild(x);
    };
    var endLoad = function () {                     // 성공·안내 화면 — 하단 표시를 걷는다 (kv-on 이면 예전 카드는 계속 숨김)
      clearTimeout(slowT);
      if (lbar && lbar.parentNode) lbar.parentNode.removeChild(lbar); lbar = null;
      document.body.classList.remove('kv-loading');
    };
    // 불러오는 동안 과목 클릭을 막는다 — 덧입히기 전에 누른 직접 체크가 저장됐다가 화면에서 사라져 보이는 것 방지 (점검팀 ③)
    var loading = true;
    var blocker = function (ev) {
      if (!loading || !ev.isTrusted) return;          // 화면 코드가 부르는 click()(직접 체크 복원)은 그대로 둔다
      var row = ev.target && ev.target.closest && ev.target.closest('.course-row');
      if (!row) return;
      ev.stopPropagation(); ev.preventDefault();
      if (lbar && lbarT && lbar.className !== 'kv-fail') {   // ★ 2026-12-09 눌렀을 때 반응 — 아직 불러오는 중임을 알린다
        lbarT.textContent = '아직 불러오는 중입니다 — 다 불러온 뒤에 과목을 눌러 주세요';
        lbar.classList.remove('kv-poke'); void lbar.offsetWidth; lbar.classList.add('kv-poke');
        clearTimeout(pokeT);
        pokeT = setTimeout(function () { if (lbarT && lbar && lbar.className !== 'kv-fail') lbarT.textContent = baseTxt; }, 2500);
      }
    };
    document.addEventListener('click', blocker, true);
    var release = function () { loading = false; document.removeEventListener('click', blocker, true); };
    _jsonp(params, 25000).then(function (r) {
      box.removeChild(wait);
      if (!r || r.status !== 'ok') {
        release(); clearTimeout(slowT);
        var m = (r && r.message) || '이수 내역을 불러오지 못했습니다. 잠시 후 새로고침해 주세요.';
        if (!otherDept) { box.appendChild(el('div', 'kv-note kv-warn', m + ' (아래 「닫기」를 누르면 직접 체크 화면으로 돌아갑니다)')); failBar(m); }
        return;
      }
      // 직접 체크 복원(restoreState · 0.1초)이 끝난 뒤 덧입힌다
      setTimeout(function () {
        try { _render(dept, r, { preview: isPreview, sid: sid, birth: birth, otherDept: otherDept }); }
        catch (eR) {                               // 그리다 멈추면 반쯤 그린 화면을 걷고 예전 직접 체크 화면으로
          try { console.warn('[KV] 그리기 오류', eR); } catch (e2) {}
          try {
            document.body.classList.remove('kv-on');
            ['kv-bar', 'kv-lgpop'].forEach(function (id) { var x = document.getElementById(id); if (x && x.parentNode) x.parentNode.removeChild(x); });
            document.querySelectorAll('.kv-tag,.kv-sec,#kv-freenote').forEach(function (x) { if (x.parentNode) x.parentNode.removeChild(x); });
            document.querySelectorAll('.course-row.kv-ok,.course-row.kv-now,.course-row.kv-over,.course-row.kv-plan').forEach(function (x) { x.classList.remove('kv-ok', 'kv-now', 'kv-over', 'kv-plan'); });
            while (box.firstChild) box.removeChild(box.firstChild);
            box.appendChild(el('div', 'kv-note kv-warn', '사업단 확인 이수 내역을 표시하지 못했습니다. 잠시 후 새로고침해 주세요. 아래는 직접 체크 화면입니다.'));
          } catch (e3) {}
        }
        finally { release(); endLoad(); }
      }, 400);
    }).catch(function () {
      release(); clearTimeout(slowT);
      if (wait.parentNode) box.removeChild(wait);
      if (otherDept) return;
      box.appendChild(el('div', 'kv-note kv-warn', '사업단 확인 이수 내역을 불러오지 못했습니다. 잠시 후 새로고침해 주세요. (아래 「닫기」를 누르면 직접 체크 화면으로 돌아갑니다)'));
      failBar('사업단 확인 이수 내역을 불러오지 못했습니다. 잠시 후 새로고침해 주세요.');
    });
  };
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
}

function _panel(dept) {
  var p = document.getElementById('kv-panel');
  if (p) return p;
  if (!document.getElementById('kv-css')) { var st = el('style'); st.id = 'kv-css'; st.textContent = CSS; document.head.appendChild(st); }
  p = el('div'); p.id = 'kv-panel';
  var s1 = document.getElementById('sec1');
  var anchor = (s1 && s1.parentNode) ? s1 : null;
  // 이수 체계도 패널 뒤 · 전공트랙 앞에 놓는다
  if (anchor) anchor.parentNode.insertBefore(p, anchor); else document.body.insertBefore(p, document.body.firstChild);
  return p;
}

function _render(dept, r, ctx) {
  var box = _panel(dept);
  var rec = r.record;
  var head = el('div', 'kv-note');
  if (ctx.preview) { head.className = 'kv-note kv-warn'; head.textContent = '관리자 미리보기 — ' + (r.name || '') + ' (' + r.sid + ') 학생이 보는 화면입니다. 계획 제출은 막혀 있습니다.'; box.appendChild(head); }
  if (r.test) box.appendChild(el('div', 'kv-note kv-warn', '테스트 계정 — 실제 학생 1명의 과목 구성을 빌려 보여 줍니다 (이름·학번 없음).'));

  var recKey = rec && rec.dept ? DEPT_KEY[rec.dept] : '';
  if (ctx.otherDept) {                       // 로그인 학과가 다른 화면 — 시트 학과가 바로 이 화면일 때만 그린다
    if (!rec || !rec.confirmed || recKey !== dept) { box.parentNode && box.parentNode.removeChild(box); return; }
    box.style.display = '';
  }
  if (!rec || !rec.confirmed) {
    box.appendChild(el('div', 'kv-note', '아직 사업단 확인 전입니다 — 성적이 반영되면 여기에 「사업단 확인」 과목이 표시됩니다. 지금은 아래에서 직접 체크해 보세요.'));
    return;
  }
  if (recKey && recKey !== dept) {           // 소속변경 — 사업단은 바뀐 학과 기준으로 판정한다
    var mv0 = el('div', 'kv-note kv-warn', '사업단 확인 내역은 ' + rec.dept + ' 기준입니다 (소속변경). ');
    var lk = el('a', '', rec.dept + ' 체크리스트에서 보기 →'); lk.href = FILE[recKey] + (ctx.preview ? '?kvpreview=' + encodeURIComponent(r.sid) : '');
    lk.style.fontWeight = '700'; mv0.appendChild(lk);
    box.appendChild(mv0);
    return;
  }
  var rm = _rowMap(dept, document);
  var conf = judge(dept, rec.codes);
  var sheetOk = conf.total === Number(rec.total) &&
    ['track','joint','industry','free','recog'].every(function (k) { return conf.area[k] === Number(rec.area[k]); }) &&
    ['socha','gongjeong','sojai','packaging'].every(function (t) { return (conf.tracks[t] ? 'O' : 'X') === String(rec.tracks[t]); }) &&
    (conf.ai ? '이수' : '미이수') === String(rec.required);
  if (rm.bad || !sheetOk) {
    try { console.warn('[KV] 표시 중단', rm.bad || 'sheet mismatch', conf, rec); } catch (e) {}
    box.appendChild(el('div', 'kv-note kv-warn', '사업단 확인 내역을 표시하는 중 확인할 것이 생겨 잠시 표시를 멈췄습니다. 담당자가 확인 중이며, 아래는 직접 체크 화면입니다.'));
    _reqLink(box, r);
    return;
  }
  var map = rm.map;
  // 칸 상태 — 사업단 확인(V) > 이번 학기 수강 중(X) > 계획
  var okCell = {}, nowCell = {};
  Object.keys(conf.state).forEach(function (id) { okCell[id] = conf.state[id]; });
  var nowCodes = (rec.wish || []).filter(function (c) { return COURSE_CODE_MAPS[dept][c]; });
  nowCodes.forEach(function (c) { _cellOfInfo(dept, COURSE_CODE_MAPS[dept][c]).forEach(function (id) { if (!okCell[id] && id !== '__bad') nowCell[id] = 1; }); });
  var planKey = 'kistar_plan_' + dept + '_' + r.sid;
  var plan = {};
  try {
    var saved = null;                                         // 7차 — 로컬 값이 깨져도 서버 계획 복원은 그대로 하게 따로 감싼다
    if (!ctx.preview) { try { saved = JSON.parse(localStorage.getItem(planKey) || 'null'); } catch (eJ) { saved = null; } }
    // 5차 — 이 기기의 계획은 「같은 서버 제출본 위에서 고친 것」일 때만 쓴다. 다른 기기에서 새로 제출했으면 서버 것을 쓴다
    var lpDate = (r.lastPlan && r.lastPlan.date) ? String(r.lastPlan.date) : '';
    var src = (saved && saved.cells && String(saved.base || '') === lpDate) ? saved.cells : null;
    if (!src && r.lastPlan && r.lastPlan.codes) {           // 제출한 계획을 다시 칸으로
      src = []; r.lastPlan.codes.forEach(function (c) { var i = COURSE_CODE_MAPS[dept][c]; if (i) src = src.concat(_cellOfInfo(dept, i)); });
    }
    (src || []).forEach(function (id) { if (map[id] && !okCell[id] && !nowCell[id]) plan[id] = 1; });
  } catch (e) {}

  document.body.classList.add('kv-on');
  // 섹션 머리 학점 칸
  var SEC = [['sec1','track',12],['sec2','joint',6],['sec4','industry',6],['sec5','free',6],['sec3','recog',6]];
  SEC.forEach(function (s) {
    var hd = document.querySelector('#' + s[0] + ' .section-right');
    if (hd && !hd.querySelector('.kv-sec')) { var sp = el('span', 'kv-sec'); sp.id = 'kv-sec-' + s[1]; hd.insertBefore(sp, hd.querySelector('.collapse-icon')); }
  });

  // 위 요약
  var cards = el('div', 'kv-cards');
  var c1 = el('div', 'kv-card ok'); c1.appendChild(el('div', 'kv-lab', '사업단 확인'));
  c1.appendChild(el('div', 'kv-num', rec.total + ' / 36'));
  c1.appendChild(el('div', 'kv-sub', '성적으로 확인한 학점' + (rec.updated ? ' · ' + rec.updated + ' 기준' : '') + ' · 바꿀 수 없음'));
  var c2 = el('div', 'kv-card pl'); c2.appendChild(el('div', 'kv-lab', '계획 포함 (수강 중 + 내 계획)'));
  var n2 = el('div', 'kv-num', ''); c2.appendChild(n2);
  var needWrap = el('div', 'kv-sub'); c2.appendChild(needWrap);
  cards.appendChild(c1); cards.appendChild(c2);
  var wrapBox = el('div', 'kv-box');
  wrapBox.appendChild(cards);
  wrapBox.appendChild(_legend());
  wrapBox.appendChild(el('div', 'kv-hint', '남은 과목을 누르면 「계획」으로 체크됩니다(이 기기에 저장 · 학점 인정과는 무관). 사업단에 알리고 싶을 때만 「이수 계획 제출」을 눌러 주세요.'));
  var btns = el('div', 'kv-btns');
  var sb = el('button', 'kv-submit', '이수 계획 제출'); sb.type = 'button';
  btns.appendChild(sb);
  _reqLink(btns, r);
  wrapBox.appendChild(btns);
  var msg = el('div', 'kv-msg'); wrapBox.appendChild(msg);
  box.appendChild(wrapBox);

  var bar = el('div'); bar.id = 'kv-bar';
  var bt = el('span', 'kv-bar-t', ''); bar.appendChild(bt);
  var lb = el('button', 'kv-lgbtn', '색 안내'); lb.type = 'button'; lb.setAttribute('aria-expanded', 'false'); bar.appendChild(lb);
  var pop = el('div'); pop.id = 'kv-lgpop'; pop.style.display = 'none';
  pop.appendChild(el('div', 'kv-lgpop-t', '과목 줄 색의 뜻'));
  pop.appendChild(_legend());
  document.body.appendChild(pop);
  var setPop = function (on) {
    if (on) pop.style.bottom = 'calc(' + (bar.offsetHeight + 8) + 'px + env(safe-area-inset-bottom))';   // 하단 바 높이에 맞춰 띄움(바가 두 줄이 돼도 안 겹침)
    pop.style.display = on ? '' : 'none'; lb.setAttribute('aria-expanded', on ? 'true' : 'false');
  };
  lb.addEventListener('click', function (ev) { ev.stopPropagation(); setPop(pop.style.display === 'none'); });
  // 캡처 단계 — 과목 줄을 눌러도(계획 체크 처리기가 전파를 멈춰도) 닫힌다
  document.addEventListener('click', function (ev) { if (pop.style.display !== 'none' && !pop.contains(ev.target) && ev.target !== lb) setPop(false); }, true);
  var sb2 = el('button', 'kv-submit', '이수 계획 제출'); sb2.type = 'button'; bar.appendChild(sb2);
  document.body.appendChild(bar);
  if (r.lastPlan && r.lastPlan.date) msg.textContent = '마지막 제출: ' + r.lastPlan.date;

  var paint = function () {
    var proCodes = rec.codes.concat(nowCodes);
    Object.keys(plan).forEach(function (id) { var cs = codesOf(dept, id); if (cs.length) proCodes.push(cs[0]); });
    var pro = judge(dept, proCodes);
    // ★ 2027-01-01 수강 중·계획 과목이 실제로 학점을 늘리는지 하나씩 더해 본다.
    //   pro 는 처음부터 다시 배정하므로, 이미 확인된 과목을 밀어내고 자리를 차지한 과목은 합계가 그대로인데도 'checked' 로 나온다 (예: 학부인정 6학점이 찬 뒤의 공학수학Ⅱ)
    var gain = {}, acc = rec.codes.slice(), accT = conf.total;
    var byPro = function (x, y) { return (pro.state[x] === 'taken' ? 1 : 0) - (pro.state[y] === 'taken' ? 1 : 0); };
    Object.keys(nowCell).filter(function (id) { return !okCell[id]; }).sort(byPro).concat(Object.keys(plan).sort(byPro)).forEach(function (id) {
      var cs = codesOf(dept, id); if (!cs.length) return;
      acc.push(cs[0]); var t = judge(dept, acc).total; gain[id] = t - accT; accT = t;
    });
    Object.keys(map).forEach(function (id) {
      var row = map[id];
      row.classList.remove('kv-ok', 'kv-now', 'kv-over', 'kv-plan'); row.removeAttribute('data-kv-area');
      row.querySelectorAll('.kv-tag').forEach(function (e) { e.remove(); });
      var nm = row.querySelector('.course-name');
      var tagOf = function (cls, t) { var s = el('span', 'kv-tag ' + cls, t); nm.appendChild(s); };
      var o = okCell[id];
      if (o === 'checked' || o === 'auto-free') {
        var toFree = (o === 'auto-free' || conf.gdFree[id]);
        row.classList.add('kv-ok'); row.setAttribute('data-kv-area', toFree ? 'free' : '');
        tagOf('ok', toFree ? '사업단 확인 · 자유이수 반영' : '사업단 확인'); tagOf('lock', '🔒');
        var proFree = (pro.state[id] === 'auto-free' || pro.gdFree[id]);
        if (proFree && !toFree) tagOf('plan', '수강 중·계획까지 더하면 자유이수로 계산');
      } else if (o === 'taken') {
        row.classList.add('kv-over'); tagOf('over', '이수 · 학점 미반영 (' + (conf.why[id] || '상한 초과') + ')');
        // 계획을 더하면 반영될 수 있는 경우 (예: AI반도체개론을 계획하면 넘친 공동운영 실습이 자유이수로 반영) — 점검팀 ③
        if (pro.state[id] === 'checked' || pro.state[id] === 'auto-free')
          tagOf('plan', (pro.gdFree[id] || pro.state[id] === 'auto-free') ? '계획대로면 자유이수로 반영' : '계획대로면 학점 반영');
      } else if (nowCell[id]) {
        row.classList.add('kv-now');
        tagOf('now', '수강 중' + (gain[id] === 0 ? ' · 학점 미반영 예정' : ((pro.state[id] === 'auto-free' || pro.gdFree[id]) ? ' · 자유이수로 반영 예정' : '')));
      } else if (plan[id]) {
        row.classList.add('kv-plan');
        tagOf('plan', '계획' + (gain[id] === 0 ? ' · 학점 미반영 (' + (pro.why[id] || '상한 초과') + ')' : ((pro.state[id] === 'auto-free' || pro.gdFree[id]) ? ' · 자유이수로 반영' : '')));
      }
    });
    // 자유이수 칸 위 안내 — 다른 영역에서 자유이수로 넘어온 과목(공동운영 초과 실습·패키징·반도체재료)
    var fsb = document.querySelector('#sec5 .section-body');
    if (fsb) {
      var fn = document.getElementById('kv-freenote');
      if (!fn) { fn = el('div', 'kv-note'); fn.id = 'kv-freenote'; fn.style.margin = '8px 12px'; fsb.insertBefore(fn, fsb.firstChild); }
      var mv = function (res, ids) { return ids.filter(function (id) { return res.state[id] === 'auto-free' || res.gdFree[id]; }); };
      var cn = function (id) { return (cells(dept).filter(function (c) { return c.id === id; })[0] || {}).name; };
      var a1 = mv(conf, Object.keys(map)).map(cn);
      var a2 = mv(pro, Object.keys(map)).filter(function (id) { return !(conf.state[id] === 'auto-free' || conf.gdFree[id]) && gain[id] !== 0; }).map(cn);
      fn.textContent = (a1.length ? '다른 영역에서 자유이수로 넘어와 인정된 과목: ' + a1.join(', ') + '. ' : '') +
                       (a2.length ? '수강 중·계획까지 더하면 자유이수로 계산될 과목: ' + a2.join(', ') + '.' : '');
      fn.style.display = (a1.length || a2.length) ? '' : 'none';
    }
    var setSec = function (k, max, okFlag) {
      var sp = document.getElementById('kv-sec-' + k); if (!sp) return;
      while (sp.firstChild) sp.removeChild(sp.firstChild);
      sp.appendChild(el('span', 'kv-l', '확인 ' + Number(rec.area[k]) + ' · 계획 포함 ' + pro.area[k] + ' / ' + max + (okFlag ? ' ✓' : '')));
      sp.appendChild(el('span', 'kv-s', Number(rec.area[k]) + '→' + pro.area[k] + '/' + max + (okFlag ? '✓' : '')));   // 휴대폰 — 제목이 잘리지 않게 짧게
      sp.classList.toggle('done', !!okFlag);
    };
    setSec('track', 12, pro.ok.track); setSec('joint', 6, pro.ok.joint); setSec('industry', 6, pro.ok.industry);
    setSec('free', 6, pro.ok.free); setSec('recog', 6, pro.ok.recog);
    n2.textContent = pro.total + ' / 36';
    while (needWrap.firstChild) needWrap.removeChild(needWrap.firstChild);
    var nd = needs(pro);
    if (!nd.length && pro.total >= 36) needWrap.appendChild(el('div', '', '계획대로 이수하면 36학점 요건을 채웁니다.'));
    else {
      needWrap.appendChild(el('div', '', '더 필요한 것' + (pro.total < 36 ? ' (' + (36 - pro.total) + '학점 부족)' : '')));
      var ul = el('ul', 'kv-need'); nd.forEach(function (t) { ul.appendChild(el('li', '', t)); }); needWrap.appendChild(ul);
    }
    bt.textContent = '확인 ' + rec.total + ' · 계획 포함 ' + pro.total + ' / 36';
    // ★ 2026-12-07 — 제출 버튼은 계획을 1개 이상 체크했을 때만 보인다 (둘러보기만 하는 학생은 누를 일이 없게)
    var hasPlan = Object.keys(plan).length > 0;
    sb.style.display = hasPlan ? '' : 'none'; sb2.style.display = hasPlan ? '' : 'none';
    try { if (!ctx.preview) localStorage.setItem(planKey, JSON.stringify({ cells: Object.keys(plan), at: Date.now(), base: (r.lastPlan && r.lastPlan.date) ? String(r.lastPlan.date) : '' })); } catch (e) {}
    return { pro: pro, nd: nd, proCodes: proCodes };
  };
  var last = paint();

  // 클릭 — 체크리스트 원래 동작(직접 체크·저장)은 막고 계획만 바꾼다
  var byRow = new Map(); Object.keys(map).forEach(function (id) { byRow.set(map[id], id); });
  document.addEventListener('click', function (ev) {
    if (!document.body.classList.contains('kv-on') || !ev.isTrusted) return;
    var row = ev.target && ev.target.closest && ev.target.closest('.course-row');
    if (!row) return;
    ev.stopPropagation(); ev.preventDefault();
    var id = byRow.get(row);
    if (!id || okCell[id] || nowCell[id]) return;
    if (plan[id]) delete plan[id];
    else if (Object.keys(plan).length >= 40) { msg.textContent = '계획은 40과목까지 체크할 수 있습니다.'; return; }
    else plan[id] = 1;
    last = paint();
  }, true);

  var submit = function () {
    if (ctx.preview) { msg.textContent = '관리자 미리보기에서는 제출하지 않습니다.'; return; }
    var codes = Object.keys(plan).map(function (id) { return codesOf(dept, id)[0]; }).filter(Boolean);
    var names = Object.keys(plan).map(function (id) { return (cells(dept).filter(function (c) { return c.id === id; })[0] || {}).name; }).join(', ');
    if (!codes.length && !confirm('계획한 과목이 없습니다. 빈 계획으로 제출할까요?')) return;
    sb.disabled = sb2.disabled = true; msg.textContent = '제출하는 중…';
    _jsonp({ action: 'submitStudyPlan', studentId: ctx.sid, birthDate: ctx.birth, plan: codes.join('|'),
             names: names.slice(0, 600), total: last.pro.total, need: last.nd.join(' / ').slice(0, 600) }, 30000)
      .then(function (res) {
        sb.disabled = sb2.disabled = false;
        if (res && res.status === 'ok') {
          // 6차 — 방금 낸 제출을 이 기기 계획의 기준(base)으로 삼는다 (제출 뒤 더 고치고 새로고침해도 유지)
          r.lastPlan = { date: String(res.date || ''), codes: codes };
          try { last = paint(); } catch (eP) {}
          msg.textContent = '✅ 이수 계획을 제출했습니다 (' + res.date + ' · ' + res.count + '과목). 상담 때 이 계획을 함께 봅니다.';
        }
        else msg.textContent = '⚠ 제출하지 못했습니다 — ' + ((res && res.message) || '다시 눌러 주세요.');
      }).catch(function () { sb.disabled = sb2.disabled = false; msg.textContent = '⚠ 응답이 없어 제출 여부를 확인하지 못했습니다. 잠시 후 다시 눌러 주세요.'; });
  };
  sb.addEventListener('click', submit); sb2.addEventListener('click', function () { submit(); try { box.scrollIntoView({ behavior: 'smooth' }); } catch (e) {} });
  // ★ 2026-12-09 첫 화면 안내 팝업(_notice)은 띄우지 않는다 — 범례가 위 요약 상자와 하단 「색 안내」에 늘 있다
}

/* ★ 2026-12-09 범례 — 실제 과목 줄의 체크 색·배지와 똑같이 그린다 */
function _legend() {
  var lg = el('div', 'kv-legend');
  [['ok', '사업단 확인', true, '성적으로 확인 · 바꿀 수 없음'],
   ['now', '수강 중', false, '이번 학기 · 성적 나오면 초록으로'],
   ['plan', '계획', false, '내가 체크 · 다시 누르면 해제'],
   ['over', '이수 · 학점 미반영', false, '영역 상한 초과 등']].forEach(function (x) {
    var it = el('span', 'kv-lg ' + x[0]);
    var smp = el('span', 'kv-lg-s');
    var cb = el('span', 'kv-lg-c');
    cb.innerHTML = '<svg viewBox="0 0 12 12" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.2l2.3 2.3 4.7-4.9"/></svg>';
    smp.appendChild(cb);
    smp.appendChild(el('span', 'kv-tag ' + x[0], x[1]));
    if (x[2]) smp.appendChild(el('span', 'kv-tag lock', '🔒'));
    it.appendChild(smp);
    it.appendChild(el('span', '', x[3]));
    lg.appendChild(it);
  });
  return lg;
}

/* (2026-12-09부터 쓰지 않음) ★ 2026-12-07 이수 내역 공개 안내 — 학생에게 한 번만 띄운다 (「확인」 누르면 이 기기에서 다시 안 뜸) */
function _notice() {
  var K = 'kv_notice_20261207';
  try { if (localStorage.getItem(K)) return; } catch (e) { return; }
  if (document.getElementById('kv-notice')) return;
  var bg = el('div'); bg.id = 'kv-notice';
  bg.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(20,24,32,.45);display:flex;align-items:center;justify-content:center;padding:16px;font-family:"Malgun Gothic","Apple SD Gothic Neo",sans-serif';
  var bx = el('div');
  bx.style.cssText = 'background:#fff;border-radius:14px;max-width:420px;width:100%;padding:22px 20px 18px;box-shadow:0 10px 30px rgba(0,0,0,.2);color:#24303f;word-break:keep-all;line-height:1.6;max-height:90vh;overflow:auto';
  var h = el('div', '', '체크리스트에 사업단 확인 이수 내역이 표시됩니다'); h.style.cssText = 'font-weight:700;font-size:16px;margin-bottom:12px;color:#1f3a5f';
  bx.appendChild(h);
  [['#2d7a4f', '초록', '사업단이 성적으로 확인한 이수 과목 (잠금 · 바꿀 수 없음)'],
   ['#2b6cc4', '파랑', '이번 학기 수강 중인 과목 — 성적이 확정되면 초록으로 바뀝니다'],
   ['#e08a1e', '주황', '내 계획 — 남은 과목을 눌러 체크'],
   ['#9aa3ae', '회색', '이수했지만 학점에 들어가지 않는 과목 (영역별 상한 초과 등)']].forEach(function (x) {
    var row = el('div'); row.style.cssText = 'display:flex;gap:8px;align-items:flex-start;font-size:13.5px;margin:6px 0';
    var dot = el('span'); dot.style.cssText = 'flex:0 0 auto;width:14px;height:14px;border-radius:3px;margin-top:4px;background:' + x[0];
    var t = el('span'); var b = el('b', '', x[1] + ' '); t.appendChild(b); t.appendChild(document.createTextNode(x[2]));
    row.appendChild(dot); row.appendChild(t); bx.appendChild(row);
  });
  var p1 = el('div', '', '남은 과목은 눌러서 계획으로 체크해 볼 수 있습니다. 체크한 계획은 이 기기에 저장되며, 사업단에 알리고 싶을 때만 「이수 계획 제출」을 누르면 됩니다.');
  p1.style.cssText = 'font-size:13px;color:#4a5566;margin-top:12px';
  bx.appendChild(p1);
  var ok = el('button', '', '확인했습니다'); ok.type = 'button';
  ok.style.cssText = 'margin-top:16px;width:100%;padding:11px;border:0;border-radius:9px;background:#1f3a5f;color:#fff;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit';
  ok.addEventListener('click', function () { try { localStorage.setItem(K, '1'); } catch (e) {} bg.remove(); });
  bx.appendChild(ok); bg.appendChild(bx); document.body.appendChild(bg);
}

function _reqLink(parent, r) {
  return;   // ★ 2026-12-07 선생님 결정 — 「확인 요청」 링크는 학생 화면에서 뺀다(폼·알림은 남겨 둠). 학생은 계획 제출만, 확인은 데이터허브 이수계획 탭에서
  if (!r.formUrl || String(r.formUrl).indexOf('https://docs.google.com/forms/') !== 0) return;   // 구글폼 주소만 (점검팀 ④)
  if (/[?&]kvpreview=/.test(location.search)) return;   // 8차 — 관리자 미리보기에서는 학생 이름으로 미리 채운 확인 요청 링크를 보이지 않는다
  var auth = null; try { auth = JSON.parse(localStorage.getItem('kistar_auth') || 'null'); } catch (e) {}
  var u = String(r.formUrl).replace('__SID__', encodeURIComponent(r.sid || ''))
    .replace('__NAME__', encodeURIComponent(r.name || ''))
    .replace('__DEPT__', encodeURIComponent((r.record && r.record.dept) || (auth && auth.dept) || ''));
  var a = el('a', 'kv-req', '들었는데 안 보여요 · 확인 요청'); a.href = u; a.target = '_blank'; a.rel = 'noopener';
  parent.appendChild(a);
}

G.KISTAR_COURSE.myView = myView;
G.KISTAR_COURSE._rowMap = _rowMap;
G.KISTAR_COURSE.KV = KV;
})(typeof window !== 'undefined' ? window : this);
