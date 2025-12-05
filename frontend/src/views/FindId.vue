<template>
  <div class="app-frame find-id-screen">
    <div class="top-space"></div>

    <!-- 상단 네비 / 제목 -->
    <div class="header">
      <img
        src="@/assets/icons/arrow-left.svg"
        class="back-icon"
        @click="$router.back()"
      />
      <h2 class="title">아이디 찾기</h2>
    </div>

    <!-- 안내문 -->
    <p class="desc">가입 시 사용한 닉네임을 입력해주세요.</p>

    <!-- 입력 + 버튼 영역 -->
    <div class="form-box">
      <div class="input-wrap">
        <input
          v-model="username"
          type="text"
          placeholder="닉네임"
        />
      </div>

      <button class="mint-btn" @click="findId">
        아이디 찾기
      </button>
    </div>

    <!-- 성공 모달 -->
    <Teleport to="body">
      <Modal v-if="showModal" @close="goNext" @apply="goNext">
        <template #content>
          <p>
            회원님의 아이디는<br />
            <strong>{{ foundEmail }}</strong> 입니다.
          </p>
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
import { useRouter } from "vue-router";

const router = useRouter();

const username = ref("");
const foundEmail = ref("");
const showModal = ref(false);

const showError = ref(false);
const errorMessage = ref("");

async function findId() {
  if (!username.value) {
    errorMessage.value = "닉네임을 입력해주세요.";
    showError.value = true;
    return;
  }

  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    const res = await axios.post(`${apiUrl}/api/find-id`, { 
      username: username.value 
    });

    console.log("API 응답:", res.data); // 디버깅용

    if (res.data.ok) {
      foundEmail.value = res.data.email;
      showModal.value = true;
    } else {
      errorMessage.value = "해당 닉네임으로 등록된 아이디가 없습니다.";
      showError.value = true;
    }
  } catch (error) {
    console.error("API 에러:", error); // 디버깅용
    errorMessage.value = "서버 오류가 발생했습니다.";
    showError.value = true;
  }
}

function goNext() {
  showModal.value = false;
  router.push("/login");
}
</script>

<style scoped>
.app-frame {
  width: 100%;
  min-height: 100vh;
  background: #fdfdfd;
  position: relative;
}

/* 상단 영역 */
.header {
  display: flex;
  align-items: center;
  padding: 0 20px;
  margin-top: 4px;
}

/* 뒤로가기 아이콘 (더 연하게, iOS 느낌) */
.back-icon {
  width: 22px;
  cursor: pointer;
  filter: brightness(0) saturate(0%) opacity(0.6); 
  /* 회색톤 아이콘처럼 보이게 */
}

/* 제목 (연하고 부드러운 그레이 느낌) */
.title {
  margin-left: 12px;     /* ← 아이콘과 텍스트 간격 */
  font-size: 20px;
  font-weight: 400;      /* 400 = 정상 두께, 훨씬 부드러움 */
  color: #6f6f6f;        /* 2번 사진보다 밝음 — 첫 번째 사진 스타일로 근접 */
  letter-spacing: -0.2px;
}



/* 안내문 */
.desc {
  margin-top: 18px;
  padding: 0 20px;
  font-size: 14px;
  color: #8a8a8a;
}

/* 폼 전체 래퍼 */
.form-box {
  margin-top: 28px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* 입력창: 333 × 60 통일 */
.input-wrap {
  width: 333px;
  height: 60px;
  border-radius: 20px;
  border: 1px solid #e5e5e5;
  background: #ffffff;

  display: flex;
  align-items: center;
  padding: 0 20px;
  margin-bottom: 16px;
}

.input-wrap input {
  width: 100%;
  border: none;
  outline: none;
  font-size: 16px;
  color: #333;
}

.input-wrap input::placeholder {
  color: #c2c2c2;
}

/* 버튼: 333 × 60 통일 */
.mint-btn {
  width: 333px;
  height: 60px;
  margin-top: 8px;

  background: #89d5c9;
  color: #ffffff;

  border: none;
  border-radius: 20px;

  display: flex;
  justify-content: center;
  align-items: center;

  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
}

.mint-btn:active {
  opacity: 0.88;
}
</style>
