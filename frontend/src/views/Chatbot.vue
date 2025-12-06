<template>
  <div class="w-full h-full overflow-hidden flex flex-col bg-[#FDFDFD]">
    <header class="top-bar flex-shrink-0">
      <div class="top-meta">
        <button class="icon-btn" @click="goBack">
          <img :src="arrowIcon" alt="뒤로가기" />
        </button>
        <span class="top-breadcrumb">챗봇</span>
      </div>
    </header>

    <div class="date-chip flex-shrink-0">{{ todayLabel }}</div>

    <div class="chat-container flex-1 overflow-y-auto">
      <div class="messages" ref="messagesRef">
        <div
          v-for="(m, idx) in messages"
          :key="idx"
          class="msg-row"
          :class="m.sender"
        >
          <div class="avatar" :class="m.sender">
            <img
              :src="m.sender === 'bot' ? botIcon : userIcon"
              :alt="m.sender === 'bot' ? '챗봇' : '사용자'"
            />
          </div>

          <div class="bubble" :class="m.sender">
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
import { ref, onMounted, nextTick, computed } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";
import QuickButtons from "../components/QuickButtons.vue";
import BottomNav from "../components/BottomNav.vue";
import arrowIcon from "../assets/icons/arrow-left.svg";
import botIcon from "../assets/icons/챗봇아이콘.svg";
import userIcon from "../assets/icons/마이아이콘.svg";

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

const router = useRouter();

