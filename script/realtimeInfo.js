// ==========================================================================
// [모듈 2] UI 이벤트 렌더링 컨트롤러 (realtimeInfo.js)
// - 화면 스타일은 css/style.css의 .weather-* 클래스가 담당하므로
//   이 파일은 구조(HTML)와 데이터 바인딩에만 집중합니다.
// - [추가 실습] <html lang>을 읽어 한국어/영어 페이지 모두에서 동작합니다.
// ==========================================================================

// 상대 경로를 통해 weatherAPI.js 모듈에서 핵심 API 헬퍼 함수를 불러옵니다.
import { getLiveWeather } from './weatherAPI.js';

// 영어 페이지(lang="en") 여부에 따라 안내 문구 세트를 선택합니다.
const EN = document.documentElement.lang === 'en';
const MSG = {
    placeholder: EN ? 'Select a city to see its coordinates. 🌍'
                    : '도시를 선택하시면 좌표와 실시간 날씨가 표시됩니다. 🌍',
    loading:     EN ? 'Fetching live weather data...'
                    : '실시간 기상 데이터 분석 중...',
    station:     EN ? 'Station Info' : '관측소 정보',
    temp:        EN ? 'Temperature:' : '기온:',
    humidity:    EN ? '💧 Humidity:' : '💧 습도:',
    coords:      EN ? 'Coordinates: Lat' : '경위도: 위도',
    lon:         EN ? '| Lon' : '| 경도',
    errorTitle:  EN ? '⚠️ Failed to download weather data.'
                    : '⚠️ 날씨 정보를 다운로드하지 못했습니다.',
    errorSub:    EN ? 'Unstable connection to the weather satellite'
                    : '기상 관측 위성 연결 불안정'
};

// DOM 제어 요소를 선택합니다.
const citySelect = document.querySelector('#city-select');
const weatherBox = document.querySelector('#weather-box');

// 드롭다운 도시 선택 변경시 트리거되는 이벤트 핸들러 바인딩
citySelect.addEventListener('change', async function (event) {
    const selectedValue = event.target.value;

    // 1. 도시를 고르지 않은 초기 미선택 상태 대응 뷰포트
    if (selectedValue === "none") {
        weatherBox.innerHTML = `
            <div class="weather-placeholder">${MSG.placeholder}</div>
        `;
        return;
    }

    // 위도, 경도 문자열 스플릿 가공
    const coords = selectedValue.split(',');
    const lat = coords[0];
    const lon = coords[1];

    // 선택된 도시명 추출
    const cityName = citySelect.options[citySelect.selectedIndex].text;

    // 2. 대기 과정 중 "로딩 중... ⏳" 시각적 피드백 출력
    weatherBox.innerHTML = `
        <div class="weather-loading">
            <span class="spinner">⏳</span> ${MSG.loading}
        </div>
    `;

    // 3. 임포트한 getLiveWeather 함수를 사용해 비동기로 데이터 호출
    const weatherData = await getLiveWeather(lat, lon);

    if (weatherData) {
        const temp = weatherData.temp;
        const humidity = weatherData.humidity;

        // 실시간 온도에 따라 어울리는 아이콘과 포인트 테마 색상 동적 결정
        let tempIcon = "⛅";
        let themeColor = "#10b981"; // 기본 에메랄드 그린

        if (temp >= 25) {
            tempIcon = "☀️";
            themeColor = "#f97316"; // 뜨거운 오렌지
        } else if (temp < 10) {
            tempIcon = "❄️";
            themeColor = "#3b82f6"; // 시원한 블루
        }

        // 대시보드 템플릿에 실시간 기상 주입 후 화면 드로잉
        weatherBox.innerHTML = `
            <div class="weather-card">
                <h4>📍 ${cityName} ${MSG.station}</h4>
                <div class="weather-body">
                    <p>
                        <span>${MSG.temp}</span>
                        <strong style="color: ${themeColor}; font-size: 1.1rem; font-weight: 700;">
                            ${tempIcon} ${temp}°C
                        </strong>
                    </p>
                    <p>
                        ${MSG.humidity} <strong class="humidity">${humidity}%</strong>
                    </p>
                    <div class="weather-coords">
                        ${MSG.coords} ${lat} ${MSG.lon} ${lon}
                    </div>
                </div>
            </div>
        `;
    } else {
        // 통신 트러블 발생 시 복귀 가이드 노출
        weatherBox.innerHTML = `
            <div class="weather-error">
                ${MSG.errorTitle}<br>
                <small>${MSG.errorSub}</small>
            </div>
        `;
    }
});
