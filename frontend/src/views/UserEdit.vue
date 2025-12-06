<template>
  <div class="w-full h-full overflow-y-auto overflow-x-hidden bg-[#FDFDFD] pb-[78px]">
    <!-- 메인 컨텐츠 -->
    <div class="main-content">
      <div class="content-wrapper">
        <h2 class="page-title">회원 정보 수정</h2>

        <div class="input-fields">
          <input type="text" v-model="userData.nickname" placeholder="닉네임" class="input-field" />
          <input type="text" v-model="userData.id" placeholder="아이디" class="input-field input-disabled" readonly />

          <div class="password-wrapper">
            <input
              :type="showPassword ? 'text' : 'password'"
              v-model="userData.password"
              placeholder="비밀번호"
              class="input-field"
              autocomplete="new-password"
            />
            <button type="button" @click="togglePassword" class="eye-button">
              <svg v-if="showPassword" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
              <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                <line x1="1" y1="1" x2="23" y2="23"></line>
              </svg>
            </button>
          </div>

          <div class="password-wrapper">
            <input
              :type="showPasswordConfirm ? 'text' : 'password'"
              v-model="userData.passwordConfirm"
              placeholder="비밀번호 확인"
              class="input-field"
              autocomplete="new-password"
            />
            <button type="button" @click="togglePasswordConfirm" class="eye-button">
              <svg v-if="showPasswordConfirm" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
              <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                <line x1="1" y1="1" x2="23" y2="23"></line>
              </svg>
            </button>
          </div>

          <input type="text" v-model="userData.height" placeholder="키 (cm)" class="input-field" />
          <input type="text" v-model="userData.weight" placeholder="몸무게 (kg)" class="input-field" />
        </div>

        <button @click="handleSubmit" class="submit-button">수정</button>

        <div class="bottom-buttons">
          <button @click="openLogoutModal" class="text-button">로그아웃</button>
          <button @click="openDeleteModal" class="text-button">회원 탈퇴</button>
        </div>
      </div>
    </div>

    <!-- 로그아웃 모달 -->
    <div v-if="modalType === 'logout'" class="modal-overlay">
      <div class="modal-box">
        <p>로그아웃 됩니다</p>
        <div class="modal-buttons">
          <button class="modal-btn confirm" @click="confirmLogout">확인</button>
          <button class="modal-btn cancel" @click="closeModal">취소</button>
        </div>
      </div>
    </div>

    <!-- 회원 탈퇴 1 -->
    <div v-if="modalType === 'delete1'" class="modal-overlay">
      <div class="modal-box">
        <p>회원탈퇴 하시겠습니까?</p>
        <div class="modal-buttons">
          <button class="modal-btn confirm" @click="openDeleteSecondModal">확인</button>
          <button class="modal-btn cancel" @click="closeModal">취소</button>
        </div>
      </div>
    </div>

    <!-- 회원 탈퇴 2 -->
    <div v-if="modalType === 'delete2'" class="modal-overlay">
      <div class="modal-box">
        <p>확인을 누르시면 회원이 탈퇴됩니다<br />정말 탈퇴하시겠습니까?</p>
        <div class="modal-buttons">
          <button class="modal-btn confirm" @click="confirmDelete">확인</button>
          <button class="modal-btn cancel" @click="closeModal">취소</button>
        </div>
      </div>
    </div>

    <!-- 회원 탈퇴 완료 -->
    <div v-if="modalType === 'deleteComplete'" class="modal-overlay">
      <div class="modal-box">
        <p class="modal-text">회원이 탈퇴되었습니다.</p>
        <div class="modal-btn-wrapper">
          <button class="modal-btn confirm" @click="goToLogin">확인</button>
        </div>
      </div>
    </div>

    <!-- 수정 완료 모달 -->
    <div v-if="modalType === 'editComplete'" class="modal-overlay">
      <div class="modal-box">
        <p class="modal-text">회원 정보가 수정되었습니다.</p>
        <div class="modal-btn-wrapper">
          <button class="modal-btn confirm" @click="closeModal">확인</button>
        </div>
      </div>
    </div>
  </div>
  
  <BottomNav />
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import BottomNav from '@/components/BottomNav.vue'

