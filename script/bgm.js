// ==========================================================================
// [추가 실습] 여행 앨범 배경음악(BGM) 커스텀 플레이어 (bgm.js)
// - 필수 <audio autoplay loop> 요소는 그대로 두고, 그 위에 곡 제목과
//   재생 ▶️ / 일시정지 ⏸️ 토글 버튼을 얹은 커스텀 컨트롤을 제공합니다.
// - 브라우저가 자동재생을 차단해도 audio의 play/pause 이벤트에 버튼 상태를
//   동기화하므로 아이콘이 항상 실제 재생 상태와 일치합니다.
// ==========================================================================

document.addEventListener('DOMContentLoaded', function () {
    var audio = document.getElementById('bgm');
    var btn = document.getElementById('bgm-toggle');
    if (!audio || !btn) return; // 플레이어가 없는 페이지 방어 코드

    var EN = document.documentElement.lang === 'en';

    // 현재 재생 상태에 맞춰 버튼 아이콘·접근성 라벨을 갱신하는 헬퍼
    function refreshButton() {
        if (audio.paused) {
            btn.textContent = '▶️';
            btn.setAttribute('aria-label', EN ? 'Play background music' : '배경음악 재생');
            btn.title = EN ? 'Play' : '재생';
        } else {
            btn.textContent = '⏸️';
            btn.setAttribute('aria-label', EN ? 'Pause background music' : '배경음악 일시정지');
            btn.title = EN ? 'Pause' : '일시정지';
        }
    }

    // 버튼 클릭 → 재생 중이면 멈추고, 멈춰 있으면 재생
    btn.addEventListener('click', function () {
        if (audio.paused) {
            audio.play();
        } else {
            audio.pause();
        }
    });

    // 자동재생 성공/차단, 다른 경로의 재생/정지까지 모두 버튼에 반영
    audio.addEventListener('play', refreshButton);
    audio.addEventListener('pause', refreshButton);

    refreshButton(); // 최초 진입 시 실제 상태로 아이콘 초기화
});
