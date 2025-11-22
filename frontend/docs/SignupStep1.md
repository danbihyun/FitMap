# 회원가입 Step1 – Vue 3 + Vite + TailwindCSS

<img src="img/image-01.png" width="350">

## 프로젝트 개요

이 프로젝트는 Vue 3 + Vite + TailwindCSS 환경에서 구현한 **회원가입 Step1 화면**이다.  
Figma로 제작된 모바일 UI(393px 기준)를 기반으로 하며, 최소 320px까지 자연스럽게 동작하도록 반응형을 적용하였다.

---

## 기술 스택

- Vue 3 (Composition API, script setup)
- Vite
- Tailwind CSS
- Vue Router
- Font Awesome (아이콘 사용)

---

## 주요 기능

### 1) 사용자 정보 입력

- 닉네임
- 아이디 (필수 입력사항)
- 비밀번호 / 비밀번호 확인 (필수 입력사항)
- 성별
- 생년월일
- 키 / 몸무게

### 2) 유효성 검사

- **아이디**
  - 4~20자
  - 소문자 영어 + 숫자만 가능
  - 대문자 입력 시 자동 소문자 변환
  - 중복 검사(현재 Mock 데이터 기반)

- **비밀번호**
  - 6자 이상
  - 비밀번호 확인과 일치 여부 검증

### 3) 오류 메시지 처리

- 모든 오류 메시지는 **입력 박스 내부 하단**에 표시하여  
  모바일 화면 전체 길이가 늘어나지 않도록 구성.

### 4) UI/UX 기능

- 비밀번호 표시/숨기기 버튼
- 성별 선택 토글
- 진행도 바 표시 (현재 1단계)
- TailwindCSS로 Figma 디자인을 정확히 반영

---

## 폴더/파일 구성 요약

### `src/main.js`

- Vue 앱 생성
- TailwindCSS 적용
- Font Awesome 로드

### `src/App.vue`

- Signup Step1 화면 전체 구현  
  (추후 `views/SignupStep1.vue` 로 분리 예정)

### `src/assets/main.css`

- TailwindCSS base / components / utilities 포함

---

## 향후 개발 계획

- Step2(운동 카테고리 선택) 화면 추가
- Vue Router 기반 페이지 라우팅 연결
- 백엔드 API와 연동하여 실제 아이디 중복 검사 구현
- Pinia 또는 Router state를 통한 회원가입 데이터 전달 방식 확정

## 참고

본 화면은 모바일 UI 기준(393px 디자인, min-width 320px)으로 제작되었으며,  
Figma의 spacing, border radius, font size 등을 그대로 반영하였다.
