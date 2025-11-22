import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

// 테스트 엔드포인트
router.get("/test", (req, res) => {
  res.json({ message: "Weather route OK!" });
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

    // 기상청 API 기본 값
    const key = process.env.KMA_API_KEY;
    const today = getBaseDate();
    const time = getBaseTime();

    const url = `https://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getVilageFcst`;

    const response = await axios.get(url, {
      params: {
        serviceKey: key,
        numOfRows: 1000,
        pageNo: 1,
        dataType: "JSON",
        base_date: today,
        base_time: time,
        nx,
        ny
      }
    });

    const items = response.data.response.body.items.item;

    res.json({
      message: "weather ok",
      base_date: today,
      base_time: time,
      location: { lat, lon, nx, ny },
      forecast: items
    });

  } catch (error) {
    console.error("KMA API Error:", error);
    res.status(500).json({ error: "Failed to fetch weather" });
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

// 기상청 API 시간 계산 (매시각 30분 이후 갱신)
function getBaseTime() {
  const date = new Date();
  const hour = date.getHours();
  return (hour < 10 ? `0${hour}` : hour) + "00";
}

export default router;