const messages = ref([]);
const currentButtons = ref([]);
const messagesRef = ref(null);
const toArray = (val) => (Array.isArray(val) ? val : []); // 배열이 아니면 빈 배열
const logApi = (label, data) => console.info(`[CHATBOT] ${label}:`, data);
const todayLabel = computed(() => {
  const now = new Date();
  const yy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yy}년 ${mm}월 ${dd}일`;
});

const addMessage = async (text, sender = "bot") => {
  messages.value.push({ text, sender });
  await nextTick();
  if (messagesRef.value) {
    messagesRef.value.scrollTop = messagesRef.value.scrollHeight;
  }
};

async function loadRootMenu() {
  try {
    const res = await axios.get("/api/chat/start");
    logApi('chat/start', res.data);
    addMessage(res.data?.message || '안녕하세요!', "bot");
    const options = toArray(res.data?.options);
    if (options.length) {
      currentButtons.value = options.map((o) => ({
        label: o.label,
        id: o.id,
      }));
    } else {
      console.warn('Chat start API: options가 배열이 아닙니다.', res.data);
      currentButtons.value = [];
    }
  } catch (error) {
    console.error('loadRootMenu 오류:', error);
    addMessage('오류가 발생했습니다. 다시 시도해주세요.', 'bot');
  }
}

/* ---------------------------------------------------------- */
/*                           onSelect                          */
/* ---------------------------------------------------------- */
async function onSelect(btn) {
  /* 1. 운동 리스트 */
  if (btn.id === 1 && !btn.type) {
    await addMessage("운동 리스트", "user");
    try {
      const res = await axios.get("/api/exercise/menu");
      logApi('exercise/menu', res.data);
      await addMessage("두 가지 보기 방식이 있어요.", "bot");
      const options = toArray(res.data?.options);
      currentButtons.value = options.map((o) => ({
        label: o.label || o.name,
        id: o.id,
        ...o
      }));
      if (currentButtons.value.length === 0) {
        console.warn('Exercise menu API: options가 비어있습니다.', res.data);
      }
    } catch (error) {
      console.error('Exercise menu 오류:', error);
      addMessage('운동 리스트를 불러올 수 없습니다.', 'bot');
    }
    return;
  }

  /* 2. 스트레칭 */
  if (btn.id === 2 && !btn.type) {
    await addMessage("스트레칭 알려줘", "user");
    try {
      const res = await axios.get("/api/stretch/body-parts");
      logApi('stretch/body-parts', res.data);
      await addMessage("어느 부위를 풀까요?", "bot");
      const parts = toArray(res.data?.parts);
      currentButtons.value = parts.map((p) => ({
        label: p,
        type: "stretch-part",
      }));
    } catch (error) {
      console.error('Stretch body-parts 오류:', error);
      addMessage('스트레칭 부위를 불러올 수 없습니다.', 'bot');
    }
    return;
  }

  /* 3. 노래 추천 → 운동 종류 선택 */
  if (btn.id === 3 && !btn.type) {
    await addMessage("노래 추천해줘", "user");
    try {
      const res = await axios.get("/api/music/types");
      logApi('music/types', res.data);

      await addMessage("운동 종류를 골라주세요.", "bot");

      const types = toArray(res.data?.types);
      currentButtons.value = types.map((t) => ({
        label: LABEL_KR[t.key] || t.label,
        category: t.key,
        type: "music-type",
      }));

      if (currentButtons.value.length === 0) {
        console.warn('Music types API: types가 비어있습니다.', res.data);
        addMessage('지금은 음악 종류를 불러올 수 없습니다.', 'bot');
      }
    } catch (error) {
      console.error('Music types 오류:', error);
      addMessage('음악 종류를 불러올 수 없습니다.', 'bot');
      currentButtons.value = [];
    }
    return;
  }

  /* 운동 리스트 → 부위별 */
  if (btn.id === "body" || btn.label === "부위별") {
    await addMessage("부위별", "user");
    try {
      const res = await axios.get("/api/exercise/body-parts");
      logApi('exercise/body-parts', res.data);
      await addMessage("어느 부위를 보고 싶나요?", "bot");
      const parts = toArray(res.data?.parts);
      currentButtons.value = parts.map((p) => ({
        label: p,
        type: "exercise-part",
      }));
      if (currentButtons.value.length === 0) {
        console.warn('Exercise body-parts API: parts가 비어있습니다.', res.data);
        addMessage('지금은 부위를 불러올 수 없습니다.', 'bot');
      }
    } catch (error) {
      console.error('Exercise body-parts 오류:', error);
      addMessage('부위를 불러올 수 없습니다.', 'bot');
      currentButtons.value = [];
    }
    return;
  }

  /* 운동 리스트 → 카테고리별 */
  if (btn.id === "category" || btn.label === "카테고리별") {
    await addMessage("카테고리별", "user");
    try {
      const res = await axios.get("/api/exercise/categories");
      logApi('exercise/categories', res.data);
      await addMessage("어떤 종류를 볼까요?", "bot");
      const categories = toArray(res.data?.categories);
      currentButtons.value = categories.map((c) => ({
        label: c,
        type: "exercise-category",
      }));
      if (currentButtons.value.length === 0) {
        console.warn('Exercise categories API: categories가 비어있습니다.', res.data);
        addMessage('지금은 카테고리를 불러올 수 없습니다.', 'bot');
      }
    } catch (error) {
      console.error('Exercise categories 오류:', error);
      addMessage('카테고리를 불러올 수 없습니다.', 'bot');
      currentButtons.value = [];
    }
    return;
  }

  /* 운동 → 부위 선택 */
  if (btn.type === "exercise-part") {
    try {
      const res = await axios.get("/api/exercise/by-body", {
        params: { part: btn.label },
      });
      logApi('exercise/by-body', res.data);

      await addMessage(`${btn.label} 운동 보여줘`, "user");
      await addMessage(`${btn.label} 관련 운동들이에요.`, "bot");

      const items = toArray(res.data?.items);
      currentButtons.value = items.map((i) => ({
        label: i.name,
        type: "exercise-detail",
      }));
      if (currentButtons.value.length === 0) {
        console.warn('Exercise by-body API: items가 비어있습니다.', res.data);
        addMessage('지금은 운동 목록을 불러올 수 없습니다.', 'bot');
      }
    } catch (error) {
      console.error('Exercise by-body 오류:', error);
      addMessage('운동 목록을 불러올 수 없습니다.', 'bot');
      currentButtons.value = [];
    }
    return;
  }

  /* 운동 → 카테고리 선택 */
  if (btn.type === "exercise-category") {
    try {
      const res = await axios.get("/api/exercise/by-category", {
        params: { category: btn.label },
      });
      logApi('exercise/by-category', res.data);

      await addMessage(`${btn.label} 운동 보여줘`, "user");
      await addMessage(`${btn.label} 관련 운동입니다.`, "bot");

      const items = toArray(res.data?.items);
      currentButtons.value = items.map((i) => ({
        label: i.name,
        type: "exercise-detail",
      }));
      if (currentButtons.value.length === 0) {
        console.warn('Exercise by-category API: items가 비어있습니다.', res.data);
        addMessage('지금은 운동 목록을 불러올 수 없습니다.', 'bot');
      }
    } catch (error) {
      console.error('Exercise by-category 오류:', error);
      addMessage('운동 목록을 불러올 수 없습니다.', 'bot');
      currentButtons.value = [];
    }
    return;
  }

  /* 운동 상세 */
  if (btn.type === "exercise-detail") {
    try {
      const res = await axios.get("/api/exercise/detail", {
        params: { name: btn.label },
      });
      logApi('exercise/detail', res.data);

      const d = res.data || {};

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
    } catch (error) {
      console.error('Exercise detail 오류:', error);
      addMessage('운동 상세 정보를 불러올 수 없습니다.', 'bot');
      currentButtons.value = [{ label: "🏠 메인", id: "home" }];
    }
    return;
  }

  /* 스트레칭 → 부위 선택 */
  if (btn.type === "stretch-part") {
    try {
      const res = await axios.get("/api/stretch/by-body", {
        params: { part: btn.label },
      });
      logApi('stretch/by-body', res.data);

      await addMessage(`${btn.label} 스트레칭 보여줘`, "user");
      await addMessage(`${btn.label} 스트레칭 목록입니다.`, "bot");

      const items = toArray(res.data?.items);
      currentButtons.value = items.map((i) => ({
        label: i.name,
        type: "stretch-detail",
      }));
      if (currentButtons.value.length === 0) {
        console.warn('Stretch by-body API: items가 비어있습니다.', res.data);
        addMessage('지금은 스트레칭 목록을 불러올 수 없습니다.', 'bot');
      }
    } catch (error) {
      console.error('Stretch by-body 오류:', error);
      addMessage('스트레칭 목록을 불러올 수 없습니다.', 'bot');
      currentButtons.value = [];
    }
    return;
  }

  /* 스트레칭 상세 */
  if (btn.type === "stretch-detail") {
    try {
      const res = await axios.get("/api/stretch/detail", {
        params: { name: btn.label },
      });
      logApi('stretch/detail', res.data);

      const s = res.data || {};

      const text = `
📌 ${s.name}

🫀 부위: ${s.muscle_group}

━━━━━━━━━━━
📘 요약
${s.description}
    `.trim();

      await addMessage(text, "bot");
      currentButtons.value = [{ label: "🏠 메인", id: "home" }];
    } catch (error) {
      console.error('Stretch detail 오류:', error);
      addMessage('스트레칭 상세 정보를 불러올 수 없습니다.', 'bot');
      currentButtons.value = [{ label: "🏠 메인", id: "home" }];
    }
    return;
  }

  /* 음악 → 분위기 선택 */
  if (btn.type === "music-type") {
    try {
      const res = await axios.get("/api/music/moods");
      logApi('music/moods', res.data);

      await addMessage(`${LABEL_KR[btn.category]} 음악`, "user");
      await addMessage("분위기를 골라주세요!", "bot");

      const moods = toArray(res.data?.moods);
      currentButtons.value = moods.map((m) => ({
        label: LABEL_KR[m.key] || m.label,
        category: btn.category,
        mood: m.key,
        type: "music-mood",
      }));
      if (currentButtons.value.length === 0) {
        console.warn('Music moods API: moods가 비어있습니다.', res.data);
        addMessage('지금은 분위기를 불러올 수 없습니다.', 'bot');
      }
    } catch (error) {
      console.error('Music moods 오류:', error);
      addMessage('분위기를 불러올 수 없습니다.', 'bot');
      currentButtons.value = [];
    }
    return;
  }

  /* 음악 추천 */
  if (btn.type === "music-mood") {
    await addMessage(
      `${LABEL_KR[btn.category]} · ${LABEL_KR[btn.mood]} 음악 추천해줘`,
      "user"
    );
    try {
      const res = await axios.post("/api/music/recommend", {
        category: btn.category,
        mood: btn.mood,
      });
      logApi('music/recommend', res.data);

      const tracks = toArray(res.data?.tracks);
      const txt = tracks.map((t) => `• ${t.title} — ${t.artist}`).join("\n");
      await addMessage("추천 음악이에요:\n\n" + (txt || '추천 결과가 없습니다.'), "bot");

      currentButtons.value = [{ label: "🏠 메인", id: "home" }];
    } catch (error) {
      console.error('Music recommend 오류:', error);
      addMessage('음악을 추천할 수 없습니다.', 'bot');
      currentButtons.value = [{ label: "🏠 메인", id: "home" }];
    }
    return;
  }

  /* 메인 */
  if (btn.id === "home") {
    await loadRootMenu();
    return;
  }
}

onMounted(() => {
  loadRootMenu();
});

function goBack() {
  router.push('/home')
}
</script>

<style scoped>
.chat-page {
  height: 100%;
  padding: 0;
  background: linear-gradient(180deg, #ffffff 0%, #f9fbfa 100%);
  display: flex;
  flex-direction: column;
  position: relative;
  box-sizing: border-box;
}

.chat-page .top-bar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px;
  background: linear-gradient(180deg, #ffffff 0%, #f9fbfa 100%);
  z-index: 10;
  align-items: flex-start;
}

.chat-page .top-meta {
  display: flex !important;
  align-items: center !important;
  gap: 8px !important;
  color: #212121 !important;
  font-size: 14px !important;
  justify-content: flex-start !important;
  text-align: left !important;
  width: auto !important;
  margin-top: 16px !important;
}

.icon-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.icon-btn img {
  width: 20px;
  height: 20px;
  filter: brightness(0) saturate(100%) invert(52%) sepia(5%) saturate(455%) hue-rotate(131deg) brightness(90%) contrast(87%);
}

.top-breadcrumb {
  font-weight: 500;
  text-align: left;
}

.date-chip {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
  border-radius: 16px;
  background: #F5F5F5;
  color: #666666;
  font-size: 13px;
  margin: 90px auto 16px;
  width: fit-content;
}

.chat-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
  min-height: 0;
  padding: 0 16px 78px;
}

.messages {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-right: 4px;
  min-width: 0;
}

.msg-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  min-width: 0;
}

.msg-row.user {
  flex-direction: row-reverse;
}

.avatar {
  width: 35px;
  height: 35px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #e8f5f2;
  box-shadow: inset 0 0 0 1px #d7ebe6;
  overflow: hidden;
}

.avatar img {
  object-fit: contain;
}

.avatar.bot img {
  width: 17.5px;
  height: 20.12px;
}

.avatar.user img {
  width: 14.58px;
  height: 18.75px;
}

.bubble {
  max-width: calc(100% - 60px);
  padding: 12px 16px;
  border-radius: 16px;
  background: #ffffff;
  border: 1px solid #e6edeb;
  white-space: pre-wrap;
  overflow-wrap: break-word;
  word-break: break-word;
  overflow-wrap: anywhere;
  color: #3c4042;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.04);
}

.bubble.user {
  background: #89d5c9;
  border-color: #89d5c9;
  color: #ffffff;
  box-shadow: 0 6px 18px rgba(137, 213, 201, 0.32);
}

.msg-row.user .bubble {
  border-top-right-radius: 6px;
}

.text {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-word;
  overflow-wrap: anywhere;
  font-family: "Pretendard", "Noto Sans KR", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}
</style>
