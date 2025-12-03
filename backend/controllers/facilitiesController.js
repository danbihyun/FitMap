import axios from "axios";

// 🔥 너가 준 공공데이터 API 키
const SERVICE_KEY = "f66afd4f73c17cf772cff6bf3fa5d2c1ced8cc87b316451ff889c4f4641b4cb4";

// 🔥 공공데이터 전국 체육시설 API endpoint
const ENDPOINT =
  "https://apis.data.go.kr/B551014/SRVC_API_SFMS_FACI/"; 

// 전국 모두 조회 (1000개씩 끊어서 가져와서 합친다)
export const getAllFacilities = async (req, res) => {
  try {
    let page = 1;
    let allData = [];
    let totalCount = 0;

    while (true) {
      const url =
        `${ENDPOINT}list` +
        `?serviceKey=${SERVICE_KEY}` +
        `&pageNo=${page}` +
        `&numOfRows=1000` +
        `&type=json`;

      const response = await axios.get(url);

      const body = response.data?.response?.body;
      if (!body) break;

      const items = body.items || [];
      totalCount = body.totalCount || 0;

      allData = allData.concat(items);

      if (allData.length >= totalCount) break;

      page++;
    }

    res.json({
      total: allData.length,
      facilities: allData,
    });
  } catch (err) {
    console.error("시설 조회 오류:", err);
    res.status(500).json({ error: "체육시설 불러오기 실패" });
  }
};
