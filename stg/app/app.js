/* app.js — 홈 화면에 설치한 앱에서만 동작 (브라우저로 열면 아무 일도 하지 않는다 · 2026-12-10)
   새 창(target=_blank)으로 여는 우리 화면 링크를 같은 창에서 연다.
   아이폰은 새 창이 앱 밖에서 열리면 로그인이 이어지지 않을 수 있어서다.
   구글폼·시트 등 바깥 주소와 배점 기준표(돌아가기 버튼 없음)는 원래대로 새 창에 둔다. */
(function () {
  var app = window.navigator.standalone === true ||
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  if (!app) return;
  var base = new URL('./', location.href).href;
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var a = e.target.closest && e.target.closest('a[target="_blank"]');
    if (!a || a.href.indexOf(base) !== 0 || /mileage_criteria\.html/.test(a.href)) return;
    e.preventDefault();
    location.href = a.href;
  });
})();
