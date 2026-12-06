/* pg_rules.js — 과정별 충족 판정 공용 코드 (★ 2026-10-28 T130)
 *  admin_progress.html(이수 현황) · admin_cert.html(과정 이수 처리)이 함께 불러온다.
 *  판정 규칙을 바꿀 때는 이 파일 한 곳만 고친다.
 *  d 필요 값: dk(학과 키) · tk(이수 과목 코드) · wish(이번 학기 수강 과목) · ar.학부 · tot · crs[{c,s}]
 */

// 학과별 과목표 (체크리스트와 같은 분류)
const CAT = {"mseng": [{"codes":["KISE302","KMSE330"], "name": "AI반도체개론", "ui": "AI반도체개론", "area": "전공필수", "grp": "전공필수"}, {"codes": ["KISE404"], "name": "고급AI반도체소자", "ui": "고급AI반도체소자", "area": "[1] 전공트랙", "grp": "소자"}, {"codes": ["KECE462"], "name": "ASIC설계(영강)", "ui": "ASIC설계", "area": "[1] 전공트랙", "grp": "소자"}, {"codes": ["PHYS466"], "name": "인공지능물리학(영강)", "ui": "인공지능물리학", "area": "[1] 전공트랙", "grp": "소자"}, {"codes": ["KISE402"], "name": "고급AI반도체공정및응용", "ui": "고급AI반도체공정및응용", "area": "[1] 전공트랙", "grp": "공정"}, {"codes": ["KECE493"], "name": "반도체프로세스(영강)", "ui": "반도체프로세스", "area": "[1] 전공트랙", "grp": "공정"}, {"codes": ["KECE496"], "name": "디지털집적회로", "ui": "디지털집적회로", "area": "[1] 전공트랙", "grp": "공정"}, {"codes": ["KISE304"], "name": "AI반도체신소재개론", "ui": "AI반도체신소재개론", "area": "[1] 전공트랙", "grp": "소재"}, {"codes":["KMSE312","AMSE312"], "name": "반도체재료", "ui": "반도체재료", "area": "[1] 전공트랙", "grp": "소재"}, {"codes": ["KECE415"], "name": "나노전자공학", "ui": "나노전자공학", "area": "[1] 전공트랙", "grp": "소재"}, {"codes":["KISE306","KMSE332"], "name": "반도체패키징Ⅰ", "ui": "반도체패키징Ⅰ", "area": "[1] 전공트랙", "grp": "패키징"}, {"codes": ["KISE406"], "name": "반도체패키징Ⅱ", "ui": "반도체패키징Ⅱ", "area": "[1] 전공트랙", "grp": "패키징"}, {"codes": ["KISE301"], "name": "반도체공정실습", "ui": "반도체공정실습", "area": "[2] 공동운영", "grp": "공동운영"}, {"codes": ["313KISE"], "name": "진공장비실습", "ui": "진공장비실습", "area": "[2] 공동운영", "grp": "공동운영"}, {"codes": ["312KISE"], "name": "반도체머신러닝", "ui": "반도체머신러닝", "area": "[2] 공동운영", "grp": "공동운영"}, {"codes": ["KISE407"], "name": "PBL산학프로젝트Ⅰ", "ui": "PBL산학프로젝트Ⅰ", "area": "[3] 산학연계", "grp": "PBL"}, {"codes": ["KISE408"], "name": "PBL산학프로젝트Ⅱ", "ui": "PBL산학프로젝트Ⅱ", "area": "[3] 산학연계", "grp": "PBL"}, {"codes": ["KISE409"], "name": "차세대반도체콜로키움Ⅰ", "ui": "차세대반도체콜로키움Ⅰ", "area": "[3] 산학연계", "grp": "콜로키움"}, {"codes": ["KISE410"], "name": "차세대반도체콜로키움Ⅱ", "ui": "차세대반도체콜로키움Ⅱ", "area": "[3] 산학연계", "grp": "콜로키움"}, {"codes":["KMSE213","AMSE214"], "name": "반응속도론", "ui": "반응속도론", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes":["KMSE417","AMSE419"], "name": "융합기술및신소재응용", "ui": "융합기술및신소재응용", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes":["KMSE205","AMSE219"], "name": "공학수학Ⅰ", "ui": "공학수학 1", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes":["KMSE206","AMSE220"], "name": "공학수학Ⅱ", "ui": "공학수학 2", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes":["KMSE201","AMSE201"], "name": "물리화학Ⅰ", "ui": "물리화학 1", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes":["KMSE202","AMSE202"], "name": "물리화학Ⅱ(영강)", "ui": "물리화학 2", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes":["KMSE303","AMSE315"], "name": "재료열역학", "ui": "재료열역학", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes":["KMSE301","AMSE303"], "name": "전자및반도체재료공학(영강)", "ui": "전자및반도체재료공학", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes":["KMSE203","AMSE205"], "name": "재료구조물성(영강)", "ui": "재료구조물성", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes":["KMSE204","AMSE204"], "name": "재료전자기물성", "ui": "재료전자기물성", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes":["KMSE306","AMSE318"], "name": "상평형론(영강)", "ui": "상평형론", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes":["KMSE308","AMSE336"], "name": "열전달및확산", "ui": "열전달및확산", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes":["KMSE207","AMSE211"], "name": "세라믹재료개론", "ui": "세라믹재료개론", "area": "[4] 자유이수", "grp": "본과"}, {"codes":["KMSE215","AMSE217"], "name": "유기재료화학", "ui": "유기재료화학 1", "area": "[4] 자유이수", "grp": "본과"}, {"codes":["KMSE210","AMSE208"], "name": "유기재료개론", "ui": "유기재료개론", "area": "[4] 자유이수", "grp": "본과"}, {"codes":["KMSE309","AMSE301"], "name": "X-선 결정학", "ui": "X-선 결정학", "area": "[4] 자유이수", "grp": "본과"}, {"codes":["KMSE316","AMSE334"], "name": "고체물리", "ui": "고체물리", "area": "[4] 자유이수", "grp": "본과"}, {"codes":["KMSE314","AMSE326"], "name": "박막공학", "ui": "박막공학", "area": "[4] 자유이수", "grp": "본과"}, {"codes":["KMSE405","AMSE415"], "name": "반도체공정", "ui": "반도체공정", "area": "[4] 자유이수", "grp": "본과"}, {"codes":["KMSE407","AMSE335","AMSE443"], "name": "광소재 및 소자", "ui": "광소재 및 소자", "area": "[4] 자유이수", "grp": "본과"}, {"codes":["KMSE410","AMSE409","AMSE438"], "name": "전자재료응용물성", "ui": "전자재료응용물성", "area": "[4] 자유이수", "grp": "본과"}, {"codes":["KMSE412","AMSE328"], "name": "디스플레이소재및공정(영강)", "ui": "디스플레이소재및공정", "area": "[4] 자유이수", "grp": "본과"}, {"codes":["KMSE416","AMSE329"], "name": "나노소재", "ui": "나노소재", "area": "[4] 자유이수", "grp": "본과"}, {"codes": ["KECE463"], "name": "VLSI설계및실험", "ui": "VLSI설계 및 실험", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["KECE414"], "name": "정보기억소자", "ui": "정보기억소자", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["MECH463"], "name": "마이크로프로세서프로그래밍", "ui": "마이크로프로세서프로그래밍", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["MECH482"], "name": "나노공학입문", "ui": "나노공학입문", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["CHBE308"], "name": "반도체화학공정(영강)", "ui": "반도체화학공정", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["PHYS481"], "name": "광학(영강)", "ui": "광학", "area": "[4] 자유이수", "grp": "크로스"}], "ee": [{"codes":["KISE302","KMSE330"], "name": "AI반도체개론", "ui": "AI반도체개론", "area": "전공필수", "grp": "전공필수"}, {"codes": ["KISE404"], "name": "고급AI반도체소자", "ui": "고급AI반도체소자", "area": "[1] 전공트랙", "grp": "소자"}, {"codes": ["KECE462"], "name": "ASIC설계(영강)", "ui": "ASIC설계", "area": "[1] 전공트랙", "grp": "소자"}, {"codes": ["PHYS466"], "name": "인공지능물리학(영강)", "ui": "인공지능물리학", "area": "[1] 전공트랙", "grp": "소자"}, {"codes": ["KISE402"], "name": "고급AI반도체공정및응용", "ui": "고급AI반도체공정및응용", "area": "[1] 전공트랙", "grp": "공정"}, {"codes": ["KECE493"], "name": "반도체프로세스(영강)", "ui": "반도체프로세스", "area": "[1] 전공트랙", "grp": "공정"}, {"codes": ["KECE496"], "name": "디지털집적회로", "ui": "디지털집적회로", "area": "[1] 전공트랙", "grp": "공정"}, {"codes": ["KISE304"], "name": "AI반도체신소재개론", "ui": "AI반도체신소재개론", "area": "[1] 전공트랙", "grp": "소재"}, {"codes":["KMSE312","AMSE312"], "name": "반도체재료", "ui": "반도체재료", "area": "[1] 전공트랙", "grp": "소재"}, {"codes": ["KECE415"], "name": "나노전자공학", "ui": "나노전자공학", "area": "[1] 전공트랙", "grp": "소재"}, {"codes":["KISE306","KMSE332"], "name": "반도체패키징Ⅰ", "ui": "반도체패키징Ⅰ", "area": "[1] 전공트랙", "grp": "패키징"}, {"codes": ["KISE406"], "name": "반도체패키징Ⅱ", "ui": "반도체패키징Ⅱ", "area": "[1] 전공트랙", "grp": "패키징"}, {"codes": ["KISE301"], "name": "반도체공정실습", "ui": "반도체공정실습", "area": "[2] 공동운영", "grp": "공동운영"}, {"codes": ["313KISE"], "name": "진공장비실습", "ui": "진공장비실습", "area": "[2] 공동운영", "grp": "공동운영"}, {"codes": ["312KISE"], "name": "반도체머신러닝", "ui": "반도체머신러닝", "area": "[2] 공동운영", "grp": "공동운영"}, {"codes": ["KISE407"], "name": "PBL산학프로젝트Ⅰ", "ui": "PBL산학프로젝트Ⅰ", "area": "[3] 산학연계", "grp": "PBL"}, {"codes": ["KISE408"], "name": "PBL산학프로젝트Ⅱ", "ui": "PBL산학프로젝트Ⅱ", "area": "[3] 산학연계", "grp": "PBL"}, {"codes": ["KISE409"], "name": "차세대반도체콜로키움Ⅰ", "ui": "차세대반도체콜로키움Ⅰ", "area": "[3] 산학연계", "grp": "콜로키움"}, {"codes": ["KISE410"], "name": "차세대반도체콜로키움Ⅱ", "ui": "차세대반도체콜로키움Ⅱ", "area": "[3] 산학연계", "grp": "콜로키움"}, {"codes": ["KECE231"], "name": "공학수학Ⅰ", "ui": "공학수학 1", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes": ["KECE232"], "name": "공학수학Ⅱ(영강)", "ui": "공학수학 2", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes": ["KECE206"], "name": "전자기학", "ui": "전자기학", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes": ["KECE301"], "name": "전자회로I(영강)", "ui": "전자회로 1", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes": ["KECE303"], "name": "전자회로설계및실험I", "ui": "전자회로설계및실험 1", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes": ["KECE304"], "name": "전자회로설계및실험II", "ui": "전자회로설계및실험 2", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes": ["KECE212"], "name": "물성전자공학", "ui": "물성전자공학", "area": "[4] 자유이수", "grp": "본과"}, {"codes": ["KECE331"], "name": "반도체공학 1", "ui": "반도체공학 1", "area": "[4] 자유이수", "grp": "본과"}, {"codes": ["KECE334"], "name": "반도체공학 2", "ui": "반도체공학 2", "area": "[4] 자유이수", "grp": "본과"}, {"codes": ["KECE302"], "name": "전자회로 2", "ui": "전자회로 2", "area": "[4] 자유이수", "grp": "본과"}, {"codes": ["KECE463"], "name": "VLSI 설계 및 실험", "ui": "VLSI 설계 및 실험", "area": "[4] 자유이수", "grp": "본과"}, {"codes": ["KECE414"], "name": "정보기억소자", "ui": "정보기억소자", "area": "[4] 자유이수", "grp": "본과"}, {"codes":["KMSE314","AMSE326"], "name": "박막공학", "ui": "박막공학", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["CHBE308"], "name": "반도체화학공정", "ui": "반도체화학공정", "area": "[4] 자유이수", "grp": "크로스"}, {"codes":["KMSE405","AMSE415"], "name": "반도체공정", "ui": "반도체공정", "area": "[4] 자유이수", "grp": "크로스"}, {"codes":["KMSE407","AMSE335","AMSE443"], "name": "광소재 및 소자", "ui": "광소재 및 소자", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["MECH463"], "name": "마이크로프로세서프로그래밍", "ui": "마이크로프로세서프로그래밍", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["PHYS481"], "name": "광학", "ui": "광학", "area": "[4] 자유이수", "grp": "크로스"}, {"codes":["KMSE410","AMSE409","AMSE438"], "name": "전자재료응용물성", "ui": "전자재료응용물성", "area": "[4] 자유이수", "grp": "크로스"}, {"codes":["KMSE412","AMSE328"], "name": "디스플레이소재및공정", "ui": "디스플레이소재및공정", "area": "[4] 자유이수", "grp": "크로스"}, {"codes":["KMSE416","AMSE329"], "name": "나노소재", "ui": "나노소재", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["MECH482"], "name": "나노공학입문", "ui": "나노공학입문", "area": "[4] 자유이수", "grp": "크로스"}], "cbe": [{"codes":["KISE302","KMSE330"], "name": "AI반도체개론", "ui": "AI반도체개론", "area": "전공필수", "grp": "전공필수"}, {"codes": ["KISE404"], "name": "고급AI반도체소자", "ui": "고급AI반도체소자", "area": "[1] 전공트랙", "grp": "소자"}, {"codes": ["KECE462"], "name": "ASIC설계(영강)", "ui": "ASIC설계", "area": "[1] 전공트랙", "grp": "소자"}, {"codes": ["PHYS466"], "name": "인공지능물리학(영강)", "ui": "인공지능물리학", "area": "[1] 전공트랙", "grp": "소자"}, {"codes": ["KISE402"], "name": "고급AI반도체공정및응용", "ui": "고급AI반도체공정및응용", "area": "[1] 전공트랙", "grp": "공정"}, {"codes": ["KECE493"], "name": "반도체프로세스(영강)", "ui": "반도체프로세스", "area": "[1] 전공트랙", "grp": "공정"}, {"codes": ["KECE496"], "name": "디지털집적회로", "ui": "디지털집적회로", "area": "[1] 전공트랙", "grp": "공정"}, {"codes": ["KISE304"], "name": "AI반도체신소재개론", "ui": "AI반도체신소재개론", "area": "[1] 전공트랙", "grp": "소재"}, {"codes":["KMSE312","AMSE312"], "name": "반도체재료", "ui": "반도체재료", "area": "[1] 전공트랙", "grp": "소재"}, {"codes": ["KECE415"], "name": "나노전자공학", "ui": "나노전자공학", "area": "[1] 전공트랙", "grp": "소재"}, {"codes":["KISE306","KMSE332"], "name": "반도체패키징Ⅰ", "ui": "반도체패키징Ⅰ", "area": "[1] 전공트랙", "grp": "패키징"}, {"codes": ["KISE406"], "name": "반도체패키징Ⅱ", "ui": "반도체패키징Ⅱ", "area": "[1] 전공트랙", "grp": "패키징"}, {"codes": ["KISE301"], "name": "반도체공정실습", "ui": "반도체공정실습", "area": "[2] 공동운영", "grp": "공동운영"}, {"codes": ["313KISE"], "name": "진공장비실습", "ui": "진공장비실습", "area": "[2] 공동운영", "grp": "공동운영"}, {"codes": ["312KISE"], "name": "반도체머신러닝", "ui": "반도체머신러닝", "area": "[2] 공동운영", "grp": "공동운영"}, {"codes": ["KISE407"], "name": "PBL산학프로젝트Ⅰ", "ui": "PBL산학프로젝트Ⅰ", "area": "[3] 산학연계", "grp": "PBL"}, {"codes": ["KISE408"], "name": "PBL산학프로젝트Ⅱ", "ui": "PBL산학프로젝트Ⅱ", "area": "[3] 산학연계", "grp": "PBL"}, {"codes": ["KISE409"], "name": "차세대반도체콜로키움Ⅰ", "ui": "차세대반도체콜로키움Ⅰ", "area": "[3] 산학연계", "grp": "콜로키움"}, {"codes": ["KISE410"], "name": "차세대반도체콜로키움Ⅱ", "ui": "차세대반도체콜로키움Ⅱ", "area": "[3] 산학연계", "grp": "콜로키움"}, {"codes": ["CHBE211"], "name": "공학수학 1", "ui": "공학수학 1", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes": ["CHBE207"], "name": "물리화학", "ui": "물리화학", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes": ["CHBE222"], "name": "화공생명공학입문", "ui": "화공생명공학입문", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes": ["CHBE345"], "name": "화공생명공학연구방법및동향", "ui": "화공생명공학연구방법및동향", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes": ["CHBE417"], "name": "공정및제품설계", "ui": "공정및제품설계", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes": ["CHBE226"], "name": "공학수학 2", "ui": "공학수학 2", "area": "[4] 자유이수", "grp": "본과"}, {"codes": ["CHBE342"], "name": "화공재료과학", "ui": "화공재료과학", "area": "[4] 자유이수", "grp": "본과"}, {"codes": ["CHBE320"], "name": "공정제어", "ui": "공정제어", "area": "[4] 자유이수", "grp": "본과"}, {"codes": ["CHBE319"], "name": "양자 및 표면 화학", "ui": "양자 및 표면 화학", "area": "[4] 자유이수", "grp": "본과"}, {"codes": ["CHBE308"], "name": "반도체화학공정", "ui": "반도체화학공정", "area": "[4] 자유이수", "grp": "본과"}, {"codes":["KMSE314","AMSE326"], "name": "박막공학", "ui": "박막공학", "area": "[4] 자유이수", "grp": "크로스"}, {"codes":["KMSE405","AMSE415"], "name": "반도체공정", "ui": "반도체공정", "area": "[4] 자유이수", "grp": "크로스"}, {"codes":["KMSE407","AMSE335","AMSE443"], "name": "광소재 및 소자", "ui": "광소재 및 소자", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["KECE463"], "name": "VLSI 설계 및 실험", "ui": "VLSI 설계 및 실험", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["MECH463"], "name": "마이크로프로세서프로그래밍", "ui": "마이크로프로세서프로그래밍", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["PHYS481"], "name": "광학(영강)", "ui": "광학", "area": "[4] 자유이수", "grp": "크로스"}, {"codes":["KMSE410","AMSE409","AMSE438"], "name": "전자재료응용물성", "ui": "전자재료응용물성", "area": "[4] 자유이수", "grp": "크로스"}, {"codes":["KMSE412","AMSE328"], "name": "디스플레이소재및공정", "ui": "디스플레이소재및공정", "area": "[4] 자유이수", "grp": "크로스"}, {"codes":["KMSE416","AMSE329"], "name": "나노소재", "ui": "나노소재", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["KECE414"], "name": "정보기억소자", "ui": "정보기억소자", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["MECH482"], "name": "나노공학입문", "ui": "나노공학입문", "area": "[4] 자유이수", "grp": "크로스"}], "me": [{"codes":["KISE302","KMSE330"], "name": "AI반도체개론", "ui": "AI반도체개론", "area": "전공필수", "grp": "전공필수"}, {"codes": ["KISE404"], "name": "고급AI반도체소자", "ui": "고급AI반도체소자", "area": "[1] 전공트랙", "grp": "소자"}, {"codes": ["KECE462"], "name": "ASIC설계(영강)", "ui": "ASIC설계", "area": "[1] 전공트랙", "grp": "소자"}, {"codes": ["PHYS466"], "name": "인공지능물리학(영강)", "ui": "인공지능물리학", "area": "[1] 전공트랙", "grp": "소자"}, {"codes": ["KISE402"], "name": "고급AI반도체공정및응용", "ui": "고급AI반도체공정및응용", "area": "[1] 전공트랙", "grp": "공정"}, {"codes": ["KECE493"], "name": "반도체프로세스(영강)", "ui": "반도체프로세스", "area": "[1] 전공트랙", "grp": "공정"}, {"codes": ["KECE496"], "name": "디지털집적회로", "ui": "디지털집적회로", "area": "[1] 전공트랙", "grp": "공정"}, {"codes": ["KISE304"], "name": "AI반도체신소재개론", "ui": "AI반도체신소재개론", "area": "[1] 전공트랙", "grp": "소재"}, {"codes":["KMSE312","AMSE312"], "name": "반도체재료", "ui": "반도체재료", "area": "[1] 전공트랙", "grp": "소재"}, {"codes": ["KECE415"], "name": "나노전자공학", "ui": "나노전자공학", "area": "[1] 전공트랙", "grp": "소재"}, {"codes":["KISE306","KMSE332"], "name": "반도체패키징Ⅰ", "ui": "반도체패키징Ⅰ", "area": "[1] 전공트랙", "grp": "패키징"}, {"codes": ["KISE406"], "name": "반도체패키징Ⅱ", "ui": "반도체패키징Ⅱ", "area": "[1] 전공트랙", "grp": "패키징"}, {"codes": ["KISE301"], "name": "반도체공정실습", "ui": "반도체공정실습", "area": "[2] 공동운영", "grp": "공동운영"}, {"codes": ["313KISE"], "name": "진공장비실습", "ui": "진공장비실습", "area": "[2] 공동운영", "grp": "공동운영"}, {"codes": ["312KISE"], "name": "반도체머신러닝", "ui": "반도체머신러닝", "area": "[2] 공동운영", "grp": "공동운영"}, {"codes": ["KISE407"], "name": "PBL산학프로젝트Ⅰ", "ui": "PBL산학프로젝트Ⅰ", "area": "[3] 산학연계", "grp": "PBL"}, {"codes": ["KISE408"], "name": "PBL산학프로젝트Ⅱ", "ui": "PBL산학프로젝트Ⅱ", "area": "[3] 산학연계", "grp": "PBL"}, {"codes": ["KISE409"], "name": "차세대반도체콜로키움Ⅰ", "ui": "차세대반도체콜로키움Ⅰ", "area": "[3] 산학연계", "grp": "콜로키움"}, {"codes": ["KISE410"], "name": "차세대반도체콜로키움Ⅱ", "ui": "차세대반도체콜로키움Ⅱ", "area": "[3] 산학연계", "grp": "콜로키움"}, {"codes": ["MECH201"], "name": "열역학I", "ui": "열역학 1", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes": ["MECH204"], "name": "유체역학I(영강)", "ui": "유체역학 1", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes": ["MECH222"], "name": "열역학II", "ui": "열역학 2", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes": ["MECH323"], "name": "유체역학II(영강)", "ui": "유체역학 2", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes": ["MECH215"], "name": "공업수학 1", "ui": "공업수학 1", "area": "[4] 자유이수", "grp": "본과"}, {"codes": ["MECH216"], "name": "공업수학 2", "ui": "공업수학 2", "area": "[4] 자유이수", "grp": "본과"}, {"codes": ["MECH386"], "name": "전기전자공학개론", "ui": "전기전자공학개론", "area": "[4] 자유이수", "grp": "본과"}, {"codes": ["MECH457"], "name": "수치해석", "ui": "수치해석", "area": "[4] 자유이수", "grp": "본과"}, {"codes": ["MECH463"], "name": "마이크로프로세서프로그래밍", "ui": "마이크로프로세서프로그래밍", "area": "[4] 자유이수", "grp": "본과"}, {"codes": ["MECH482"], "name": "나노공학입문", "ui": "나노공학입문", "area": "[4] 자유이수", "grp": "본과"}, {"codes":["KMSE314","AMSE326"], "name": "박막공학", "ui": "박막공학", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["CHBE308"], "name": "반도체화학공정", "ui": "반도체화학공정", "area": "[4] 자유이수", "grp": "크로스"}, {"codes":["KMSE405","AMSE415"], "name": "반도체공정", "ui": "반도체공정", "area": "[4] 자유이수", "grp": "크로스"}, {"codes":["KMSE407","AMSE335","AMSE443"], "name": "광소재 및 소자", "ui": "광소재 및 소자", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["KECE463"], "name": "VLSI 설계 및 실험", "ui": "VLSI 설계 및 실험", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["PHYS481"], "name": "광학", "ui": "광학", "area": "[4] 자유이수", "grp": "크로스"}, {"codes":["KMSE410","AMSE409","AMSE438"], "name": "전자재료응용물성", "ui": "전자재료응용물성", "area": "[4] 자유이수", "grp": "크로스"}, {"codes":["KMSE412","AMSE328"], "name": "디스플레이소재및공정", "ui": "디스플레이소재및공정", "area": "[4] 자유이수", "grp": "크로스"}, {"codes":["KMSE416","AMSE329"], "name": "나노소재", "ui": "나노소재", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["KECE414"], "name": "정보기억소자", "ui": "정보기억소자", "area": "[4] 자유이수", "grp": "크로스"}], "phys": [{"codes":["KISE302","KMSE330"], "name": "AI반도체개론", "ui": "AI반도체개론", "area": "전공필수", "grp": "전공필수"}, {"codes": ["KISE404"], "name": "고급AI반도체소자", "ui": "고급AI반도체소자", "area": "[1] 전공트랙", "grp": "소자"}, {"codes": ["KECE462"], "name": "ASIC설계(영강)", "ui": "ASIC설계", "area": "[1] 전공트랙", "grp": "소자"}, {"codes": ["PHYS466"], "name": "인공지능물리학", "ui": "인공지능물리학", "area": "[1] 전공트랙", "grp": "소자"}, {"codes": ["KISE402"], "name": "고급AI반도체공정및응용", "ui": "고급AI반도체공정및응용", "area": "[1] 전공트랙", "grp": "공정"}, {"codes": ["KECE493"], "name": "반도체프로세스(영강)", "ui": "반도체프로세스", "area": "[1] 전공트랙", "grp": "공정"}, {"codes": ["KECE496"], "name": "디지털집적회로", "ui": "디지털집적회로", "area": "[1] 전공트랙", "grp": "공정"}, {"codes": ["KISE304"], "name": "AI반도체신소재개론", "ui": "AI반도체신소재개론", "area": "[1] 전공트랙", "grp": "소재"}, {"codes":["KMSE312","AMSE312"], "name": "반도체재료", "ui": "반도체재료", "area": "[1] 전공트랙", "grp": "소재"}, {"codes": ["KECE415"], "name": "나노전자공학", "ui": "나노전자공학", "area": "[1] 전공트랙", "grp": "소재"}, {"codes":["KISE306","KMSE332"], "name": "반도체패키징Ⅰ", "ui": "반도체패키징Ⅰ", "area": "[1] 전공트랙", "grp": "패키징"}, {"codes": ["KISE406"], "name": "반도체패키징Ⅱ", "ui": "반도체패키징Ⅱ", "area": "[1] 전공트랙", "grp": "패키징"}, {"codes": ["KISE301"], "name": "반도체공정실습", "ui": "반도체공정실습", "area": "[2] 공동운영", "grp": "공동운영"}, {"codes": ["313KISE"], "name": "진공장비실습", "ui": "진공장비실습", "area": "[2] 공동운영", "grp": "공동운영"}, {"codes": ["312KISE"], "name": "반도체머신러닝", "ui": "반도체머신러닝", "area": "[2] 공동운영", "grp": "공동운영"}, {"codes": ["KISE407"], "name": "PBL산학프로젝트Ⅰ", "ui": "PBL산학프로젝트Ⅰ", "area": "[3] 산학연계", "grp": "PBL"}, {"codes": ["KISE408"], "name": "PBL산학프로젝트Ⅱ", "ui": "PBL산학프로젝트Ⅱ", "area": "[3] 산학연계", "grp": "PBL"}, {"codes": ["KISE409"], "name": "차세대반도체콜로키움Ⅰ", "ui": "차세대반도체콜로키움Ⅰ", "area": "[3] 산학연계", "grp": "콜로키움"}, {"codes": ["KISE410"], "name": "차세대반도체콜로키움Ⅱ", "ui": "차세대반도체콜로키움Ⅱ", "area": "[3] 산학연계", "grp": "콜로키움"}, {"codes": ["PHYS203"], "name": "전자물리학및실험(영강)", "ui": "전자물리학및실험", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes": ["PHYS224"], "name": "전자기학Ⅰ", "ui": "전자기학 1", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes": ["PHYS331"], "name": "전자기학Ⅱ", "ui": "전자기학 2", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes": ["PHYS361"], "name": "양자역학I", "ui": "양자역학 1", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes": ["PHYS362"], "name": "양자역학Ⅱ", "ui": "양자역학 2", "area": "[5] 학부인정", "grp": "학부인정"}, {"codes": ["PHYS463"], "name": "양자정보물리학", "ui": "양자정보물리학", "area": "[4] 자유이수", "grp": "본과"}, {"codes": ["PHYS481"], "name": "광학", "ui": "광학", "area": "[4] 자유이수", "grp": "본과"}, {"codes": ["PHYS482"], "name": "고체물리학", "ui": "고체물리학", "area": "[4] 자유이수", "grp": "본과"}, {"codes": ["PHYS462"], "name": "원자물리학", "ui": "원자물리학", "area": "[4] 자유이수", "grp": "본과"}, {"codes":["KMSE314","AMSE326"], "name": "박막공학", "ui": "박막공학", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["CHBE308"], "name": "반도체화학공정", "ui": "반도체화학공정", "area": "[4] 자유이수", "grp": "크로스"}, {"codes":["KMSE405","AMSE415"], "name": "반도체공정", "ui": "반도체공정", "area": "[4] 자유이수", "grp": "크로스"}, {"codes":["KMSE407","AMSE335","AMSE443"], "name": "광소재 및 소자", "ui": "광소재 및 소자", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["KECE463"], "name": "VLSI 설계 및 실험", "ui": "VLSI 설계 및 실험", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["MECH463"], "name": "마이크로프로세서프로그래밍", "ui": "마이크로프로세서프로그래밍", "area": "[4] 자유이수", "grp": "크로스"}, {"codes":["KMSE410","AMSE409","AMSE438"], "name": "전자재료응용물성", "ui": "전자재료응용물성", "area": "[4] 자유이수", "grp": "크로스"}, {"codes":["KMSE412","AMSE328"], "name": "디스플레이소재및공정", "ui": "디스플레이소재및공정", "area": "[4] 자유이수", "grp": "크로스"}, {"codes":["KMSE416","AMSE329"], "name": "나노소재", "ui": "나노소재", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["KECE414"], "name": "정보기억소자", "ui": "정보기억소자", "area": "[4] 자유이수", "grp": "크로스"}, {"codes": ["MECH482"], "name": "나노공학입문", "ui": "나노공학입문", "area": "[4] 자유이수", "grp": "크로스"}]};      // 학과별 이수요건 과목표 (고정 데이터)

// ── ★ 2026-10-27 T19 과정별 충족 — 융합전공 36 · 전공트랙 24(2개) · 마이크로디그리 12(4개) ─────────
//   근거: 3차년도 사업계획서(고려대) p.44 운영유형 — 융합전공 = 개설교과 30 + 학부인정 6 /
//         전공트랙 = 개설교과 18 + 학부인정 6 / 마이크로디그리 = 개설교과 12 · 사업단 운영표(2026-01-27)
//     전공트랙 = 트랙 과목 3개(9) + PBL(3) + AI반도체개론·반도체공정실습(6) + 학부인정(6)
//     마이크로 과정 = 그 분야 1과목(3) + PBL(3) + AI반도체개론·반도체공정실습(6)
//   과목 기준 = 실제 이수한 과목으로 셈 (🔵 = 이번 학기 수강 중 과목까지 넣으면 충족)
//   ★ 2026-11-25 사업단 결정 — 전공트랙·마이크로 과정 필수 = AI반도체개론 + 반도체공정실습(둘 다) + PBL
//     인제대 개설 공동운영 과목(진공장비실습 313KISE · 반도체머신러닝 312KISE)은 전공트랙·마이크로 과정 판정에 넣지 않는다
//     (융합전공 36학점 체크리스트의 공동운영 칸은 그대로 — 이 파일은 전공트랙·마이크로 과정 판정만 바꾼다)
//     융합전공 36 충족만으로 전공트랙·마이크로 과정을 인정하지 않는다 — 과정별 요건을 채운 경우만 (「규정상」 폐지)
//   트랙 3과목은 두 분야 합산 · 산학은 PBL만
//   이 판정은 화면에서만 계산한다 (이수현황 시트·GAS 무변경)
const PG_RULE={AI:['KISE302','KMSE330'],JOINT:['KISE301'],PBL:['KISE407','KISE408'],TRACK_N:3,RECOG:6};
const PG_LIST=[
  {k:'fuse', l:'융합전공 36', s:'융합전공'},
  {k:'tDP',  l:'전공트랙 소자·공정 24', s:'트랙 소자·공정', g:['소자','공정']},
  {k:'tMP',  l:'전공트랙 소재·패키징 24', s:'트랙 소재·패키징', g:['소재','패키징']},
  {k:'mD',   l:'MD 소자 12', s:'MD 소자', g:['소자']},
  {k:'mP',   l:'MD 공정 12', s:'MD 공정', g:['공정']},
  {k:'mM',   l:'MD 소재 12', s:'MD 소재', g:['소재']},
  {k:'mK',   l:'MD 패키징 12', s:'MD 패키징', g:['패키징']}
];
const PG_TXT={ok:'충족',wip:'수강 중 포함 시 충족',no:'미충족'};
// ★ 2026-12-06 T223 — 융합전공 36학점 충족 = 36학점 + AI반도체개론(전공필수) 이수. 둘 중 하나라도 없으면 미충족 (사업단 결정 12-06)
//   이수현황 총학점은 체크리스트 규칙상 AI반도체개론 없이 36이 될 수 없지만(실습 2과목째는 자유이수), 옛 저장값까지 막으려고 한 번 더 본다
const pgHasAI=d=>(d.tk||[]).some(c=>PG_RULE.AI.includes(c));
function pgFuseOK(d){ return (Number(d.tot)||0)>=36 && pgHasAI(d); }
function pgEval(d){
  if(d._pg) return d._pg;
  // ★ 2026-12-06 T223 — 과목표(CAT)는 참여 5개 학과(신소재·전기전자·화공생명·기계·물리)에만 있다.
  //   학과를 못 찾으면 다른 학과 기준으로 판정하지 않고 전 과정 「미충족 · 학과 확인 필요」로 둔다 (전공트랙은 참여 5개 학과만 대상 — 11-17 결정)
  if(!CAT[d.dk]){ const m=['학과 확인 필요 (참여 5개 학과 아님)'], now={}, st={};
    PG_LIST.forEach(p=>{ now[p.k]=m; st[p.k]='no'; });
    return d._pg={now,wip:now,st,rule:st,noDept:true}; }
  const cat=CAT[d.dk]||[], tk=new Set(d.tk), wish=d.wish||[];
  const run=withWish=>{
    const S=new Set(tk); if(withWish) wish.forEach(c=>S.add(c));
    const has=cs=>cs.some(c=>S.has(c));
    const ai=has(PG_RULE.AI), jn=has(PG_RULE.JOINT), pbl=has(PG_RULE.PBL);
    const cnt={}; ['소자','공정','소재','패키징'].forEach(g=>{cnt[g]=cat.filter(c=>c.grp===g&&has(c.codes)).length;});
    const rcAdd=withWish ? cat.filter(c=>c.grp==='학부인정'&&!c.codes.some(x=>tk.has(x))&&c.codes.some(x=>wish.includes(x))).length*3 : 0;
    const recog=Math.min(PG_RULE.RECOG,(Number(d.ar.학부)||0)+rcAdd);
    const base=[]; if(!ai) base.push('AI반도체개론'); if(!jn) base.push('반도체공정실습'); if(!pbl) base.push('PBL');
    const out={fuse: (d.tot>=36&&ai) ? [] : [...(d.tot<36?['남은 '+(36-d.tot)+'학점']:[]), ...(ai?[]:['AI반도체개론(전공필수)'])]};   // ★ T223 AI반도체개론 필수
    PG_LIST.forEach(p=>{ if(!p.g) return;
      const m=[...base];
      if(p.g.length===2){
        const n=cnt[p.g[0]]+cnt[p.g[1]];
        if(n<PG_RULE.TRACK_N) m.push(p.g.join('·')+' '+(PG_RULE.TRACK_N-n)+'과목');
        if(recog<PG_RULE.RECOG) m.push('학부인정 '+(PG_RULE.RECOG-recog)+'학점');
      } else if(cnt[p.g[0]]<1) m.push(p.g[0]+' 1과목');
      out[p.k]=m; });
    return out;
  };
  const now=run(false), wip=run(true), st={}, rule={};
  PG_LIST.forEach(p=>{
    st[p.k] = !now[p.k].length ? 'ok' : (p.k!=='fuse' && !wip[p.k].length) ? 'wip' : 'no';
    rule[p.k] = st[p.k];   // ★ 2026-11-25 규정상(융합전공 36 → 전부 충족) 폐지 — 과목 기준과 같음
  });
  return d._pg={now,wip,st,rule};
}

const PG_CERT={tDP:'소자·공정 트랙',tMP:'소재·패키징 트랙',mD:'소자 마이크로 과정',mP:'공정 마이크로 과정',mM:'소재 마이크로 과정',mK:'패키징 마이크로 과정'};   // ★ 2026-11-25 「○○ 마이크로 과정」 표기
function pgEvidence(d,p){
  const cat=CAT[d.dk]||[], tk=new Set(d.tk);
  const pick=f=>cat.filter(c=>f(c)&&c.codes.some(x=>tk.has(x))).map(c=>c.ui||c.name);
  const tr=pick(c=>(p.g||[]).includes(c.grp));
  const jn=pick(c=>c.grp==='전공필수'||(c.grp==='공동운영'&&c.codes.some(x=>PG_RULE.JOINT.includes(x))));
  const pb=pick(c=>c.grp==='PBL');
  const rc=p.g&&p.g.length===2 ? ['학부인정 '+Math.min(6,Number(d.ar.학부)||0)+'학점'] : [];
  return [...tr,...jn,...pb,...rc].join(', ');
}
// 판정 학기 = 그 학생의 가장 최근 성적 학기 (학기 값을 코드에 적지 않는다)
const lastSem=d=>(d.crs||[]).map(x=>String(x.s||'')).filter(Boolean).sort().pop()||'';

// ── ★ 2026-10-28 T130 수료증 — 과정 코드 · 영문 표기 · 교과목 내역 ─────────────────────────
//   영문 교과목명·학과명은 사업단 번역(확인 필요) — 공식 영문명이 정해지면 이 표만 고친다
const PG_CODE3={tDP:'TDP',tMP:'TMP',mD:'MDV',mP:'MPR',mM:'MMT',mK:'MPK'};
const CERT_INFO={
  TDP:{k:'tDP',kind:'전공트랙',kindEn:'Major Track',cr:24,en:'Semiconductor Device & Process Track',fko:'반도체 소자 설계 및 공정',fen:'semiconductor device and process technology',
       area:['반도체 소자 설계','반도체 공정 기술','반도체 산학 프로젝트'],areaEn:['Semiconductor device design','Semiconductor process technology','Industry-academia project']},
  TMP:{k:'tMP',kind:'전공트랙',kindEn:'Major Track',cr:24,en:'Semiconductor Materials & Packaging Track',fko:'반도체 소재 및 패키징',fen:'semiconductor materials and packaging technology',
       area:['반도체 소재','반도체 패키징 기술','반도체 산학 프로젝트'],areaEn:['Semiconductor materials','Semiconductor packaging technology','Industry-academia project']},
  MDV:{k:'mD',kind:'마이크로 과정',kindEn:'Micro-Credential',cr:12,en:'Micro-Credential in Semiconductor Devices',fko:'반도체 소자',fen:'semiconductor devices',
       area:['반도체 소자','반도체 산학 프로젝트'],areaEn:['Semiconductor devices','Industry-academia project']},
  MPR:{k:'mP',kind:'마이크로 과정',kindEn:'Micro-Credential',cr:12,en:'Micro-Credential in Semiconductor Processes',fko:'반도체 공정',fen:'semiconductor processes',
       area:['반도체 공정','반도체 산학 프로젝트'],areaEn:['Semiconductor processes','Industry-academia project']},
  MMT:{k:'mM',kind:'마이크로 과정',kindEn:'Micro-Credential',cr:12,en:'Micro-Credential in Semiconductor Materials',fko:'반도체 소재',fen:'semiconductor materials',
       area:['반도체 소재','반도체 산학 프로젝트'],areaEn:['Semiconductor materials','Industry-academia project']},
  MPK:{k:'mK',kind:'마이크로 과정',kindEn:'Micro-Credential',cr:12,en:'Micro-Credential in Semiconductor Packaging',fko:'반도체 패키징',fen:'semiconductor packaging',
       area:['반도체 패키징','반도체 산학 프로젝트'],areaEn:['Semiconductor packaging','Industry-academia project']}
};
const DEPT_EN={'신소재공학부':'Department of Materials Science and Engineering','전기전자공학부':'School of Electrical Engineering',
  '화공생명공학과':'Department of Chemical and Biological Engineering','기계공학부':'Department of Mechanical Engineering','물리학과':'Department of Physics'};
const COURSE_EN={
  KISE302:'Introduction to AI Semiconductors',KISE404:'Advanced AI Semiconductor Devices',KECE462:'ASIC Design',PHYS466:'Physics of Artificial Intelligence',
  KISE402:'Advanced AI Semiconductor Processes and Applications',KECE493:'Semiconductor Processes',KECE496:'Digital Integrated Circuits',
  KISE304:'Introduction to Advanced Materials for AI Semiconductors',KMSE312:'Semiconductor Materials',KECE415:'Nanoelectronics',
  KISE306:'Semiconductor Packaging I',KISE406:'Semiconductor Packaging II',KISE301:'Semiconductor Process Lab',
  '313KISE':'Vacuum Equipment Lab','312KISE':'Machine Learning for Semiconductors',
  KISE407:'PBL Industry-Academia Project I',KISE408:'PBL Industry-Academia Project II',
  KMSE213:'Reaction Kinetics',KMSE417:'Convergence Technology and Advanced Materials Applications',KMSE205:'Engineering Mathematics I',KMSE206:'Engineering Mathematics II',
  KMSE201:'Physical Chemistry I',KMSE202:'Physical Chemistry II',KMSE303:'Thermodynamics of Materials',KMSE301:'Electronic and Semiconductor Materials Engineering',
  KMSE203:'Structure and Properties of Materials',KMSE204:'Electronic and Magnetic Properties of Materials',KMSE306:'Phase Equilibria',KMSE308:'Heat Transfer and Diffusion',
  KECE231:'Engineering Mathematics I',KECE232:'Engineering Mathematics II',KECE206:'Electromagnetics',KECE301:'Electronic Circuits I',
  KECE303:'Electronic Circuit Design and Laboratory I',KECE304:'Electronic Circuit Design and Laboratory II',
  // ★ 2026-12-06 T223 — 화공 학부인정 새 학수번호(과목표 CAT.cbe 기준) — 예전 번호(아래 줄)는 옛 성적용으로 남김
  CHBE211:'Engineering Mathematics I',CHBE207:'Physical Chemistry',CHBE222:'Introduction to Chemical and Biological Engineering',
  CHBE345:'Research Methods and Trends in Chemical and Biological Engineering',
  CHBE101:'Engineering Mathematics I',CHBE225:'Physical Chemistry',CHBE111:'Introduction to Chemical and Biological Engineering',
  CHBE200:'Research Methods and Trends in Chemical and Biological Engineering',CHBE417:'Process and Product Design',
  MECH201:'Thermodynamics I',MECH204:'Fluid Mechanics I',MECH222:'Thermodynamics II',MECH323:'Fluid Mechanics II',
  PHYS203:'Electronic Physics and Laboratory',PHYS224:'Electromagnetism I',PHYS331:'Electromagnetism II',PHYS361:'Quantum Mechanics I',PHYS362:'Quantum Mechanics II'
};
// ★ 2026-12-06 T223 — 3학점이 아닌 학부인정 과목 (course_map.js RECOG_DATA credit 과 같은 값) · 그 밖의 과목은 3학점
const PG_CR={KECE303:1,KECE304:1,CHBE222:2,CHBE345:1};
const pgCr=codes=>{ for(const c of codes) if(PG_CR[c]) return PG_CR[c]; return 3; };
// 학기 문자열 — '2025-2' · '2025-여름' · '2024-2·2025-2'(재수강이면 마지막)
const semLast=s=>String(s||'').split('·').pop().trim();
const semKey=s=>{ const m=/^(\d{4})-(1|2|여름|겨울)$/.exec(semLast(s)); if(!m) return ''; return m[1]+({'1':'1','여름':'2','2':'3','겨울':'4'})[m[2]]; };
function semMonths(s){ const m=/^(\d{4})-(1|2|여름|겨울)$/.exec(semLast(s)); if(!m) return null; const y=+m[1];
  return {'1':[[y,3],[y,6]],'여름':[[y,6],[y,8]],'2':[[y,9],[y,12]],'겨울':[[y,12],[y+1,2]]}[m[2]]; }
// 수료증에 적을 교과목 — 과정 구성(사업계획서 운영유형)대로 칸마다 정한 수만 (학기 이른 순)
//   전공트랙: 공동운영 2(AI반도체개론 · 반도체공정실습) · 트랙 3 · PBL 1 · 학부인정 2 = 24학점 / 마이크로: 공동운영 2 · 분야 1 · PBL 1 = 12학점
//   규정상(융합전공 36) 대상은 칸이 덜 찰 수 있다 — 관리 화면에서 학점으로 표시한다
function pgCertCourses(d,code3){
  const I=CERT_INFO[code3], p=PG_LIST.find(x=>x.k===I.k), cat=CAT[d.dk]||[], sem={};
  (d.crs||[]).forEach(x=>{ sem[x.c]=semLast(x.s); });
  const took=c=>c.codes.find(x=>sem[x]!==undefined);
  const row=(g,gEn,c)=>{ const code=took(c); return {g,gEn,ko:c.ui||c.name,en:COURSE_EN[c.codes[0]]||COURSE_EN[code]||'',code,cr:pgCr(c.codes),term:sem[code]||''}; };   // ★ T223 실제 학점
  const pick=(f,n)=>cat.filter(c=>f(c)&&took(c)).map(c=>({c,k:semKey(sem[took(c)])||'9'})).sort((a,b)=>a.k.localeCompare(b.k)).slice(0,n).map(x=>x.c);
  const ai=pick(c=>c.grp==='전공필수',1), jn=pick(c=>c.grp==='공동운영'&&c.codes.some(x=>PG_RULE.JOINT.includes(x)),1);
  const tr=I.cr===24?3:1, fld=pick(c=>p.g.includes(c.grp),tr), pbl=pick(c=>c.grp==='PBL',1);
  const out=[...ai,...jn].map(c=>row('공동운영','Joint Course',c))
    .concat(fld.map(c=>row(I.cr===24?'트랙 교과':'분야 교과',I.cr===24?'Track Course':'Field Course',c)))
    .concat(pbl.map(c=>row('산학 프로젝트','Industry Project',c)));
  // ★ 2026-12-06 T223 — 학부인정은 2과목 고정이 아니라 6학점이 될 때까지 (1·2학점 과목이 섞인 전기전자·화공) · 학점은 실제 값
  if(I.cr===24){
    const L=pick(c=>c.grp==='학부인정',99), R=PG_RULE.RECOG; let best=null;
    // 합이 정확히 6학점이 되는 조합 중 과목 수가 적고 학기가 이른 것 (최대 8과목이라 전부 따져도 가볍다)
    for(let m=1;m<(1<<Math.min(L.length,8));m++){ const S=L.filter((_,i)=>m&(1<<i)); if(S.reduce((a,c)=>a+pgCr(c.codes),0)!==R) continue;
      if(!best||S.length<best.length) best=S; }
    if(!best){ best=[]; let sum=0; L.forEach(c=>{ if(sum<R){ best.push(c); sum+=pgCr(c.codes); } }); }   // 정확히 6이 안 되면 앞에서부터
    best.forEach(c=>out.push(row('학부 인정','Recognized Major Course',c)));
  }
  return out;
}
// 이수기간 — 적은 교과목의 첫 학기 시작 ~ 마지막 학기 끝 (예: '2025. 03. ~ 2026. 06.')
function pgCertPeriod(rows){
  const M=rows.map(r=>semMonths(r.term)).filter(Boolean); if(!M.length) return '';
  const a=M.map(m=>m[0]).sort((x,y)=>x[0]-y[0]||x[1]-y[1])[0], b=M.map(m=>m[1]).sort((x,y)=>y[0]-x[0]||y[1]-x[1])[0];
  const f=v=>v[0]+'. '+String(v[1]).padStart(2,'0')+'.'; return f(a)+' ~ '+f(b);
}
