<template>
  <div class="chat-page">
    <div class="chat-container">
      <div class="messages" ref="messagesRef">

        <div
          v-for="(m, idx) in messages"
          :key="idx"
          class="msg-row"
          :class="m.sender"
        >
          <div class="avatar">
            <span v-if="m.sender === 'bot'">💙</span>
            <span v-else>❤️</span>
          </div>

          <div class="bubble">
            <pre class="text">{{ m.text }}</pre>
          </div>
        </div>

      </div>

      <QuickButtons :buttons="currentButtons" @select="onSelect" />
    </div>

    <BottomNav />
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from "vue";
import axios from "axios";
import QuickButtons from "../components/QuickButtons.vue";
import BottomNav from "../components/BottomNav.vue";

/* 🔥 영어 → 한국어 매핑 (서버 key 기반, 모두 소문자) */
const LABEL_KR = {
  cardio: "유산소",
  strength: "근력운동",
  stretch: "스트레칭",
  balance: "균형 운동",
  sports: "스포츠",
  daily: "일상 활동",

  upbeat: "업비트",
  focused: "집중",
  chill: "차분",
};

const messages = ref([]);
const currentButtons = ref([]);
const messagesRef = ref(null);

const addMessage = async (text, sender = "bot") => {
  messages.value.push({ text, sender });
  await nextTick();
  if (messagesRef.value) {
    messagesRef.value.scrollTop = messagesRef.value.scrollHeight;
  }
};

async function loadRootMenu() {
  const res = await axios.get("/api/chat/start");
  addMessage(res.data.message, "bot");
  currentButtons.value = res.data.options.map((o) => ({
    label: o.label,
    id: o.id,
  }));
}

