// ==========================================================================
// [최종 완성형] 비동기 API 연동 및 기상 대시보드 스크립트 (weather.js)
// ==========================================================================

/**
 * [교수님 스켈레톤 가이드] Open-Meteo 무료 API 서버로부터 비동기식 기상 데이터를 가져오는 핵심 함수
 * @param {string} lat 위도
 * @param {string} lon 경도
 * @returns {Promise<{temp: number, humidity: number}|null>} 기온과 습도 데이터 객체
 */
async function getLiveWeather(lat, lon) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m`;
    
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("서버 응답 불안정");
        
        const data = await response.json();
        
        // 필요한 핵심 기상 지표 데이터만 깔끔한 객체로 패킹해서 리턴
        return {
            temp: data.current.temperature_2m,
            humidity: data.current.relative_humidity_2m
        };
    } catch (error) {
        console.error("API 모듈 에러:", error);
        return null; // 에러 발생 시 안전하게 빈 값(null) 던지기
    }
}

// HTML DOM 요소를 정밀 선택합니다.
const citySelect = document.querySelector('#city-select');
const weatherBox = document.querySelector('#weather-box');

// 사용자가 도시 드롭다운을 바꿀 때마다 작동하는 체인지 이벤트 리스너 정의
citySelect.addEventListener('change', async function(event) {
    const selectedValue = event.target.value;
    
    // 1. 초기 미선택 상태 대응 방어 코드
    if (selectedValue === "none") {
        weatherBox.innerHTML = `
            <div style="color: #8a8a93; font-size: 0.9rem; text-align: center; padding: 20px 0;">
                도시를 선택하시면 좌표와 실시간 날씨가 표시됩니다. 🌍
            </div>
        `;
        return;
    }

    // 좌표 정보 및 도시 텍스트 추출
    const coords = selectedValue.split(',');
    const lat = coords[0];
    const lon = coords[1];
    const cityName = citySelect.options[citySelect.selectedIndex].text;

    // 2. [과제 요구사항] 서버에서 다운로드 받는 동안 화면에 "로딩 중... ⏳" 메시지 피드백 띄우기
    weatherBox.innerHTML = `
        <div style="text-align: center; padding: 25px 0; color: #60a5fa; font-size: 0.95rem; font-weight: 500;">
            <span style="display: inline-block; animation: spin 1s linear infinite; margin-right: 6px;">⏳</span> 
            실시간 날씨 데이터 수신 중...
        </div>
    `;

    // 3. 비동기 데이터 취득 및 화면 동적 렌더링
    const weatherData = await getLiveWeather(lat, lon);

    if (weatherData) {
        const temp = weatherData.temp;
        const humidity = weatherData.humidity;

        // [창의적 디벨롭] 실시간 온도에 따라 어울리는 아이콘과 포인트 테마 색상 동적 매핑
        let tempIcon = "⛅";
        let themeColor = "#10b981"; // 기본 초록

        if (temp >= 25) {
            tempIcon = "☀️";
            themeColor = "#f97316"; // 뜨거움 (오렌지)
        } else if (temp < 10) {
            tempIcon = "❄️";
            themeColor = "#3b82f6"; // 추움 (일렉트릭 블루)
        }

        // 완성된 정밀 가상 대시보드 뷰포트를 DOM(innerHTML)에 최종 주입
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
        // 네트워크 끊김 등의 기상 정보 유실 예외 처리 대응뷰 렌더링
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