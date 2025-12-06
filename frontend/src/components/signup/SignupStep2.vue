<template>
  <div class="min-h-screen bg-[#FDFDFD] flex justify-center">
    <div class="w-full min-w-[320px] max-w-[393px] bg-[#FDFDFD] px-6 flex flex-col" style="height: 100vh;">
      <!-- 상단 헤더 -->
      <header class="pt-8 pb-4 flex items-center gap-2 flex-shrink-0">
        <button type="button" class="w-6 h-6 flex items-center justify-center text-[#949494]" @click="goBack">
          <svg viewBox="0 0 24 24" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M15 18L9 12L15 6" />
          </svg>
        </button>
        <span class="text-[20px] leading-6 text-[#949494] font-normal"> 회원가입 </span>
      </header>

      <!-- 진행도 바 -->
      <div class="mt-2 mb-8 flex-shrink-0">
        <div class="w-full max-w-[333px] mx-auto flex gap-6">
          <div class="flex-1 h-[5px] rounded-full bg-[#89D5C9] border border-[#89D5C9]"></div>
          <div class="flex-1 h-[5px] rounded-full bg-[#89D5C9] border border-[#89D5C9]"></div>
        </div>
      </div>

      <!-- 안내문 -->
      <div class="mb-6 flex-shrink-0">
        <p class="font-medium text-[25px] text-[#949494]">선호하는 운동</p>
        <p class="font-normal text-[15px] text-[#949494] mt-[5px] leading-[20px]">
          선호하는 운동 종목을 선택해 주세요.<br />
          해당 종목을 토대로 다양한 운동을 추천해 드려요.
        </p>
      </div>

      <!-- 스크롤 가능한 영역 -->
      <div class="flex-1 overflow-y-auto pb-4 min-h-0" style="scrollbar-width: thin; scrollbar-color: #C4C4C4 transparent;">
        <div class="space-y-[10px] max-w-[333px] mx-auto pb-4">
          <!-- 유산소 운동 -->
          <div @click="selectExercise('cardio')" 
            class="w-full h-[105px] rounded-[20px] border flex flex-col justify-center transition cursor-pointer"
            :class="selectedExercise === 'cardio' ? 'bg-[#89D5C9] border-[#89D5C9] text-white' : 'bg-white border-[#C4C4C4] text-[#949494]'">
            <div class="px-[30px]">
              <p class="font-medium text-[20px]">유산소 운동</p>
              <p class="font-normal text-[15px] mt-[5px]"
                :class="selectedExercise === 'cardio' ? 'text-white/90' : 'text-[#C4C4C4]'">
                워킹, 달리기, 자전거, 수영, 에어로빅, 조깅 등
              </p>
            </div>
          </div>

          <!-- 근력 운동 -->
          <div @click="selectExercise('strength')" 
            class="w-full h-[105px] rounded-[20px] border flex flex-col justify-center transition cursor-pointer"
            :class="selectedExercise === 'strength' ? 'bg-[#89D5C9] border-[#89D5C9] text-white' : 'bg-white border-[#C4C4C4] text-[#949494]'">
            <div class="px-[30px]">
              <p class="font-medium text-[20px]">근력 운동</p>
              <p class="font-normal text-[15px] mt-[5px]"
                :class="selectedExercise === 'strength' ? 'text-white/90' : 'text-[#C4C4C4]'">
                스쿼트, 데드리프트, 벤치프레스, 머신, 덤벨 등
              </p>
            </div>
          </div>

          <!-- 유연성 운동 -->
          <div @click="selectExercise('flexibility')" 
            class="w-full h-[105px] rounded-[20px] border flex flex-col justify-center transition cursor-pointer"
            :class="selectedExercise === 'flexibility' ? 'bg-[#89D5C9] border-[#89D5C9] text-white' : 'bg-white border-[#C4C4C4] text-[#949494]'">
            <div class="px-[30px]">
              <p class="font-medium text-[20px]">유연성 운동</p>
              <p class="font-normal text-[15px] mt-[5px]"
                :class="selectedExercise === 'flexibility' ? 'text-white/90' : 'text-[#C4C4C4]'">
                스트레칭, 요가, 필라테스 등
              </p>
            </div>
          </div>

          <!-- 균형 운동 -->
          <div @click="selectExercise('balance')" 
            class="w-full h-[105px] rounded-[20px] border flex flex-col justify-center transition cursor-pointer"
            :class="selectedExercise === 'balance' ? 'bg-[#89D5C9] border-[#89D5C9] text-white' : 'bg-white border-[#C4C4C4] text-[#949494]'">
            <div class="px-[30px]">
              <p class="font-medium text-[20px]">균형 운동</p>
              <p class="font-normal text-[15px] mt-[5px]"
                :class="selectedExercise === 'balance' ? 'text-white/90' : 'text-[#C4C4C4]'">
                코어 중심 운동
              </p>
            </div>
          </div>

          <!-- 스포츠 운동 -->
          <div @click="selectExercise('sports')" 
            class="w-full h-[105px] rounded-[20px] border flex flex-col justify-center transition cursor-pointer"
            :class="selectedExercise === 'sports' ? 'bg-[#89D5C9] border-[#89D5C9] text-white' : 'bg-white border-[#C4C4C4] text-[#949494]'">
            <div class="px-[30px]">
              <p class="font-medium text-[20px]">스포츠 운동</p>
              <p class="font-normal text-[15px] mt-[5px]"
                :class="selectedExercise === 'sports' ? 'text-white/90' : 'text-[#C4C4C4]'">
                테니스, 배드민턴, 야구, 농구, 축구, 족구 등
              </p>
            </div>
          </div>

          <!-- 일상 운동 -->
          <div @click="selectExercise('daily')" 
            class="w-full h-[105px] rounded-[20px] border flex flex-col justify-center transition cursor-pointer"
            :class="selectedExercise === 'daily' ? 'bg-[#89D5C9] border-[#89D5C9] text-white' : 'bg-white border-[#C4C4C4] text-[#949494]'">
            <div class="px-[30px]">
              <p class="font-medium text-[20px]">일상 운동</p>
              <p class="font-normal text-[15px] mt-[5px]"
                :class="selectedExercise === 'daily' ? 'text-white/90' : 'text-[#C4C4C4]'">
                대청소, 세차, 계단 오르내리기, 캠핑, 낚시 등
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- 하단 버튼 -->
      <div class="py-6 flex-shrink-0">
        <button type="button" :disabled="isNextDisabled" @click="goNext"
          class="w-full max-w-[333px] h-[60px] mx-auto block rounded-[20px] text-[18px] font-medium transition-all"
          :class="isNextDisabled ? 'bg-[#C4E9E2] text-white/70 cursor-default' : 'bg-[#89D5C9] text-white cursor-pointer active:scale-95'">
          회원가입하기
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const selectedExercise = ref('')
const router = useRouter()