/* ---------------------------------------------------------- */
/*                           onSelect                          */
/* ---------------------------------------------------------- */
async function onSelect(btn) {

  /* 1. 운동 리스트 */
  if (btn.id === 1 || btn.label === "운동 리스트") {
    await addMessage("운동 리스트", "user");
    const res = await axios.get("/api/exercise/menu");
    await addMessage("두 가지 보기 방식이 있어요.", "bot");
    currentButtons.value = res.data.options;
    return;
  }

  /* 2. 스트레칭 */
  if (btn.id === 2 || btn.label === "스트레칭") {
    await addMessage("스트레칭 알려줘", "user");
    const res = await axios.get("/api/stretch/body-parts");
    await addMessage("어느 부위를 풀까요?", "bot");
    currentButtons.value = res.data.parts.map((p) => ({
      label: p,
      type: "stretch-part",
    }));
    return;
  }

  /* 3. 노래 추천 → 운동 종류 선택 */
  if (btn.id === 3 || btn.label === "노래 추천") {
    await addMessage("노래 추천해줘", "user");
    const res = await axios.get("/api/music/types");

    await addMessage("운동 종류를 골라주세요.", "bot");

    currentButtons.value = res.data.types.map((t) => ({
      label: LABEL_KR[t.key] || t.label,  // 한국어 표시
      category: t.key,                     // 서버로 보낼 key (영어)
      type: "music-type",
    }));
    return;
  }

  /* 운동 리스트 → 부위별 */
  if (btn.id === "body" || btn.label === "부위별") {
    await addMessage("부위별", "user");
    const res = await axios.get("/api/exercise/body-parts");
    await addMessage("어느 부위를 보고 싶나요?", "bot");
    currentButtons.value = res.data.parts.map((p) => ({
      label: p,
      type: "exercise-part",
    }));
    return;
  }

  /* 운동 리스트 → 카테고리별 */
  if (btn.id === "category" || btn.label === "카테고리별") {
    await addMessage("카테고리별", "user");
    const res = await axios.get("/api/exercise/categories");
    await addMessage("어떤 종류를 볼까요?", "bot");
    currentButtons.value = res.data.categories.map((c) => ({
      label: c,
      type: "exercise-category",
    }));
    return;
  }

  /* 운동 → 부위 선택 */
  if (btn.type === "exercise-part") {
    const res = await axios.get("/api/exercise/by-body", {
      params: { part: btn.label },
    });

    await addMessage(`${btn.label} 운동 보여줘`, "user");
    await addMessage(`${btn.label} 관련 운동들이에요.`, "bot");

    currentButtons.value = res.data.items.map((i) => ({
      label: i.name,
      type: "exercise-detail",
    }));
    return;
  }

  /* 운동 → 카테고리 선택 */
  if (btn.type === "exercise-category") {
    const res = await axios.get("/api/exercise/by-category", {
      params: { category: btn.label },
    });

    await addMessage(`${btn.label} 운동 보여줘`, "user");
    await addMessage(`${btn.label} 관련 운동입니다.`, "bot");

    currentButtons.value = res.data.items.map((i) => ({
      label: i.name,
      type: "exercise-detail",
    }));
    return;
  }

  /* 운동 상세 */
  if (btn.type === "exercise-detail") {
    const res = await axios.get("/api/exercise/detail", {
      params: { name: btn.label },
    });

    const d = res.data;

    const text = `
📌 ${d.name}

🫀 부위: ${d.muscle_group}
🔥 난이도: ${LABEL_KR[d.difficulty] || d.difficulty}
⚡ MET: ${d.met_value ?? "정보 없음"}
🧮 1분당 칼로리: ${d.kcal_per_min}

━━━━━━━━━━━
📘 요약
${d.description}
    `.trim();

    await addMessage(text, "bot");
    currentButtons.value = [{ label: "🏠 메인", id: "home" }];
    return;
  }

  /* 스트레칭 → 부위 선택 */
  if (btn.type === "stretch-part") {
    const res = await axios.get("/api/stretch/by-body", {
      params: { part: btn.label },
    });

    await addMessage(`${btn.label} 스트레칭 보여줘`, "user");
    await addMessage(`${btn.label} 스트레칭 목록입니다.`, "bot");

    currentButtons.value = res.data.items.map((i) => ({
      label: i.name,
      type: "stretch-detail",
    }));
    return;
  }

  /* 스트레칭 상세 */
  if (btn.type === "stretch-detail") {
    const res = await axios.get("/api/stretch/detail", {
      params: { name: btn.label },
    });

    const s = res.data;

    const text = `
📌 ${s.name}

🫀 부위: ${s.muscle_group}

━━━━━━━━━━━
📘 요약
${s.description}
    `.trim();

    await addMessage(text, "bot");
    currentButtons.value = [{ label: "🏠 메인", id: "home" }];
    return;
  }

  /* 음악 → 분위기 선택 */
  if (btn.type === "music-type") {
    const res = await axios.get("/api/music/moods");

    await addMessage(`${LABEL_KR[btn.category]} 음악`, "user");
    await addMessage("분위기를 골라주세요!", "bot");

    currentButtons.value = res.data.moods.map((m) => ({
      label: LABEL_KR[m.key] || m.label, // 화면 표시
      category: btn.category,           // 영어 유지
      mood: m.key,                      // 영어 유지
      type: "music-mood",
    }));
    return;
  }

  /* 음악 추천 */
  if (btn.type === "music-mood") {
    await addMessage(
      `${LABEL_KR[btn.category]} · ${LABEL_KR[btn.mood]} 음악 추천해줘`,
      "user"
    );

    const res = await axios.post("/api/music/recommend", {
      category: btn.category,
      mood: btn.mood,
    });

    const tracks = res.data.tracks || [];
    const txt = tracks.map((t) => `• ${t.title} — ${t.artist}`).join("\n");
    await addMessage("추천 음악이에요:\n\n" + txt, "bot");

    currentButtons.value = [{ label: "🏠 메인", id: "home" }];
    return;
  }

  /* 메인 */
  if (btn.id === "home") {
    messages.value = [];
    currentButtons.value = [];
    await loadRootMenu();
    return;
  }
}

onMounted(() => {
  loadRootMenu();
});
</script>

<style scoped>
/* CSS 동일 */
.chat-page {
  max-width: 430px;
  margin: 0 auto;
  min-height: 100vh;
  padding: 12px 12px 80px;
  background: #ffffff;
}

.chat-container {
  display: flex;
  flex-direction: column;
  height: calc(100vh - 100px);
}

.messages {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-bottom: 8px;
}

.msg-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.msg-row.user {
  flex-direction: row-reverse;
}

.avatar {
  width: 40px;
  height: 40px;
  background: #ffffff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  box-shadow: 0 0 4px rgba(0,0,0,0.15);
}

.bubble {
  max-width: 85%;
  padding: 12px 16px;
  border-radius: 18px;
  background: #f2f6f7;
  white-space: pre-wrap;
  overflow-wrap: break-word;
}

.msg-row.user .bubble {
  background: #8edacd;
}

.text {
  margin: 0;
  font-size: 14px;
}
</style>
