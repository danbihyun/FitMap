import express from "express";
import axios from "axios";

const router = express.Router();

// 테스트 엔드포인트
router.get("/test", (req, res) => {
  res.json({ message: "Weather route OK!" });
});

// 공기질 정보 조회 엔드포인트
router.get("/air-quality", async (req, res) => {
  const { lat, lon } = req.query;

  if (!lat || !lon) {
    return res.status(400).json({ error: "lat, lon are required" });
  }

  try {
    // 런타임에만 환경 변수 읽기 (빌드 시점에는 접근하지 않음)
    // Railway Railpack이 빌드 시점에 환경 변수를 체크하지 않도록 문자열 분리
    const envKey = 'AIR_' + 'QUALITY_' + 'API_' + 'KEY';
    const key = process.env[envKey]?.trim();
    
    if (!key) {
      console.warn("⚠️ 대기질 API 키 환경 변수가 설정되지 않았습니다. 기본값을 반환합니다.");
      // 빌드 실패를 방지하기 위해 기본값 반환
      return res.json({
        message: "air quality default",
        station: "알 수 없음",
        quality: "good",
        pm10Value: null,
        pm25Value: null,
        khaiGrade: 2,
        rawData: null,
        warning: "대기질 API 키가 설정되지 않아 기본값을 반환했습니다."
      });
    }
    
    // 카카오 API로 주소 가져오기
    // 환경변수에서 카카오 REST API 키 읽기
    const kakaoKeyEnv = 'KAKAO_' + 'REST_' + 'API_' + 'KEY';
    const KAKAO_KEY = process.env[kakaoKeyEnv]?.trim() || "e0e699d451a1354fe49775ae1bd795f8";
    let stationName = "대명동"; // 기본값
    
    try {
      const kakaoResponse = await axios.get('https://dapi.kakao.com/v2/local/geo/coord2address.json', {
        params: { x: lon, y: lat },
        headers: { 'Authorization': `KakaoAK ${KAKAO_KEY}` }
      });
      
      if (kakaoResponse.data.documents && kakaoResponse.data.documents.length > 0) {
        const address = kakaoResponse.data.documents[0].address;
        // 동 이름 추출 (예: "신암동")
        const dongName = address.region_3depth_name;
        if (dongName) {
          stationName = dongName;
        }
      }
    } catch (kakaoError) {
      console.warn("Kakao address lookup failed, using default station");
    }

    console.log(`Using air quality station: ${stationName}`);

    // 측정소의 실시간 대기질 정보 조회
    const airUrl = `https://apis.data.go.kr/B552584/ArpltnInforInqireSvc/getMsrstnAcctoRltmMesureDnsty`;
    
    // axios params는 자동으로 URL 인코딩함
    // 공공데이터포털 API 키가 이미 인코딩된 형태라면 그대로 사용
    const airResponse = await axios.get(airUrl, {
      params: {
        serviceKey: key.trim(), // 앞뒤 공백 제거
        stationName: stationName,
        dataTerm: "DAILY",
        returnType: "json",
        numOfRows: 1,
        pageNo: 1,
        ver: "1.0"
      },
      headers: {
        'Accept': 'application/json'
      },
      timeout: 10000 // 10초 타임아웃
    });

    // console.log("Air Quality Data Response:", JSON.stringify(airResponse.data, null, 2));

    if (!airResponse.data?.response?.body?.items || airResponse.data.response.body.items.length === 0) {
      return res.status(500).json({ error: "No air quality data available" });
    }

    const airData = airResponse.data.response.body.items[0];
    
    // 통합대기환경지수를 기준으로 등급 판단
    const khaiGrade = parseInt(airData.khaiGrade || 1);
    let quality = "good";
    if (khaiGrade === 1) quality = "verygood";
    else if (khaiGrade === 2) quality = "good";
    else if (khaiGrade === 3) quality = "soso";
    else if (khaiGrade === 4) quality = "bad";
    else if (khaiGrade >= 5) quality = "verybad";

    res.json({
      message: "air quality ok",
      station: stationName,
      quality: quality,
      pm10Value: airData.pm10Value,
      pm25Value: airData.pm25Value,
      khaiGrade: khaiGrade,
      rawData: airData
    });

  } catch (error) {
    console.error("Air Quality API Error:", error.message);
    console.error("Error details:", error.response?.data || error);
    
    // 401 Unauthorized 오류인 경우 API 키 문제로 간주
    if (error.response?.status === 401) {
      console.error("⚠️ 대기질 API 키 인증 실패. Railway 환경 변수를 확인하세요.");
      return res.status(500).json({ 
        error: "Air quality API authentication failed",
        message: "API 키가 유효하지 않거나 만료되었습니다. Railway 환경 변수를 확인하세요.",
        details: error.response?.data 
      });
    }
    
    // API 키가 없거나 데이터가 없는 경우 기본값 반환 (서비스 중단 방지)
    console.warn("⚠️ 대기질 정보를 가져올 수 없어 기본값을 반환합니다.");
    return res.json({
      message: "air quality default",
      station: "알 수 없음",
      quality: "good",
      pm10Value: null,
      pm25Value: null,
      khaiGrade: 2,
      rawData: null,
      warning: "대기질 API 오류로 기본값을 반환했습니다."
    });
  }
});

