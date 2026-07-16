// ==========================================================================
// [모듈 1] 데이터 수집 전담 API 엔진 (weatherAPI.js)
// ==========================================================================

/**
 * Open-Meteo API 서버로부터 특정 위도/경도의 기상 데이터를 비동기(async/await)로 가져옵니다.
 * export 키워드를 통해 외부 파일(realtimeInfo.js)에서 이 함수를 import하여 쓸 수 있습니다.
 * * @param {string} lat 위도 (Latitude)
 * @param {string} lon 경도 (Longitude)
 * @returns {Promise<{temp: number, humidity: number}|null>} 정제된 기온/습도 데이터 객체
 */
export async function getLiveWeather(lat, lon) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m`;
    
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("기상 서비스 응답이 원활하지 않습니다.");
        
        const data = await response.json();
        
        // 필요한 정량 정보만 객체 형태로 단정하게 패킹하여 리턴
        return {
            temp: data.current.temperature_2m,
            humidity: data.current.relative_humidity_2m
        };
    } catch (error) {
        console.error("❌ [API Module Error]:", error);
        return null; // 에러 감지 시 안전하게 null 반환
    }
}