<script setup>
import { reactive, computed, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const form = reactive({
  username: '',
  email: '',
  password: '',
  password_ok: '',
  gender: '', // 'male' | 'female' | ''
  birth_date: '',
  height: '',
  weight: '',
})

const errors = reactive({
  email: '',
  password: '',
  password_ok: '',
})

// 비밀번호 보기/숨기기 상태
const showPassword = ref(false)
const showPasswordOk = ref(false)

// 대문자를 소문자로 변환해서 받기
const formatId = () => {
  if (!form.email) return
  form.email = form.email.toLowerCase()
}

// 백엔드 연동
const validateId = () => {
  const id = form.email

  if (!id) {
    errors.email = '아이디를 입력해 주세요.'
    return
  }
  if (id.length < 4) {
    errors.email = '아이디는 4자 이상이어야 합니다.'
    return
  }
  if (id.length > 20) {
    errors.email = '아이디는 20자 이내로 입력해 주세요.'
    return
  }
  if (!/^[a-z0-9]+$/.test(id)) {
    errors.email = '아이디는 소문자 영어와 숫자만 사용할 수 있습니다.'
    return
  }

  errors.email = ''
}

const validatePassword = () => {
  if (!form.password) {
    errors.password = '비밀번호를 입력해 주세요.'
  } else if (form.password.length < 6) {
    errors.password = '비밀번호는 6자 이상이어야 해요.'
  } else {
    errors.password = ''
  }
  validatePasswordOk()
}

const validatePasswordOk = () => {
  if (!form.password_ok) {
    errors.password_ok = '비밀번호 확인을 입력해 주세요.'
  } else if (form.password_ok !== form.password) {
    errors.password_ok = '비밀번호가 일치하지 않아요.'
  } else {
    errors.password_ok = ''
  }
}

// ⭐⭐⭐ 실제 회원가입 API 호출 부분
const handleSubmit = async (e) => {
  e.preventDefault()
  validateId()
  validatePassword()
  validatePasswordOk()

  if (isNextDisabled.value) return

  try {
    const res = await fetch("http://localhost:3000/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: form.email,
        password: form.password,
        username: form.username,
        gender: form.gender,               // 추가
        birth_date: form.birth_date,       // 추가
        height: form.height,               // 추가
        weight: form.weight,               // 추가
      }),
    })

    const data = await res.json()

    if (!res.ok) {
      alert(data.error || "회원가입 실패!")
      return
    }

    // 회원가입 성공 시 완료 페이지로 이동 (username 전달)
    router.push({
      path: '/signup/ok',
      query: { username: form.username || form.email }
    })

  } catch (err) {
    console.error(err)
    alert("서버 연결 오류!")
  }
}

// 다음 버튼 비활성 조건
const isNextDisabled = computed(() => {
  return (
    !form.email ||
    !form.password ||
    !form.password_ok ||
    !!errors.email ||
    !!errors.password ||
    !!errors.password_ok
  )
})
</script>

