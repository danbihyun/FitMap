<template>
  <div class="top-space"></div>

  <div class="container">
    <!-- 로고 -->
    <div class="logo-box">
      <img src="/images/KakaoTalk_20251116_192733948_06-Photoroom.png" class="logo-img" />
    </div>

    <!-- 로그인 폼 -->
    <form class="login-form" @submit.prevent="handleLogin">
      <!-- 아이디 -->
      <div class="form-group">
        <div class="input-wrapper">
          <svg class="input-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C4C4C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
          <input type="text" placeholder="아이디" v-model="email" />
        </div>
      </div>

      <!-- 비밀번호 -->
      <div class="form-group">
        <div class="input-wrapper">
          <svg class="input-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C4C4C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
          </svg>
          <input
            :type="showPassword ? 'text' : 'password'"
            placeholder="비밀번호"
            v-model="password"
          />

          <button type="button" class="eye-btn" @click="togglePassword">
            <svg v-if="showPassword" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C4C4C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
              <line x1="1" y1="1" x2="23" y2="23"></line>
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C4C4C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          </button>
        </div>
      </div>

      <button class="btn-login" type="submit">로그인</button>

      <div class="find-wrap">
        <button class="text-btn" type="button" @click="goFindId">아이디 찾기</button>
        <button class="text-btn" type="button" @click="goFindPw">비밀번호 찾기</button>
      </div>

      <div class="signup-text-wrap">
        <p>아직 회원이 아니신가요?</p>
      </div>
    </form>

    <!-- ⭐ 폼 밖으로 빼서 작동 100% 되는 회원가입 버튼 -->
    <button class="signup-btn" type="button" @click="goSignup">회원가입</button>
  </div>

  <div class="bottom-space"></div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const email = ref('')
const password = ref('')
const showPassword = ref(false)

const togglePassword = () => {
  showPassword.value = !showPassword.value
}

// ⭐ 로그인 API 연동
const handleLogin = async () => {
  if (!email.value || !password.value) {
    alert("아이디와 비밀번호를 입력해주세요.")
    return
  }

  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
    const res = await fetch(`${apiUrl}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email.value,
        password: password.value,
      }),
    })

    const data = await res.json()

    if (!res.ok) {
      alert(data.error || "로그인 실패")
      return
    }

    console.log("로그인 응답 데이터:", data) // 디버깅용

    // 로그인 성공 시 user_id 저장
    if (data.user_id) {
      localStorage.setItem('user_id', data.user_id)
      console.log("user_id 저장됨:", data.user_id)
    } else {
      console.error("user_id가 응답에 없음:", data)
    }
    if (data.access_token) {
      localStorage.setItem('access_token', data.access_token)
    }
    if (data.refresh_token) {
      localStorage.setItem('refresh_token', data.refresh_token)
    }

    console.log("localStorage 확인:", localStorage.getItem('user_id'))
    alert("로그인 성공!")
    router.push("/home")  // 로그인 후 이동
  } catch (err) {
    console.error(err)
    alert("서버오류 발생")
  }
}

// ⭐ 회원가입 이동
const goSignup = () => {
  router.push("/signup") // 너네 앱 기준: '/' = 회원가입
}

// ⭐ 아이디 찾기 이동
const goFindId = () => {
  router.push("/find-id")
}

// ⭐ 비밀번호 찾기 이동
const goFindPw = () => {
  router.push("/find-pw")
}
</script>

<style src="../assets/login.css"></style>

<style scoped>
.top-space {
  background-color: #ffffff;
}
</style>
