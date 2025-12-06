import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

// .env 에 PYTHON_BASE_URL 이 없으면 기본값으로 로컬 FastAPI 주소 사용
const PYTHON_BASE_URL = process.env.PYTHON_BASE_URL || "http://localhost:8000";

console.log("🔍 PYTHON_BASE_URL 환경변수:", JSON.stringify(process.env.PYTHON_BASE_URL));

export async function callPython(path, payload = null) {
  try {
    if (!PYTHON_BASE_URL) {
      throw new Error("PYTHON_BASE_URL 환경변수가 설정되지 않았습니다.");
    }

    const url = `${PYTHON_BASE_URL}${path}`;

    let res;

    // 1) payload 없으면 -> GET
    if (payload === null || (typeof payload === "object" && Object.keys(payload).length === 0)) {
      res = await axios.get(url);
    }
    // 2) payload 있으면 -> POST
    else {
      res = await axios.post(url, payload);
    }

    return res.data;
  } catch (err) {
    const detail = err.response?.data || err.message;
    console.error("Python Server Error:", { url: `${PYTHON_BASE_URL}${path}` }, detail);
    return { error: `Python 서버 호출 실패: ${detail}` };
  }
}
