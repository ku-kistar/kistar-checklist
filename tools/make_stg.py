#!/usr/bin/env python3
"""make_stg.py — 시험용(스테이징) 화면 만들기 (작업현황 T210 · 2026-12-02)

실제 화면(저장소 맨 위 *.html · *.js · cert_assets/)을 복사해 stg/ 폴더에 시험용 화면을 만든다.

  python tools/make_stg.py            stg/ 다시 만들기
  python tools/make_stg.py --check    stg/에 실제 GAS 주소가 남았는지만 검사 (남았으면 exit 1)

시험용 화면이 실제와 다른 점
  1. 데이터허브 GAS 주소 → 이 기기에 저장된 시험용 GAS 주소 (stg/setup.html 에서 1회 입력).
     시험용 GAS 주소는 저장소에 넣지 않는다 — 공개 저장소라서. 주소가 없으면 화면이 아무것도 불러오지 않는다.
  2. 체크리스트 GAS · 외부마일리지 폼 응답 GAS → 차단 (시험용에서 실제 시트에 쓰지 않게).
     캘린더 GAS는 읽기 전용이라 그대로 둔다.
  3. 브라우저 저장소(localStorage·sessionStorage)를 「stg:」 앞머리로 분리 — 같은 주소(github.io)의
     실제 화면 로그인과 섞이지 않게.
  4. 맨 아래 빨간 띠 「시험용」 (2026-12-08 위 → 아래: 상단 고정 메뉴·로그아웃 버튼을 가려서) · 검색 차단(noindex) · 실제 주소로 가는 절대 링크는 stg/ 로 바꾼다.

stg/ 는 이 스크립트가 만든다. stg/ 안 파일을 직접 고치지 말 것 — 실제 파일을 고친 뒤 다시 만든다.
"""
import os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'stg')

HUB = 'https://script.google.com/macros/s/AKfycbz-RfQ4-4xNSY4TZS1Mx31qEogYpvKTRZ7aqQVV3csrUDCJlC6u05rNaCs7j-mlQPZo/exec'
BLOCK = {
    'AKfycbwbcXNJ-g2nq9OGcYw2SVPp6U8ccymu4_PZjqUgtleXEQVmKD35s3p7SvCpAmR4P0mH': '체크리스트 GAS',
    'AKfycbxOQp1tb6g5jWrXxpWLguD9ijxHUJciej04eUDapRivQjHwPZ2xbh7ZMZeYTNQBv-Ft': '외부마일리지 폼 응답 GAS',
}
SITE = 'https://ku-kistar.github.io/kistar-checklist/'
SKIP = {'calendar.html', 'admin_app.html'}   # 캘린더는 별개 시스템 · admin_app 은 관리자 휴대폰 설치용(T231) — 시험용 대상 아님

HUB_EXPR = "(localStorage.getItem('kistar_stg_hub')||'https://stg-not-set.invalid/exec')"
BLOCK_URL = 'https://stg-blocked.invalid/exec'
CK_EXPR = "(localStorage.getItem('kistar_stg_ck')||'" + BLOCK_URL + "')"

SHIM = """<meta name="robots" content="noindex,nofollow">
<script>/* [시험용] make_stg.py — 저장소 분리(stg:) */
(function(){var P='stg:';['localStorage','sessionStorage'].forEach(function(n){try{var s=window[n];
var g=s.getItem.bind(s),st=s.setItem.bind(s),r=s.removeItem.bind(s),k=s.key.bind(s);
s.getItem=function(x){return g(P+x)};s.setItem=function(x,v){return st(P+x,v)};s.removeItem=function(x){return r(P+x)};
s.clear=function(){for(var i=s.length-1;i>=0;i--){var y=k(i);if(y&&y.indexOf(P)===0)r(y)}};}catch(e){}});
document.addEventListener('DOMContentLoaded',function(){var b=document.createElement('div');
b.textContent='시험용(스테이징) 화면 — 실제 학생 화면이 아닙니다 · 학생에게 공유 금지'+(localStorage.getItem('kistar_stg_hub')?'':' · 시험용 GAS 주소 미설정(setup.html)');
b.style.cssText='position:fixed;bottom:0;left:0;right:0;z-index:2147483647;background:#c62828;color:#fff;font:700 12px/1.6 "Malgun Gothic",sans-serif;text-align:center;padding:2px 6px;pointer-events:none';
document.body.appendChild(b);document.body.style.paddingBottom=(parseInt(getComputedStyle(document.body).paddingBottom)||0)+22+'px';});})();
</script>
"""

