<template>
  <div class="app-frame find-pw-screen">
    <div class="top-space"></div>

    <!-- 상단 헤더 -->
    <div class="header">
      <img
        src="@/assets/icons/arrow-left.svg"
        class="back-icon"
        @click="$router.back()"
      />
      <h2 class="title">비밀번호 찾기</h2>
    </div>

    <!-- 안내문 -->
    <p class="desc">본인 확인을 위해 아이디와 닉네임을 입력해주세요.</p>

    <!-- 입력 + 버튼 -->
    <div class="form-box">
      <div class="input-wrap" style="margin-top: 10px;">
        <input
          v-model="email"
          type="text"
          placeholder="아이디"
        />
      </div>

      <div class="input-wrap">
        <input
          v-model="username"
          type="text"
          placeholder="닉네임"
        />
      </div>

      <button class="mint-btn" @click="findPw">
        다음
      </button>
    </div>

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
import { useRouter } from "vue-router";
import ErrorModal from "@/components/ErrorModal.vue";

const router = useRouter();

const email = ref("");
const username = ref("");

const showError = ref(false);
const errorMessage = ref("");

async function findPw() {
  if (!email.value || !username.value) {
    errorMessage.value = "모든 정보를 입력해주세요.";
    showError.value = true;
    return;
  }

  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    const res = await axios.post(`${apiUrl}/api/find-password`, {
      email: email.value,
      username: username.value,
    });

    if (res.data.ok) {
      router.push(`/reset-pw/${res.data.user_id}`);
    } else {
      errorMessage.value = "정보가 일치하지 않습니다.";
      showError.value = true;
    }
  } catch (error) {
    errorMessage.value = "서버 오류가 발생했습니다.";
    showError.value = true;
  }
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
  background: white;
}

/* 헤더 */
.header {
  display: flex;
  align-items: center;
  padding: 0 20px;
  margin-top: 4px;
  background: white;
  position: relative;
  z-index: 10;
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

/* 안내문 */
.desc {
  margin-top: 16px;
  padding: 0 20px;
  font-size: 14px;
  color: #8a8a8a;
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
  background: white;

  display: flex;
  align-items: center;
  padding: 0 20px;
  margin-bottom: 14px;
}

.input-wrap input {
  width: 100%;
  border: none;
  outline: none;
  font-size: 16px;
}

/* 버튼 */
.mint-btn {
  width: 333px;
  height: 60px;
  background: #89d5c9;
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
