import express from "express";
import axios from "axios";
import dotenv from "dotenv";
import xml2js from "xml2js";

dotenv.config();
const router = express.Router();

// 전국 전체 시설 캐싱용
let facilityCache = null;

router.get("/all", async (req, res) => {
  try {
    if (facilityCache) {
      return res.json({ count: facilityCache.length, facilities: facilityCache });
    }

    const API_URL =
      "https://apis.data.go.kr/B551014/SRVC_API_SFMS_FACI/TODZ_API_SFMS_FACI";

    const response = await axios.get(API_URL, {
      params: {
        serviceKey: process.env.PUBLIC_DATA_API_KEY,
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

    facilityCache = items;
    return res.json({ count: items.length, facilities: items });

  } catch (err) {
    console.error("❌ 공공시설 API 오류:", err?.response?.data || err);
    return res.status(500).json({ error: "Failed to fetch facility data" });
  }
});

export default router;
