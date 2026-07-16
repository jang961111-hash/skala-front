// ==========================================================================
// [모듈 2] UI 이벤트 렌더링 컨트롤러 (realtimeInfo.js)
// ==========================================================================

// 상대 경로를 통해 weatherAPI.js 모듈에서 핵심 API 헬퍼 함수를 불러옵니다.
import { getLiveWeather } from './weatherAPI.js';

// DOM 제어 요소를 선택합니다.
const citySelect = document.querySelector('#city-select');
const weatherBox = document.querySelector('#weather-box');

// 드롭다운 도시 선택 변경시 트리거되는 이벤트 핸들러 바인딩
citySelect.addEventListener('change', async function(event) {
    const selectedValue = event.target.value;
    
    // 1. 도시를 고르지 않은 초기 미선택 상태 대응 뷰포트
    if (selectedValue === "none") {
        weatherBox.innerHTML = `
            <div style="color: #8a8a93; font-size: 0.9rem; text-align: center; padding: 20px 0;">
                도시를 선택하시면 좌표와 실시간 날씨가 표시됩니다. 🌍
            </div>
        `;
        return;
    }

    // 위도, 경도 문자열 스플릿 가공
    const coords = selectedValue.split(',');
    const lat = coords[0];
    const lon = coords[1];
    
    // 선택된 한글 도시명 추출
    const cityName = citySelect.options[citySelect.selectedIndex].text;

    // 2. 대기 과정 중 "로딩 중... ⏳" 시각적 피드백 출력
    weatherBox.innerHTML = `
        <div style="text-align: center; padding: 25px 0; color: #60a5fa; font-size: 0.95rem; font-weight: 500;">
            <span style="display: inline-block; animation: spin 1s linear infinite; margin-right: 6px;">⏳</span> 
            실시간 기상 데이터 분석 중...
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

        // 다크모드 대시보드 템플릿에 실시간 기상 주입 후 화면 드로잉
        weatherBox.innerHTML = `
            <div style="
                background-color: #121214; 
                border: 1px solid #2a2a30; 
                padding: 20px; 
                border-radius: 12px; 
                margin-top: 15px;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
                transition: transform 0.3s ease;
            ">
                <h4 style="margin: 0 0 12px 0; color: #ffffff; font-size: 1.05rem; display: flex; align-items: center; gap: 8px;">
                    📍 ${cityName} 관측소 정보
                </h4>
                <div style="border-top: 1px solid #222226; padding-top: 12px; font-size: 0.9rem;">
                    <p style="margin: 8px 0; color: #e2e2e6; display: flex; align-items: center; gap: 6px;">
                        <span>기온:</span> 
                        <strong style="color: ${themeColor}; font-size: 1.1rem; font-weight: 700;">
                            ${tempIcon} ${temp}°C
                        </strong>
                    </p>
                    <p style="margin: 8px 0; color: #e2e2e6;">
                        💧 습도: <strong style="color: #60a5fa; font-weight: 700;">${humidity}%</strong>
                    </p>
                    <div style="margin-top: 12px; padding-top: 8px; border-top: 1px dashed #222226; color: #8a8a93; font-size: 0.75rem;">
                        경위도: 위도 ${lat} | 경도 ${lon}
                    </div>
                </div>
            </div>
        `;
    } else {
        // 통신 트러블 발생 시 복귀 가이드 노출
        weatherBox.innerHTML = `
            <div style="
                color: #ef4444; 
                font-size: 0.9rem; 
                text-align: center; 
                padding: 15px; 
                border: 1px dashed #ef4444; 
                border-radius: 10px;
                background-color: rgba(239, 68, 68, 0.05);
            ">
                ⚠️ 날씨 정보를 다운로드하지 못했습니다.<br>
                <small style="color: #8a8a93; display: block; margin-top: 4px;">기상 관측 위성 연결 불안정</small>
            </div>
        `;
    }
});