const router = useRouter()

const userData = ref({
  nickname: '',
  id: '',
  password: '',
  passwordConfirm: '',
  height: '',
  weight: ''
})

const showPassword = ref(false)
const showPasswordConfirm = ref(false)
const modalType = ref(null)

// 회원정보 불러오기
onMounted(async () => {
  try {
    const userId = localStorage.getItem('user_id')
    console.log("UserEdit - localStorage의 user_id:", userId) // 디버깅
    console.log("UserEdit - localStorage 전체:", localStorage) // 디버깅
    
    if (!userId) {
      alert('로그인이 필요합니다.')
      router.push('/login')
      return
    }

    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
    const res = await fetch(`${apiUrl}/api/user/${userId}`)
    const data = await res.json()

    console.log("UserEdit - API 응답 데이터:", data) // 디버깅

    if (res.ok) {
      userData.value.nickname = data.username || ''
      userData.value.id = data.email || ''
      userData.value.height = data.height ? String(data.height) : ''
      userData.value.weight = data.weight ? String(data.weight) : ''
      
      console.log("UserEdit - 설정된 userData:", userData.value) // 디버깅
    } else {
      console.error('API 오류:', data)
    }
  } catch (error) {
    console.error('회원정보 조회 오류:', error)
  }
})

// 비밀번호 토글
const togglePassword = () => showPassword.value = !showPassword.value
const togglePasswordConfirm = () => showPasswordConfirm.value = !showPasswordConfirm.value

// 회원정보 수정
const handleSubmit = async () => {
  try {
    // 비밀번호 길이 검증
    if (userData.value.password && userData.value.password.length < 6) {
      alert('비밀번호는 최소 6자 이상이어야 합니다.')
      return
    }

    // 비밀번호 확인
    if (userData.value.password && userData.value.password !== userData.value.passwordConfirm) {
      alert('비밀번호가 일치하지 않습니다.')
      return
    }

    const userId = localStorage.getItem('user_id')
    const updateData = {
      username: userData.value.nickname,
      height: userData.value.height ? parseFloat(userData.value.height) : null,
      weight: userData.value.weight ? parseFloat(userData.value.weight) : null,
    }

    // 비밀번호가 입력된 경우에만 포함
    if (userData.value.password) {
      updateData.password = userData.value.password
    }

    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
    const res = await fetch(`${apiUrl}/api/user/${userId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updateData),
    })

    if (res.ok) {
      modalType.value = 'editComplete'
      // 비밀번호 필드 초기화
      userData.value.password = ''
      userData.value.passwordConfirm = ''
    } else {
      const data = await res.json()
      alert(data.error || '수정 실패')
    }
  } catch (error) {
    console.error('회원정보 수정 오류:', error)
    alert('수정에 실패했습니다.')
  }
}

// 로그아웃
const confirmLogout = () => {
  localStorage.removeItem('user_id')
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
  router.push('/login')
}

// 회원탈퇴
const confirmDelete = async () => {
  try {
    const userId = localStorage.getItem('user_id')
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
    const res = await fetch(`${apiUrl}/api/user/${userId}`, {
      method: 'DELETE',
    })

    if (res.ok) {
      modalType.value = 'deleteComplete'
    } else {
      alert('회원 탈퇴에 실패했습니다.')
    }
  } catch (error) {
    console.error('회원 탈퇴 오류:', error)
    alert('회원 탈퇴에 실패했습니다.')
  }
}

// 모달
const openLogoutModal = () => modalType.value = 'logout'
const openDeleteModal = () => modalType.value = 'delete1'
const openDeleteSecondModal = () => modalType.value = 'delete2'
const closeModal = () => modalType.value = null

const goToLogin = () => {
  localStorage.clear()
  router.push('/login')
}
</script>

<style src="../assets/user-edit.css" scoped></style>