<template>
  <div class="min-h-screen bg-[#FDFDFD] flex justify-center">
    <div class="w-full min-w-[320px] max-w-[393px] min-h-screen bg-[#FDFDFD] px-6">
      <header class="pt-8 pb-4 flex items-center gap-2">
        <button type="button" class="w-6 h-6 flex items-center justify-center text-[#B0B0B0]">
          <svg viewBox="0 0 24 24" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M15 18L9 12L15 6" />
          </svg>
        </button>
        <span class="text-[20px] leading-6 text-[#B0B0B0] font-normal"> 회원가입 </span>
      </header>

      <div class="mt-2 mb-8">
        <div class="w-full max-w-[333px] mx-auto flex gap-6">
          <div class="flex-1 h-[5px] rounded-full bg-[#89D5C9] border border-[#89D5C9]" />
          <div class="flex-1 h-[5px] rounded-full bg-transparent border border-[#89D5C9]" />
        </div>
      </div>

      <form @submit="handleSubmit" class="space-y-2.5 pb-10">
        <p class="text-[12px] leading-[14px] text-[#C4C4C4] pl-[6px] mb-[4px]">
          * 표시가 된 부분은 필수 입력사항이에요.
        </p>

        <!-- 닉네임 -->
        <div class="relative">
          <div class="h-[60px] w-full max-w-[333px] mx-auto rounded-[20px]
            border border-[#C4C4C4] bg-white flex items-center pl-[35px] pr-6">
            <input v-model="form.username" type="text" placeholder="닉네임"
              class="w-full outline-none bg-transparent text-[16px] placeholder:text-[#C4C4C4]" />
          </div>
        </div>

        <!-- 아이디 -->
        <div class="relative">
          <div class="h-[60px] w-full max-w-[333px] mx-auto rounded-[20px]
            border border-[#C4C4C4] bg-white flex items-center pl-[35px] pr-6">
            <input v-model="form.email" @input="formatId" @blur="validateId" placeholder="아이디"
              class="w-full outline-none bg-transparent text-[16px] placeholder:text-[#C4C4C4]" />
          </div>
          <p v-if="errors.email" class="absolute left-[35px] bottom-1 text-[11px] text-[#E53935]">
            {{ errors.email }}
          </p>
        </div>

        <!-- 비밀번호 -->
        <div class="relative">
          <div class="h-[60px] w-full max-w-[333px] mx-auto rounded-[20px]
            border border-[#C4C4C4] bg-white flex items-center pl-[35px] pr-6">
            <input v-model="form.password" :type="showPassword ? 'text' : 'password'" @blur="validatePassword"
              placeholder="비밀번호" class="w-full bg-transparent outline-none text-[16px] placeholder:text-[#C4C4C4]" />

            <button type="button" class="ml-2 flex items-center justify-center" @click="showPassword = !showPassword">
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

          <p v-if="errors.password" class="absolute left-[35px] bottom-1 text-[11px] text-[#E53935]">
            {{ errors.password }}
          </p>
        </div>

        <!-- 비밀번호 확인 -->
        <div class="relative">
          <div class="h-[60px] w-full max-w-[333px] mx-auto rounded-[20px]
            border border-[#C4C4C4] bg-white flex items-center pl-[35px] pr-6">
            <input v-model="form.password_ok" :type="showPasswordOk ? 'text' : 'password'" @blur="validatePasswordOk"
              placeholder="비밀번호 확인" class="w-full bg-transparent outline-none text-[16px] placeholder:text-[#C4C4C4]" />

            <button type="button" class="ml-2 flex items-center justify-center" @click="showPasswordOk = !showPasswordOk">
              <svg v-if="showPasswordOk" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C4C4C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                <line x1="1" y1="1" x2="23" y2="23"></line>
              </svg>
              <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C4C4C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            </button>
          </div>

          <p v-if="errors.password_ok" class="absolute left-[35px] bottom-1 text-[11px] text-[#E53935]">
            {{ errors.password_ok }}
          </p>
        </div>

        <!-- 성별 -->
        <div class="w-full max-w-[333px] mx-auto flex gap-[9px]">
          <button type="button" @click="form.gender = form.gender === 'male' ? '' : 'male'"
            class="flex-1 h-[60px] rounded-[20px] border text-[16px]" :class="form.gender === 'male'
              ? 'bg-[#89D5C9] text-white border-[#89D5C9]'
              : 'bg-white text-[#C4C4C4] border-[#C4C4C4]'">
            남성
          </button>

          <button type="button" @click="form.gender = form.gender === 'female' ? '' : 'female'"
            class="flex-1 h-[60px] rounded-[20px] border text-[16px]" :class="form.gender === 'female'
              ? 'bg-[#89D5C9] text-white border-[#89D5C9]'
              : 'bg-white text-[#C4C4C4] border-[#C4C4C4]'">
            여성
          </button>
        </div>

        <!-- 생년월일 -->
        <div class="relative">
          <div class="h-[60px] w-full max-w-[333px] mx-auto rounded-[20px]
            border border-[#C4C4C4] bg-white flex items-center pl-[35px] pr-6">
            <input 
              v-model="form.birth_date" 
              type="date" 
              class="birth-date-input w-full outline-none bg-transparent text-[16px]"
              :class="form.birth_date ? 'text-[#757575]' : 'text-[#C4C4C4]'"
              onfocus="(this.type='date')"
            />
            <span v-if="!form.birth_date" class="absolute left-[35px] pointer-events-none text-[16px] text-[#C4C4C4]">생년월일</span>
          </div>
        </div>

        <!-- 키 -->
        <div class="relative">
          <div class="h-[60px] w-full max-w-[333px] mx-auto rounded-[20px]
            border border-[#C4C4C4] bg-white flex items-center pl-[35px] pr-6">
            <input v-model="form.height" type="number" min="0" placeholder="키"
              class="w-full outline-none bg-transparent text-[16px] placeholder:text-[#C4C4C4]" />
          </div>
        </div>

        <!-- 몸무게 -->
        <div class="relative">
          <div class="h-[60px] w-full max-w-[333px] mx-auto rounded-[20px]
            border border-[#C4C4C4] bg-white flex items-center pl-[35px] pr-6">
            <input v-model="form.weight" type="number" min="0" placeholder="몸무게"
              class="w-full outline-none bg-transparent text-[16px] placeholder:text-[#C4C4C4]" />
          </div>
        </div>

        <!-- 다음 버튼 -->
        <div class="pt-4">
          <button type="submit" class="w-full max-w-[333px] h-[60px] mx-auto block rounded-[20px]
            text-[18px] bg-[#89D5C9] text-white">
            다음
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.birth-date-input::-webkit-calendar-picker-indicator {
  opacity: 0.5;
  cursor: pointer;
}

.birth-date-input::-webkit-datetime-edit-text,
.birth-date-input::-webkit-datetime-edit-month-field,
.birth-date-input::-webkit-datetime-edit-day-field,
.birth-date-input::-webkit-datetime-edit-year-field {
  color: transparent;
}

.birth-date-input:focus::-webkit-datetime-edit-text,
.birth-date-input:focus::-webkit-datetime-edit-month-field,
.birth-date-input:focus::-webkit-datetime-edit-day-field,
.birth-date-input:focus::-webkit-datetime-edit-year-field {
  color: #757575;
}
</style>
