// ==========================================================================
// [추가 실습] 주간/야간 테마 전환 컨트롤러 (theme.js)
// - 야간(다크) 모드가 기본이며, ☀️ 버튼을 누르면 주간(라이트) 모드로 전환됩니다.
// - 선택한 테마는 localStorage에 저장되어 페이지를 이동하거나 재방문해도 유지됩니다.
// - <head>에서 동기 로드되어 화면이 그려지기 전에 저장된 테마를 적용하므로
//   페이지 진입 시 색상이 번쩍이는 현상(FOUC)이 없습니다.
// ==========================================================================

(function () {
    // [1] 저장된 테마를 렌더링 전에 즉시 적용 (기본값: 다크)
    var saved = localStorage.getItem('theme');
    if (saved === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
    }

    // [2] DOM 로드가 끝나면 토글 버튼에 클릭 이벤트를 연결
    document.addEventListener('DOMContentLoaded', function () {
        var btn = document.getElementById('theme-toggle');
        if (!btn) return; // 토글 버튼이 없는 페이지 방어 코드

        var isEnglish = document.documentElement.lang === 'en';

        // 현재 테마에 맞춰 버튼 아이콘·설명을 갱신하는 헬퍼
        function refreshButton() {
            var isLight = document.documentElement.getAttribute('data-theme') === 'light';
            btn.textContent = isLight ? '🌙' : '☀️';
            btn.title = isEnglish
                ? (isLight ? 'Switch to dark mode' : 'Switch to light mode')
                : (isLight ? '야간 모드로 전환' : '주간 모드로 전환');
        }

        refreshButton();

        btn.addEventListener('click', function () {
            var isLight = document.documentElement.getAttribute('data-theme') === 'light';
            if (isLight) {
                document.documentElement.removeAttribute('data-theme'); // 다크(기본)로 복귀
                localStorage.setItem('theme', 'dark');
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
            }
            refreshButton();
        });
    });
})();