const selectExercise = (name) => {
  selectedExercise.value = name
}

const isNextDisabled = computed(() => {
  return selectedExercise.value === ''
})

const goNext = async () => {
  try {
    // 1. Step1에서 저장한 회원가입 정보 가져오기
    const signupDataStr = localStorage.getItem('signupData')
    if (!signupDataStr) {
      alert('회원가입 정보를 찾을 수 없습니다. 다시 시작해주세요.')
      router.push('/signup')
      return
    }

    const signupData = JSON.parse(signupDataStr)
    console.log('회원가입 데이터:', signupData)

    // 2. 먼저 회원가입 API 호출
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
    const registerRes = await fetch(`${apiUrl}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(signupData),
    })

    const registerData = await registerRes.json()
    console.log('회원가입 응답:', registerData)

    if (!registerRes.ok) {
      alert(registerData.error || '회원가입 실패!')
      console.error('회원가입 실패:', registerData)
      return
    }

    // 3. 회원가입 성공 시 선호도 저장
    const userId = registerData.user_id
    console.log('받은 userId:', userId)
    
    const preferenceRes = await fetch(`${apiUrl}/api/preference/set`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId: parseInt(userId),
        workoutType: selectedExercise.value,
      }),
    })

    if (!preferenceRes.ok) {
      throw new Error('선호도 저장에 실패했습니다.')
    }

    // 4. 임시 저장 데이터 삭제
    localStorage.removeItem('signupData')

    // 5. 완료 페이지로 이동 (닉네임 전달)
    setTimeout(() => {
      router.push({
        path: '/signup/ok',
        query: { username: signupData.username || signupData.email }
      })
    }, 120)
  } catch (error) {
    console.error('회원가입 오류:', error)
    alert('회원가입에 실패했습니다. 다시 시도해주세요.')
  }
}

const goBack = () => {
  router.push('/signup')
}
</script>

<style src="../../assets/signup-step2.css" scoped></style>