SETUP = """<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>시험용 설정</title>
<style>body{font-family:"Malgun Gothic",sans-serif;max-width:560px;margin:40px auto;padding:0 16px;color:#222}
input{width:100%;padding:10px;font-size:14px;box-sizing:border-box}button{margin-top:10px;padding:10px 16px;font-size:14px}
.b{background:#c62828;color:#fff;padding:8px 12px;font-weight:700}</style></head><body>
<div class="b">시험용(스테이징) 설정 — 학생에게 공유 금지</div>
<p>이 기기에서 시험용 화면이 쓸 <b>시험용 데이터허브 GAS 주소</b>를 넣습니다. 주소는 이 브라우저에만 저장되고 저장소에는 들어가지 않습니다.</p>
<input id="u" placeholder="시험용 데이터허브 GAS 주소 https://script.google.com/macros/s/…/exec">
<input id="c" placeholder="시험용 체크리스트 GAS 주소 (없으면 비워 두기)" style="margin-top:8px">
<button onclick="save()">저장</button> <button onclick="clr()">지우기</button>
<p id="m"></p><p><a href="portal_survey.html">시험용 대문으로 →</a></p>
<script>
var K='stg:kistar_stg_hub',KC='stg:kistar_stg_ck',c=document.getElementById('c');c.value=localStorage.getItem(KC)||'';var u=document.getElementById('u'),m=document.getElementById('m');
u.value=localStorage.getItem(K)||'';
function save(){var v=u.value.trim();if(!/^https:\\/\\/script\\.google\\.com\\/macros\\/s\\/[\\w-]+\\/exec$/.test(v)){m.textContent='주소 형식이 아닙니다.';return}
if(v.indexOf('AKfycbz-'+'RfQ4')>=0){m.textContent='실제 데이터허브 주소입니다. 시험용 주소를 넣으세요.';return}
var w=c.value.trim();if(w&&!/^https:\\/\\/script\\.google\\.com\\/macros\\/s\\/[\\w-]+\\/exec$/.test(w)){m.textContent='체크리스트 주소 형식이 아닙니다.';return}
if(w.indexOf('AKfycbwb'+'cXNJ')>=0){m.textContent='실제 체크리스트 주소입니다. 시험용 주소를 넣으세요.';return}
localStorage.setItem(K,v);if(w)localStorage.setItem(KC,w);else localStorage.removeItem(KC);m.textContent='저장했습니다.'}
function clr(){localStorage.removeItem(K);localStorage.removeItem(KC);u.value='';c.value='';m.textContent='지웠습니다.'}
</script></body></html>
"""


def convert(text, is_html):
    # 1) 데이터허브 GAS 주소 — 따옴표째 식으로 바꾼다
    text = re.sub(r"(['\"])" + re.escape(HUB) + r"\1", HUB_EXPR, text)
    # 2) 막을 GAS
    for dep in BLOCK:
        text = re.sub(r"https://script\.google\.com/macros/s/" + re.escape(dep) + r"/exec", BLOCK_URL + ('#ck' if BLOCK[dep] == '체크리스트 GAS' else ''), text)
    # 2-1) 체크리스트 GAS 는 시험용 주소가 저장돼 있으면 그 주소로 (없으면 막힌 주소)
    text = re.sub(r"(['\"])" + re.escape(BLOCK_URL + '#ck') + r"\1", CK_EXPR, text)
    text = text.replace(BLOCK_URL + '#ck', BLOCK_URL)
    # 2-2) 시험용에서만 켜는 기능 (T214 학생 비밀번호)
    text = re.sub(r'(const STU_PW_ON\s*=\s*)false;', r'\1true;', text)
    # 3) 실제 사이트 절대 주소 → stg/
    text = text.replace(SITE, SITE + 'stg/')
    if is_html:
        text = re.sub(r'(<head[^>]*>)', lambda m: m.group(1) + '\n' + SHIM, text, count=1, flags=re.I)
    return text


def leftovers(path):
    t = open(path, encoding='utf-8').read()
    bad = []
    if 'AKfycbz-RfQ4' in t: bad.append('실제 데이터허브 GAS')
    for dep, name in BLOCK.items():
        if dep in t: bad.append(name)
    if re.search(re.escape(SITE) + r"(?!stg/)", t): bad.append('실제 사이트 절대 링크')
    if path.endswith('.html') and 'noindex' not in t: bad.append('noindex 없음')
    return bad


def check():
    probs = []
    for dp, _, fs in os.walk(OUT):
        for f in fs:
            if f.endswith(('.html', '.js')):
                p = os.path.join(dp, f)
                b = leftovers(p)
                if b: probs.append(os.path.relpath(p, ROOT) + ': ' + ', '.join(b))
    for p in probs: print('✘', p)
    print('검사 끝 — 문제 %d건' % len(probs))
    return 1 if probs else 0


def build():
    if os.path.isdir(OUT): shutil.rmtree(OUT)
    os.makedirs(OUT)
    n = 0
    for f in sorted(os.listdir(ROOT)):
        src = os.path.join(ROOT, f)
        if not os.path.isfile(src) or f in SKIP or not f.endswith(('.html', '.js')): continue
        t = open(src, encoding='utf-8').read()
        open(os.path.join(OUT, f), 'w', encoding='utf-8').write(convert(t, f.endswith('.html')))
        n += 1
    if os.path.isdir(os.path.join(ROOT, 'cert_assets')):
        shutil.copytree(os.path.join(ROOT, 'cert_assets'), os.path.join(OUT, 'cert_assets'))
    if os.path.isdir(os.path.join(ROOT, 'lib')):   # 외부 프로그램 사본 (글꼴은 캘린더 전용이라 뺀다)
        shutil.copytree(os.path.join(ROOT, 'lib'), os.path.join(OUT, 'lib'), ignore=shutil.ignore_patterns('pretendard'))
    open(os.path.join(OUT, 'setup.html'), 'w', encoding='utf-8').write(SETUP)
    print('stg/ 화면 %d개 + setup.html' % n)
    return check()


if __name__ == '__main__':
    sys.exit(check() if '--check' in sys.argv else build())
