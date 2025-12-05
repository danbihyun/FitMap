<template>
  <div class="app-frame reset-pw-screen">
    <div class="top-space"></div>

    <!-- 상단 헤더 -->
    <div class="header">
      <img
        src="@/assets/icons/arrow-left.svg"
        class="back-icon"
        @click="$router.back()"
      />
      <h2 class="title">비밀번호 재설정</h2>
    </div>

    <!-- 설명 -->
    <p class="desc">새로운 비밀번호를 설정해 주세요.</p>

    <!-- 입력 + 버튼 -->
    <div class="form-box">

      <!-- 비밀번호 -->
      <div class="input-wrap">
        <input
          v-model="pw1"
          :type="showPw1 ? 'text' : 'password'"
          placeholder="비밀번호"
        />
        <button class="eye" @click="togglePw(1)">
          <span v-if="showPw1" v-html="eyeOpen"></span>
          <span v-else v-html="eyeClose"></span>
        </button>
      </div>

      <!-- 비밀번호 확인 -->
      <div class="input-wrap">
        <input
          v-model="pw2"
          :type="showPw2 ? 'text' : 'password'"
          placeholder="비밀번호 확인"
        />
        <button class="eye" @click="togglePw(2)">
          <span v-if="showPw2" v-html="eyeOpen"></span>
          <span v-else v-html="eyeClose"></span>
        </button>
      </div>

      <!-- 완료 버튼 -->
      <button class="mint-btn" @click="submitPw">
        비밀번호 설정 완료
      </button>
    </div>

    <!-- 성공 모달 -->
    <Teleport to="body">
      <Modal v-if="showSuccess" @apply="goNext" @close="goNext">
        <template #content>
          <p>비밀번호가 성공적으로 변경되었습니다.</p>
        </template>
        <template #actions>
          <button class="mint-btn" @click="goNext">확인</button>
        </template>
      </Modal>
    </Teleport>

    <!-- 에러 모달 -->
    <Teleport to="body">
      <ErrorModal
        v-if="showError"
        :message="errorMessage"
        @close="showError = false"
      />
    </Teleport>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";
import Modal from "@/components/Modal.vue";
import ErrorModal from "@/components/ErrorModal.vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const pw1 = ref("");
const pw2 = ref("");

const showSuccess = ref(false);
const showError = ref(false);
const errorMessage = ref("");

const showPw1 = ref(false);
const showPw2 = ref(false);

/* 눈 아이콘 */
const eyeOpen = `
<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22"
viewBox="0 0 24 24" fill="none" stroke="#C4C4C4" stroke-width="2"
stroke-linecap="round" stroke-linejoin="round">
<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
<circle cx="12" cy="12" r="3"></circle>
</svg>
`;

const eyeClose = `
<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22"
viewBox="0 0 24 24" fill="none" stroke="#C4C4C4" stroke-width="2"
stroke-linecap="round" stroke-linejoin="round">
<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20C5 20 1 12 1 12a18.45 
18.45 0 0 1 5.06-5.94"></path>
<path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 
18.5 0 0 1-2.16 3.19"></path>
<line x1="1" y1="1" x2="23" y2="23"></line>
</svg>
`;

function togglePw(which) {
  if (which === 1) {
    showPw1.value = !showPw1.value;
  } else {
    showPw2.value = !showPw2.value;
  }
}

async function submitPw() {
  // 값 비었을 때
  if (!pw1.value || !pw2.value) {
    errorMessage.value = "비밀번호를 입력해주세요.";
    showError.value = true;
    return;
  }

  // 비밀번호 길이 검증
  if (pw1.value.length < 6) {
    errorMessage.value = "비밀번호는 최소 6자 이상이어야 합니다.";
    showError.value = true;
    return;
  }

  // 일치하지 않을 때
  if (pw1.value !== pw2.value) {
    errorMessage.value = "비밀번호가 일치하지 않습니다.";
    showError.value = true;
    return;
  }

  try {
    // 서버 요청
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    await axios.post(`${apiUrl}/api/reset-password`, {
      user_id: Number(route.params.id),
      password: pw1.value
    });

    showSuccess.value = true;
  } catch (error) {
    errorMessage.value = "서버 오류가 발생했습니다.";
    showError.value = true;
  }
}

/* 닫기/확인 → 로그인 화면 이동 */
function goNext() {
  router.push("/login");
}
</script>

<style scoped>
.app-frame {
  width: 100%;
  min-height: 100vh;
  background: #fdfdfd;
}

/* 상단 여백 */
.top-space {
  height: 40px;
}

/* 헤더 */
.header {
  display: flex;
  align-items: center;
  padding: 0 20px;
  margin-top: 4px;
}

.back-icon {
  width: 22px;
  cursor: pointer;
  filter: brightness(0) saturate(0%) opacity(0.6);
}

.title {
  margin-left: 12px;
  font-size: 20px;
  font-weight: 400;
  color: #6f6f6f;
  letter-spacing: -0.2px;
}

/* 설명 */
.desc {
  margin-top: 16px;
  padding: 0 20px;
  font-size: 14px;
  color: #7A7A7A;
}

/* 입력/버튼 묶음 */
.form-box {
  margin-top: 26px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* 입력박스 */
.input-wrap {
  width: 333px;
  height: 60px;
  border-radius: 20px;
  border: 1px solid #E5E5E5;
  background: #fff;

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 0 20px;
  margin-bottom: 14px;
}

.input-wrap input {
  width: 100%;
  border: none;
  outline: none;
  font-size: 16px;
}

/* 아이콘 버튼 */
.eye {
  background: none;
  border: none;
  cursor: pointer;
}

/* 버튼 */
.mint-btn {
  width: 333px;
  height: 60px;

  background: #89D5C9;
  color: white;
  border-radius: 20px;
  border: none;

  display: flex;
  justify-content: center;
  align-items: center;

  font-size: 18px;
  font-weight: 600;

  margin-top: 10px;
  cursor: pointer;
}

.mint-btn:active {
  opacity: 0.88;
}
</style>
