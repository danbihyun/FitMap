import express from "express";
import axios from "axios";
import dotenv from "dotenv";
import xml2js from "xml2js";

dotenv.config();
const router = express.Router();

// 전국 전체 시설 캐싱용
let facilityCache = null;

/**
 * 공공데이터 API에서 전국 체육시설 조회
 * @response { facilities: Array<Facility> }
 * Facility: { id, name, addr, lat, lng, category, gu }
 */
router.get("/all", async (req, res) => {
  try {
    if (facilityCache) {
      return res.json({ count: facilityCache.length, facilities: facilityCache });
    }

    const API_URL =
      "https://apis.data.go.kr/B551014/SRVC_API_SFMS_FACI/TODZ_API_SFMS_FACI";

    const response = await axios.get(API_URL, {
      params: {
        serviceKey: process.env.PUBLIC_DATA_API_KEY || "f66afd4f73c17cf772cff6bf3fa5d2c1ced8cc87b316451ff889c4f4641b4cb4",
        pageNo: 1,
        numOfRows: 10000,
        resultType: "XML"
      }
    });

    // XML → JSON 변환
    const xml = response.data;
    const parser = new xml2js.Parser({ explicitArray: false });
    const json = await parser.parseStringPromise(xml);

    const items = json.response?.body?.items?.item || [];
    
    // 데이터 정규화 및 좌표 변환
    const normalizedFacilities = (Array.isArray(items) ? items : [items]).map((item, idx) => ({
      id: item.rdnmadr ? item.rdnmadr.replace(/\s+/g, "_") + "_" + idx : `facility_${idx}`,
      name: item.fcltynm || "이름없음",
      addr: item.rdnmadr || item.lnmadr || "주소없음",
      gu: item.sggname || "구명없음",
      category: item.indutype || "카테고리",
      lat: parseFloat(item.latitude) || 37.5665,
      lng: parseFloat(item.longitude) || 126.9780,
      tel: item.repphoneno || "",
      rawData: item
    })).filter(f => f.lat && f.lng);

    facilityCache = normalizedFacilities;
    
    console.log(`✅ 공공시설 ${normalizedFacilities.length}건 로드됨`);
    return res.json({ count: normalizedFacilities.length, facilities: normalizedFacilities });

  } catch (err) {
    console.error("❌ 공공시설 API 오류:", err?.response?.data || err?.message || err);
    return res.status(500).json({ error: "Failed to fetch facility data", message: err?.message });
  }
});

export default router;