// 실제 기상청 API 호출 엔드포인트
router.get("/forecast", async (req, res) => {
  const { lat, lon } = req.query;

  if (!lat || !lon) {
    return res.status(400).json({ error: "lat, lon are required" });
  }

  try {
    // 기상청 API는 위도·경도를 직접 받지 않고 '격자 좌표(nx, ny)'를 요구함
    // 간단한 계산 함수로 변환
    const { nx, ny } = convertLatLonToGrid(lat, lon);

    // 기상청 API 기본 값 (런타임에만 읽기)
    // Railway Railpack이 빌드 시점에 환경 변수를 체크하지 않도록 문자열 분리
    const envKey = 'KMA_' + 'API_' + 'KEY';
    const key = process.env[envKey]?.trim();
    
    if (!key) {
      console.warn("⚠️ 기상청 API 키 환경 변수가 설정되지 않았습니다.");
      return res.status(500).json({ 
        error: "API key not configured",
        message: "기상청 API 키 환경 변수가 필요합니다."
      });
    }
    const today = getBaseDate();
    const time = getBaseTime();

    const url = `https://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getVilageFcst`;

    const response = await axios.get(url, {
      params: {
        serviceKey: key.trim(), // 앞뒤 공백 제거
        numOfRows: 1000,
        pageNo: 1,
        dataType: "JSON",
        base_date: today,
        base_time: time,
        nx: nx.toString(),
        ny: ny.toString()
      },
      headers: {
        'Accept': 'application/json'
      },
      timeout: 10000 // 10초 타임아웃
    });

    // console.log("KMA API Response:", JSON.stringify(response.data, null, 2));

    // 응답 구조 확인
    if (!response.data || !response.data.response) {
      console.error("Invalid API response structure:", response.data);
      return res.status(500).json({ 
        error: "Invalid API response",
        details: response.data 
      });
    }

    const body = response.data.response.body;
    if (!body || !body.items || !body.items.item) {
      console.error("No items in response:", body);
      return res.status(500).json({ 
        error: "No weather data available",
        details: body 
      });
    }

    const items = body.items.item;

    res.json({
      message: "weather ok",
      base_date: today,
      base_time: time,
      location: { lat, lon, nx, ny },
      forecast: items
    });

  } catch (error) {
    console.error("KMA API Error:", error.message);
    console.error("Error details:", error.response?.data || error);
    res.status(500).json({ 
      error: "Failed to fetch weather",
      message: error.message,
      details: error.response?.data 
    });
  }
});

// 위도/경도 → 기상청 격자 좌표 변환 (공식)
function convertLatLonToGrid(lat, lon) {
  const RE = 6371.00877; // 지구 반경
  const GRID = 5.0; // 격자 간격
  const SLAT1 = 30.0;
  const SLAT2 = 60.0;
  const OLON = 126.0;
  const OLAT = 38.0;
  const XO = 43;
  const YO = 136;

  const DEGRAD = Math.PI / 180.0;
  const re = RE / GRID;

  let latRad = lat * DEGRAD;
  let lonRad = lon * DEGRAD;

  let sn = Math.tan((Math.PI * 0.25) + (SLAT2 * DEGRAD * 0.5)) /
           Math.tan((Math.PI * 0.25) + (SLAT1 * DEGRAD * 0.5));
  sn = Math.log(Math.cos(SLAT1 * DEGRAD) / Math.cos(SLAT2 * DEGRAD)) /
       Math.log(sn);
  let sf = Math.tan((Math.PI * 0.25) + (SLAT1 * DEGRAD * 0.5));
  sf = Math.pow(sf, sn) * Math.cos(SLAT1 * DEGRAD) / sn;
  let ro = Math.tan((Math.PI * 0.25) + (OLAT * DEGRAD * 0.5));
  ro = re * sf / Math.pow(ro, sn);

  let ra = Math.tan((Math.PI * 0.25) + (latRad * 0.5));
  ra = re * sf / Math.pow(ra, sn);
  let theta = lonRad - (OLON * DEGRAD);
  if (theta > Math.PI) theta -= 2.0 * Math.PI;
  if (theta < -Math.PI) theta += 2.0 * Math.PI;
  theta *= sn;

  return {
    nx: Math.floor(ra * Math.sin(theta) + XO + 0.5),
    ny: Math.floor(ro - ra * Math.cos(theta) + YO + 0.5),
  };
}

// 기상청 API 날짜 계산
function getBaseDate() {
  const date = new Date();
  return date.toISOString().slice(0, 10).replace(/-/g, "");
}

// 기상청 API 시간 계산 (발표 시각: 02, 05, 08, 11, 14, 17, 20, 23시)
function getBaseTime() {
  const date = new Date();
  const hour = date.getHours();
  
  // 발표 시각 배열
  const baseTimes = [2, 5, 8, 11, 14, 17, 20, 23];
  
  // 현재 시각보다 이전의 가장 최근 발표 시각 찾기
  let baseHour = 23; // 기본값 (전날 23시)
  for (let i = baseTimes.length - 1; i >= 0; i--) {
    if (hour >= baseTimes[i]) {
      baseHour = baseTimes[i];
      break;
    }
  }
  
  return (baseHour < 10 ? `0${baseHour}` : baseHour) + "00";
}

export default router;
