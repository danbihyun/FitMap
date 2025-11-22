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
          <i class="fa-solid fa-user input-icon"></i>
          <input type="text" placeholder="아이디" v-model="email" />
        </div>
      </div>

      <!-- 비밀번호 -->
      <div class="form-group">
        <div class="input-wrapper">
          <i class="fa-solid fa-lock input-icon"></i>
          <input
            :type="showPassword ? 'text' : 'password'"
            placeholder="비밀번호"
            v-model="password"
          />

          <button type="button" class="eye-btn" @click="togglePassword">
            <i :class="showPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
          </button>
        </div>
      </div>

      <button class="btn-login" type="submit">로그인</button>

      <div class="find-wrap">
        <button class="text-btn" type="button">아이디 찾기</button>
        <button class="text-btn" type="button">비밀번호 찾기</button>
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
    const res = await fetch("http://localhost:3000/auth/login", {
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

    alert("로그인 성공!")
    router.push("/dashboard")  // 로그인 후 이동
  } catch (err) {
    console.error(err)
    alert("서버오류 발생")
  }
}

// ⭐ 회원가입 이동
const goSignup = () => {
  router.push("/signup") // 너네 앱 기준: '/' = 회원가입
}
</script>

<style src="../assets/login.css"></style>
