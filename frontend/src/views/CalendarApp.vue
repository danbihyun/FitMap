<template>
    <div class="w-full h-full overflow-y-auto overflow-x-hidden bg-[#FDFDFD] pb-[78px]">
        <div class="top-space"></div>

        <!-- 📌 상단 년/월 선택 -->
        <div class="calendar-wrapper">
            <div class="calendar-header month-selector" @click="openDateModal">
                <span id="currentYear">{{ year }}</span>년
                <span id="currentMonth">{{ month }}</span>월
                <img src="/src/icons/chevron-down.svg" class="month-arrow" />
            </div>

            <div class="calendar-weekdays">
                <div>월</div><div>화</div><div>수</div><div>목</div>
                <div>금</div><div>토</div><div>일</div>
            </div>

            <div class="calendar-days">
                <div
                    v-for="cell in calendarCells"
                    :key="cell.key"
                    :class="dayClasses(cell)"
                    @click="cell.type === 'day' && selectDay(cell.day)"
                >
                    <template v-if="cell.type === 'day'">
                        <span>{{ cell.day }}</span>
                        <canvas
                            class="chart-canvas"
                            :id="`chart-${year}-${month}-${cell.day}`"
                        ></canvas>
                    </template>
                </div>
            </div>
        </div>

        <!-- 📌 날짜별 목표 + 하루 요약 + 운동 기록 -->
        <div class="today-list">
            <!-- ✅ 목표 + 총 운동 요약을 하나의 박스에 통합 -->
            <div class="goal-summary">
                <!-- 날짜 + 목표 설정 버튼 -->
                <div class="goal-header">
                    <div class="goal-date">{{ recordDateKey }} 목표</div>

                    <button class="goal-edit-btn" @click="openGoalModal">
                        <img src="/src/icons/pencil.svg" alt="edit-goal" />
                        <span>목표 설정</span>
                    </button>
                </div>

                <!-- 목표 시간 -->
                <div class="goal-minutes">{{ goalForSelected }}분</div>

                <!-- 총 운동 시간 + 총 칼로리 -->
                <div class="goal-extra">
                    <div>총 운동 시간: <strong>{{ totalMinutesSelected }}</strong>분</div>
                    <div>총 칼로리: <strong>{{ totalCaloriesSelected }}</strong>kcal</div>
                </div>
            </div>

            <!-- 운동 기록 리스트 타이틀 -->
            <div class="today-title-wrap">
                <div class="today-title">
                    <span id="recordDate">{{ recordDateKey }}</span> 운동 기록
                </div>
                <button class="add-btn" @click="startCreate">
                    <img src="/src/icons/plus-circle-fill.png" alt="add" />
                </button>
            </div>

            <!-- 운동 기록 카드-->
            <div id="recordList">
                <div v-if="!recordsForSelected.length" class="today-item empty">
                    아직 운동 기록이 없습니다.
                </div>

                <div
                    v-else
                    v-for="(rec, index) in recordsForSelected"
                    :key="rec.id || index"
                    class="today-item"
                >
                    <div class="text">
                        {{ rec.name }} - {{ rec.time }}분
                        <span v-if="rec.calories !== undefined">
                            ({{ rec.calories }}kcal)
                        </span>
                    </div>

                    <div class="today-item-buttons">
                        <button class="edit-btn" @click="startEdit(index)">
                            <img src="/src/icons/pencil.svg" alt="edit" />
                        </button>
                        <button class="delete-btn" @click="deleteRecord(index)">
                            <img src="/src/icons/trash.svg" alt="delete" />
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- 📌 운동 추가/수정 모달 -->
        <div :class="['modal', { hidden: !showRecordModal }]" id="recordModal">
            <div class="modal-content">
                <h2 id="modalTitle">
                    {{ recordDateKey }}<br />운동 기록 추가
                </h2>

                <!-- ✅ 카테고리 선택 -->
                <label>카테고리</label>
                <select v-model="selectedCategory" class="modal-select">
                    <option value="">전체</option>
                    <option
                        v-for="c in categoryOptions"
                        :key="c.value"
                        :value="c.value"
                    >
                        {{ c.label }}
                    </option>
                </select>

                <!-- ✅ 운동 검색 + 자동완성 -->
                <label>운동 검색</label>
                <input
                    type="text"
                    v-model="searchKeyword"
                    placeholder="운동명을 입력하세요"
                    class="modal-input"
                />
                <div v-if="filteredExercises.length" class="autocomplete-box">
                    <div
                        v-for="ex in filteredExercises"
                        :key="ex.id"
                        class="autocomplete-item"
                        @click="selectExercise(ex)"
                    >
                        {{ ex.name }}
                    </div>
                </div>

                <!-- 선택/직접 입력 운동 이름 -->
                <label>운동 이름</label>
                <input type="text" id="workoutName" v-model="workoutName" />

                <label>운동 시간(분)</label>
                <input type="number" id="workoutTime" v-model.number="workoutTime" />

                <div class="modal-buttons">
                    <button id="saveRecord" @click="saveRecord">저장</button>
                    <button class="close-modal" @click="closeRecordModal">닫기</button>
                </div>
            </div>
        </div>

        <!-- 📌 목표 시간 설정 모달 -->
        <div :class="['modal', { hidden: !showGoalModal }]" id="goalModal">
            <div class="modal-content">
                <h2>목표 시간 설정</h2>

                <label>목표 시간(분)</label>
                <input
                    type="number"
                    v-model.number="goalInput"
                    min="1"
                    class="modal-input"
                />

                <div class="modal-buttons">
                    <button @click="saveGoal">저장</button>
                    <button class="close-modal" @click="closeGoalModal">닫기</button>
                </div>
            </div>
        </div>

        <!-- 📌 년/월 선택 모달 (iOS 휠 스타일) -->
        <div :class="['modal', { hidden: !showDateModal }]" id="dateModal">
            <div class="modal-content wheel-modal">
                <h2>날짜 선택</h2>

                <div class="wheel-container">
                    <!-- 년도 휠 -->
                    <div class="wheel" id="yearWheel" ref="yearWheel">
                        <ul>
                            <li
                                v-for="y in yearOptions"
                                :key="`y-${y}`"
                                :data-value="y"
                                :class="{ active: y === wheelYearValue }"
                            >
                                {{ y }}
                            </li>
                        </ul>
                    </div>

                    <!-- 월 휠 -->
                    <div class="wheel" id="monthWheel" ref="monthWheel">
                        <ul>
                            <li
                                v-for="m in monthOptions"
                                :key="`m-${m}`"
                                :data-value="m"
                                :class="{ active: m === wheelMonthValue }"
                            >
                                {{ m }}월
                            </li>
                        </ul>
                    </div>
                </div>

                <div class="modal-buttons">
                    <button id="applyDate" @click="applyDate">적용</button>
                    <button class="close-modal" @click="closeDateModal">닫기</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { computed, nextTick, onMounted, ref, watch } from "vue";
import axios from "axios";
import { Chart, registerables } from "chart.js";
Chart.register(...registerables);

export default {
    name: "CalendarApp",
    setup() {
        // 차트 저장소
        const chartMap = new Map();
        function destroyAllCharts() {
            chartMap.forEach((chart) => {
                chart.destroy();
            });
            chartMap.clear();
        }

        // 🔗 로컬 백엔드
        const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
        const USER_ID = parseInt(localStorage.getItem('user_id')) || 1;

        const year = ref(2025);
        const month = ref(12);
        const selectedDay = ref(4);

        // 날짜별 목표 시간 (yyyy-mm-dd -> min)
        const goals = ref({});
        const DEFAULT_GOAL_MIN = 60;

        // 날짜별 운동 기록 (yyyy-mm-dd -> [{id,name,time,calories,exercise_type_id}])
        const records = ref({});
        const editing = ref(null);

        const workoutName = ref("");
        const workoutTime = ref("");
        const selectedExerciseId = ref(null);

        const showRecordModal = ref(false);
        const showDateModal = ref(false);
        const showGoalModal = ref(false);

        const wheelYearValue = ref(year.value);
        const wheelMonthValue = ref(month.value);

        const yearWheel = ref(null);
        const monthWheel = ref(null);

        // 운동 검색/카테고리
        const categoryOptions = [
            { value: "CARDIO", label: "유산소" },
            { value: "STRENGTH", label: "근력" },
            { value: "FLEXIBILITY", label: "유연성" },
            { value: "BALANCE", label: "균형" },
            { value: "SPORTS", label: "스포츠" },
            { value: "DAILY_ACTIVITY", label: "일상" }
        ];
        const selectedCategory = ref("");
        const searchKeyword = ref("");

        // 검색 결과 (exercise_type)
        const exerciseMaster = ref([]);

        const filteredExercises = computed(() => {
            const kw = searchKeyword.value.trim();
            if (!kw) return [];
            return exerciseMaster.value.filter(ex => {
                const matchName = ex.name.includes(kw);
                const matchCat =
                    !selectedCategory.value ||
                    ex.workout_type === selectedCategory.value;
                return matchName && matchCat;
            });
        });

        const pad2 = n => String(n).padStart(2, "0");
        const makeDateKey = (y, m, d) => `${y}-${pad2(m)}-${pad2(d)}`;

        const recordDateKey = computed(() =>
            makeDateKey(year.value, month.value, selectedDay.value)
        );

        const recordsForSelected = computed(
            () => records.value[recordDateKey.value] || []
        );

        const totalMinutesSelected = computed(() =>
            recordsForSelected.value.reduce(
                (sum, r) => sum + (Number(r.time) || 0),
                0
            )
        );

        const totalCaloriesSelected = computed(() =>
            recordsForSelected.value.reduce(
                (sum, r) => sum + (Number(r.calories) || 0),
                0
            )
        );

        const goalForSelected = computed(() => {
            const key = recordDateKey.value;
            return goals.value[key] ?? DEFAULT_GOAL_MIN;
        });

        /* ===================== DB 로드 ===================== */

        const loadGoal = async () => {
            try {
                const date = recordDateKey.value;
                const res = await axios.get(`${BASE_URL}/api/goal`, {
                    params: { user_id: USER_ID, date }
                });
                if (res.data && res.data.target_min != null) {
                    goals.value = {
                        ...goals.value,
                        [date]: res.data.target_min
                    };
                }

                renderCharts();
            } catch (e) {
                console.error("loadGoal error", e);
            }
        };

        const loadWorkout = async () => {
            try {
                const date = recordDateKey.value;
                const res = await axios.get(`${BASE_URL}/api/workout/day`, {
                    params: { user_id: USER_ID, date }
                });

                const list = (res.data || []).map(row => ({
                    id: row.log_id,
                    name: row.exercise_name || row.type_name || row.name,
                    time: row.duration_min,
                    calories: row.calories ?? 0,
                    exercise_type_id: row.exercise_type_id
                }));

                records.value = {
                    ...records.value,
                    [date]: list
                };

                renderCharts();
            } catch (e) {
                console.error("loadWorkout error", e);
            }
        };

        /* ===================== 캘린더 ===================== */

        const calendarCells = computed(() => {
            const first = new Date(year.value, month.value - 1, 1);
            const last = new Date(year.value, month.value, 0);
            const daysInMonth = last.getDate();

            let startDay = first.getDay(); // 0(일)~6(토)
            startDay = (startDay + 6) % 7; // 0(월)~6(일) (월요일 시작)

            const cells = [];
            for (let i = 0; i < startDay; i++) {
                cells.push({ type: "empty", key: `empty-${i}` });
            }
            for (let d = 1; d <= daysInMonth; d++) {
                cells.push({ type: "day", day: d, key: `day-${d}` });
            }
            return cells;
        });

        const modalTitle = computed(() =>
            editing.value ? "운동 기록 수정" : `${recordDateKey.value} 운동 기록 추가`
        );

        const yearOptions = computed(() => {
            const ys = [];
            for (let yv = year.value - 3; yv <= year.value + 3; yv++) ys.push(yv);
            return ys;
        });

        const monthOptions = computed(() => {
            const arr = [];
            for (let m = 1; m <= 12; m++) arr.push(m);
            return arr;
        });

        const dayClasses = cell => {
            if (cell.type === "empty") return ["day", "empty-day"];
            const cls = ["day"];
            if (cell.day === selectedDay.value) cls.push("selected");
            return cls;
        };

        const selectDay = async day => {
            selectedDay.value = day;
            const key = makeDateKey(year.value, month.value, day);

            // 이미 월 전체 로딩에서 데이터 있으면 로딩하지 않음
            if (records.value[key]) {
                renderCharts();
                return;
            }

            // 없을 때만 개별 로딩
            try {
                const res = await axios.get(`${BASE_URL}/api/workout/day`, {
                    params: { user_id: USER_ID, date: key }
                });
                records.value[key] = (res.data || []).map(row => ({
                    id: row.log_id,
                    name: row.exercise_name || row.type_name || row.name,
                    time: row.duration_min,
                    calories: row.calories ?? 0,
                    exercise_type_id: row.exercise_type_id
                }));
            } catch {}

            try {
                const g = await axios.get(`${BASE_URL}/api/goal`, {
                    params: { user_id: USER_ID, date: key }
                });
                if (g.data?.target_min != null) goals.value[key] = g.data.target_min;
            } catch {}

            renderCharts();
        };

        /* ===================== 운동 기록 CRUD ===================== */

        const startCreate = () => {
            editing.value = null;
            workoutName.value = "";
            workoutTime.value = "";
            selectedExerciseId.value = null;
            searchKeyword.value = "";
            showRecordModal.value = true;
        };

        const startEdit = index => {
            const rec = recordsForSelected.value[index];
            if (!rec) return;
            editing.value = rec;
            workoutName.value = rec.name;
            workoutTime.value = rec.time;
            selectedExerciseId.value = rec.exercise_type_id || null;
            searchKeyword.value = "";
            showRecordModal.value = true;
        };

        const CAL_PER_MIN = 5; // fallback 계산 (서버에 calories 없을 때)

        const saveRecord = async () => {
        const name = workoutName.value.trim();
        const time = Number(workoutTime.value);

        if (!name || !time) {
            alert("모든 칸을 입력해주세요!");
            return;
        }

        if (!selectedExerciseId.value) {
            alert("운동 종류를 검색해서 선택해주세요!");
            return;
        }

        const date = recordDateKey.value;

        try {
            if (editing.value && editing.value.id) {
                await axios.put(`${BASE_URL}/api/workout/${editing.value.id}`, {
                    user_id: USER_ID,
                    log_date: date,
                    duration_min: time,
                    exercise_type_id: selectedExerciseId.value,
                    name
                });
            } else {
                await axios.post(`${BASE_URL}/api/workout`, {
                    user_id: USER_ID,
                    log_date: date,
                    duration_min: time,
                    exercise_type_id: selectedExerciseId.value,
                    name
                });
            }
            await loadWorkout();
        } catch (e) {
            console.error("saveRecord error", e);
        }

        editing.value = null;
        showRecordModal.value = false;
        workoutName.value = "";
        workoutTime.value = "";
        searchKeyword.value = "";
    };


        const deleteRecord = async index => {
            const rec = recordsForSelected.value[index];
            if (!rec) return;

            const date = recordDateKey.value;

            try {
                if (rec.id) {
                    await axios.delete(`${BASE_URL}/api/workout/${rec.id}`);
                    await loadWorkout();
                    return;
                }
            } catch (e) {
                console.error("deleteRecord error", e);
            }

            // 백엔드 실패 시에도 프론트에서는 삭제
            const list = records.value[date] ? [...records.value[date]] : [];
            list.splice(index, 1);
            records.value = { ...records.value, [date]: list };
        };

        const closeRecordModal = () => {
            showRecordModal.value = false;
            editing.value = null;
        };

        /* ===================== 날짜 선택 모달 ===================== */

        const openDateModal = () => {
            wheelYearValue.value = year.value;
            wheelMonthValue.value = month.value;
            showDateModal.value = true;
            nextTick(() => {
                snapWheelToValue(yearWheel.value, wheelYearValue.value, false);
                snapWheelToValue(monthWheel.value, wheelMonthValue.value, false);
            });
        };

        const closeDateModal = () => {
            showDateModal.value = false;
        };

        const applyDate = () => {
            year.value = wheelYearValue.value;
            month.value = wheelMonthValue.value;
            const last = new Date(year.value, month.value, 0).getDate();
            if (selectedDay.value > last) {
                selectedDay.value = last;
            }
            closeDateModal();
        };

        const setActiveClass = (wheelEl, value) => {
            if (!wheelEl) return;
            wheelEl.querySelectorAll("li").forEach(li => {
                li.classList.toggle(
                    "active",
                    Number(li.dataset.value) === Number(value)
                );
            });
        };

        const snapWheelToValue = (wheelEl, value, smooth = true) => {
            if (!wheelEl) return;
            const items = wheelEl.querySelectorAll("li");
            if (!items.length) return;

            let target = null;
            items.forEach(li => {
                if (Number(li.dataset.value) === Number(value)) {
                    target = li;
                }
            });
            if (!target) target = items[0];

            const wheelCenter = wheelEl.clientHeight / 2;
            const itemCenter =
                target.offsetTop + target.offsetHeight / 2;
            const top = itemCenter - wheelCenter;

            setActiveClass(wheelEl, value);
            wheelEl.scrollTo({
                top,
                behavior: smooth ? "smooth" : "instant"
            });
        };

        const snapWheelToClosest = wheelEl => {
            if (!wheelEl) return null;
            const items = wheelEl.querySelectorAll("li");
            if (!items.length) return null;

            const wheelCenter =
                wheelEl.scrollTop + wheelEl.clientHeight / 2;
            let closest = null;
            let closestDiff = Infinity;

            items.forEach(li => {
                const itemCenter =
                    li.offsetTop + li.offsetHeight / 2;
                const diff = Math.abs(itemCenter - wheelCenter);
                if (diff < closestDiff) {
                    closestDiff = diff;
                    closest = li;
                }
            });

            if (!closest) return null;
            const idealTop =
                closest.offsetTop +
                closest.offsetHeight / 2 -
                wheelEl.clientHeight / 2;
            wheelEl.scrollTo({ top: idealTop, behavior: "smooth" });
            setActiveClass(wheelEl, closest.dataset.value);
            return Number(closest.dataset.value);
        };

        const setupWheelListeners = () => {
            nextTick(() => {
                const wheels = [
                    { el: yearWheel.value, type: "year" },
                    { el: monthWheel.value, type: "month" }
                ];

                wheels.forEach(({ el, type }) => {
                    if (!el) return;
                    let timer = null;
                    el.addEventListener("scroll", () => {
                        if (timer) clearTimeout(timer);
                        timer = setTimeout(() => {
                            const val = snapWheelToClosest(el);
                            if (val == null) return;
                            if (type === "year") {
                                wheelYearValue.value = val;
                            } else {
                                wheelMonthValue.value = val;
                            }
                        }, 80);
                    });
                });
            });
        };

        /* ===================== 목표 시간 모달 ===================== */

        const goalInput = ref(DEFAULT_GOAL_MIN);

        const openGoalModal = () => {
            goalInput.value = goalForSelected.value;
            showGoalModal.value = true;
        };

        const closeGoalModal = () => {
            showGoalModal.value = false;
        };

        const saveGoal = async () => {
            const v = Number(goalInput.value);
            if (!v || v <= 0) {
                alert("1분 이상으로 입력해주세요.");
                return;
            }
            const date = recordDateKey.value;

            try {
                await axios.post(`${BASE_URL}/api/goal`, {
                    user_id: USER_ID,
                    goal_date: date,
                    target_min: v
                });
            } catch (e) {
                console.error("saveGoal error", e);
            }

            goals.value = { ...goals.value, [date]: v };
            
            // HomeView에 알림 (localStorage 사용)
            localStorage.setItem('goalUpdated', JSON.stringify({
                date: date,
                targetMin: v,
                timestamp: Date.now()
            }));
            
            // 창에 storage 이벤트 발생
            window.dispatchEvent(new Event('storage'));
            
            showGoalModal.value = false;
        };

        const applyGoalDefaultIfMissing = () => {
            const key = recordDateKey.value;
            if (!(key in goals.value)) {
                // 화면에는 DEFAULT 값만, 실제 INSERT는 saveGoal 할 때
                return;
            }
        };

        watch(recordDateKey, applyGoalDefaultIfMissing);

        /* ===================== 운동 검색 (DB 연동) ===================== */

        watch([searchKeyword, selectedCategory], async ([kw, cat]) => {
            const q = kw.trim();
            if (!q) {
                exerciseMaster.value = [];
                return;
            }
            try {
                const res = await axios.get(`${BASE_URL}/api/exercise/search`, {
                    params: { q, category: cat || "" }
                });
                exerciseMaster.value = (res.data || []).map(row => ({
                    id: row.type_id,
                    name: row.type_name || row.name,
                    workout_type: row.workout_type
                }));
            } catch (e) {
                console.error("exercise search error", e);
            }
        });

        const selectExercise = ex => {
            selectedExerciseId.value = ex.id;
            workoutName.value = ex.name;
            searchKeyword.value = ex.name;
        };

        /* ===================== 차트 ===================== */

        const totalMinutesForDay = day => {
            const key = makeDateKey(year.value, month.value, day);
            const list = records.value[key] || [];
            return list.reduce((sum, r) => sum + (Number(r.time) || 0), 0);
        };

        const goalMinutesForDay = day => {
            const key = makeDateKey(year.value, month.value, day);
            return goals.value[key] ?? DEFAULT_GOAL_MIN;
        };

        let chartRenderTimer = null;

        function renderCharts() {
            // 연속 호출 방지
            if (chartRenderTimer) clearTimeout(chartRenderTimer);

            chartRenderTimer = setTimeout(() => {
                destroyAllCharts(); // 기존 모든 차트 제거

                nextTick(() => {
                    const activeIds = new Set();

                    calendarCells.value.forEach(cell => {
                        if (cell.type !== "day") return;

                        const id = `chart-${year.value}-${month.value}-${cell.day}`;
                        const canvas = document.getElementById(id);
                        if (!canvas) return;

                        activeIds.add(id);

                        const totalMinutes = totalMinutesForDay(cell.day);
                        const goalMin = goalMinutesForDay(cell.day) || 1;
                        const progress = Math.max(
                            0,
                            Math.min(100, (totalMinutes / goalMin) * 100)
                        );
                        const isSelected = cell.day === selectedDay.value;

                        const ctx = canvas.getContext("2d");

                        const chart = new Chart(ctx, {
                            type: "doughnut",
                            data: {
                                datasets: [
                                    {
                                        data: [progress, 100 - progress],
                                        backgroundColor: isSelected
                                            ? ["#63AFA6", "rgba(137,213,201,0.4)"]
                                            : ["#63AFA6", "rgba(255,255,255,0.3)"],
                                        borderWidth: 0
                                    }
                                ]
                            },
                            options: {
                                cutout: "60%",
                                radius: "88%",
                                plugins: {
                                    legend: { display: false },
                                    tooltip: { enabled: false }
                                }
                            }
                        });

                        chartMap.set(id, chart);
                    });

                    // 화면에서 사라진 차트 정리
                    chartMap.forEach((chart, id) => {
                        if (!activeIds.has(id)) {
                            chart.destroy();
                            chartMap.delete(id);
                        }
                    });
                });
            }, 80);
        }

        /* ===================== watch & mounted ===================== */

        watch([year, month], async () => {
            const last = new Date(year.value, month.value, 0).getDate();

            // 🔥 월 전체 기록 로드 (selectedDay 변경 NO)
            for (let d = 1; d <= last; d++) {
                const date = makeDateKey(year.value, month.value, d);

                // 목표 로드
                try {
                    const g = await axios.get(`${BASE_URL}/api/goal`, {
                        params: { user_id: USER_ID, date }
                    });
                    if (g.data && g.data.target_min != null) {
                        goals.value[date] = g.data.target_min;
                    }
                } catch {}

                // 운동 기록 로드
                try {
                    const w = await axios.get(`${BASE_URL}/api/workout/day`, {
                        params: { user_id: USER_ID, date }
                    });
                    records.value[date] = (w.data || []).map(row => ({
                        id: row.log_id,
                        name: row.exercise_name || row.type_name || row.name,
                        time: row.duration_min,
                        calories: row.calories ?? 0,
                        exercise_type_id: row.exercise_type_id
                    }));
                } catch {}
            }

            // 🔥 차트 전부 다시 렌더링
            renderCharts();
        });

        watch(
            records,
            () => {
                renderCharts();
            },
            { deep: true }
        );
        watch(
            goals,
            () => {
                renderCharts();
            },
            { deep: true }
        );

        onMounted(async () => {
            // 오늘 날짜 선택
            const today = new Date();
            year.value = today.getFullYear();
            month.value = today.getMonth() + 1;
            selectedDay.value = today.getDate();

            // 현재 월 전체 로드
            const last = new Date(year.value, month.value, 0).getDate();

            for (let d = 1; d <= last; d++) {
                const date = makeDateKey(year.value, month.value, d);

                try {
                    const g = await axios.get(`${BASE_URL}/api/goal`, {
                        params: { user_id: USER_ID, date }
                    });
                    if (g.data?.target_min != null) goals.value[date] = g.data.target_min;
                } catch {}

                try {
                    const w = await axios.get(`${BASE_URL}/api/workout/day`, {
                        params: { user_id: USER_ID, date }
                    });
                    records.value[date] = (w.data || []).map(row => ({
                        id: row.log_id,
                        name: row.exercise_name || row.type_name || row.name,
                        time: row.duration_min,
                        calories: row.calories ?? 0,
                        exercise_type_id: row.exercise_type_id
                    }));
                } catch {}
            }

            // 휠 스크롤 리스너 세팅 (⬅ 이거 때문에 이제 다른 달로 제대로 갈 수 있음)
            setupWheelListeners();

            renderCharts();
        });

        return {
            year,
            month,
            selectedDay,
            recordDateKey,
            recordsForSelected,
            calendarCells,
            modalTitle,
            yearOptions,
            monthOptions,
            workoutName,
            workoutTime,
            showRecordModal,
            showDateModal,
            showGoalModal,
            wheelYearValue,
            wheelMonthValue,
            yearWheel,
            monthWheel,
            dayClasses,
            selectDay,
            startCreate,
            startEdit,
            deleteRecord,
            saveRecord,
            closeRecordModal,
            openDateModal,
            closeDateModal,
            applyDate,
            // 요약/목표
            totalMinutesSelected,
            totalCaloriesSelected,
            goalForSelected,
            // 목표 모달
            goalInput,
            openGoalModal,
            closeGoalModal,
            saveGoal,
            // 검색/카테고리
            categoryOptions,
            selectedCategory,
            searchKeyword,
            filteredExercises,
            selectExercise
        };
    }
};
</script>

<style>
/* ---------------- 기본 레이아웃 ---------------- */
body {
    margin: 0;
    background: #f5f5f5;
    font-family: "Pretendard", sans-serif;
}

.app-frame {
    width: 100%;
    max-width: 393px;
    height: 100%;
    background: #ffffff;
    overflow: hidden;
    position: relative;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    padding-bottom: 78px;
}

/* ---------------- 상단 상태바 ---------------- */
.top-space {
    height: 70px;
    width: 100%;
    background: #89d5c9;
    flex-shrink: 0;
}

/* ---------------- 달력 영역 ---------------- */
.calendar-wrapper {
    background: #89d5c9;
    padding: 12px 20px 20px 20px;
    color: white;
    flex-shrink: 0;
    border-radius: 0 0 24px 24px;
}

.calendar-header {
    text-align: center;
    font-size: 20px;
    font-weight: bold;
    margin-bottom: 14px;
    cursor: pointer;
}

.month-arrow {
    width: 16px;
    height: 16px;
    margin-left: 4px;
    vertical-align: middle;
    filter: brightness(0) invert(1);
}

.calendar-weekdays {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    text-align: center;
    margin-bottom: 10px;
    font-size: 14px;
    opacity: 0.9;
}

.calendar-days {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 10px;
}

.day {
    background: rgba(255, 255, 255, 0.18);
    border-radius: 16px;
    height: 70px;
    position: relative;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding-top: 5px;
}

.day.empty-day {
    background: transparent;
    cursor: default;
}

.day.selected {
    background: #ffffff;
    color: #63afa6;
    font-weight: bold;
}

.day span {
    font-size: 14px;
}

.chart-canvas {
    width: 32px;
    height: 32px;
    position: absolute;
    bottom: 8px;
    left: 50%;
    transform: translateX(-50%);
}

/* ---------------- 오늘의 운동 기록 ---------------- */
.today-list {
    flex: 1;
    overflow-y: auto;
    background: #ffffff;
    padding: 16px;
    padding-bottom: 20px;
}

.today-title-wrap {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.today-title {
    font-size: 18px;
    font-weight: 700;
    color: #444;
}

.add-btn {
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
    width: auto;
    height: auto;
    display: flex;
    justify-content: center;
    align-items: center;
}

#recordList {
    margin-top: 12px;
}

.today-item {
    background: white;
    padding: 16px;
    margin-top: 10px;
    border-radius: 16px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
    position: relative;
}

.today-item.empty {
    text-align: center;
    color: #666;
    box-shadow: none;
}

.today-item .text {
    font-size: 15px;
}

.today-item-buttons {
    position: absolute;
    right: 12px;
    top: 10px;
    display: flex;
    gap: 8px;
}

.today-item-buttons button {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 16px;
    opacity: 0.75;
}

.today-item-buttons button:hover {
    opacity: 1;
}

/* ---------------- 하단 네비 ---------------- */
.bottom-nav {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 393px;
    height: 80px;
    background: #89d5c9;
    border-radius: 32px 32px 0 0;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    box-shadow: 0 -5px 10px rgba(0, 0, 0, 0.05);
}

.nav-btn {
    background: none;
    border: none;
    width: 48px;
    height: 48px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
}

.nav-btn img {
    width: 32px;
    height: 32px;
    filter: brightness(0) invert(1);
}

.calendar-icon img {
    width: 40px !important;
    height: 40px !important;
}

/* ---------------- 공통 모달 ---------------- */
.modal {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.35);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 100;
}

.modal.hidden {
    display: none;
}

.modal-content {
    width: 280px;
    background: white;
    padding: 18px;
    border-radius: 16px;
    display: flex;
    flex-direction: column;
}

.modal-content h2 {
    margin: 0 0 14px;
}

.modal-content label {
    margin-top: 10px;
    margin-bottom: 4px;
    font-size: 14px;
}

.modal-content input,
.modal-select,
.modal-input {
    padding: 10px;
    border-radius: 10px;
    border: 1px solid #ccc;
}

.modal-buttons {
    margin-top: 14px;
    display: flex;
    justify-content: space-between;
    gap: 10px;
}

.modal-buttons button {
    flex: 1;
    padding: 10px 16px;
    border-radius: 10px;
    border: none;
    cursor: pointer;
    font-size: 14px;
}

#saveRecord {
    background: #89d5c9;
    color: white;
}

.close-modal {
    background: #ddd;
}

/* 날짜 선택 모달 */
.modal-content.wheel-modal {
    width: 300px;
    padding: 18px 20px;
    background: #ffffff;
    border-radius: 22px;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.05);
    border: 1px solid #e8f6f3;
}

.modal-content.wheel-modal h2 {
    font-size: 16px;
    font-weight: 700;
    margin: 0 0 14px;
    color: #444;
    text-align: center;
}

.wheel-container {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    height: 150px;
    overflow: hidden;
    position: relative;
}

.wheel {
    flex: 1;
    height: 150px;
    overflow-y: scroll;
    scrollbar-width: none;
    -ms-overflow-style: none;
    text-align: center;
    position: relative;
}

.wheel::-webkit-scrollbar {
    display: none;
}

.wheel ul {
    list-style: none;
    padding: 0;
    margin: 50px 0;
}

.wheel li {
    font-size: 20px;
    padding: 12px 0;
    color: #7f7f7f;
    transition: 0.2s;
}

.wheel .active {
    color: #2ebaae;
    font-weight: 700;
    font-size: 22px;
}

/* ✅ 목표 요약 박스 */
.goal-summary {
    background: #e8f6f3;
    padding: 16px;
    border-radius: 16px;
    margin-bottom: 16px;
}

/* 상단: 날짜 + 버튼 */
.goal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

/* 목표 시간 */
.goal-minutes {
    font-size: 26px;
    font-weight: bold;
    color: #2f9d8b;
    margin-top: 6px;
    margin-bottom: 10px;
}

/* 총 운동/칼로리 */
.goal-extra {
    font-size: 15px;
    color: #444;
    line-height: 1.4;
}

.goal-info .goal-date {
    font-size: 12px;
    color: #777;
}

.goal-info .goal-minutes {
    font-size: 18px;
    font-weight: 700;
    color: #63afa6;
}

.goal-edit-btn {
    display: flex;
    align-items: center;
    gap: 4px;
    background: #89d5c9;
    border: none;
    color: white;
    border-radius: 999px;
    padding: 6px 10px;
    cursor: pointer;
    font-size: 12px;
}

.goal-edit-btn img {
    width: 14px;
    filter: brightness(0) invert(1);
}

/* ✅ 추가 버튼 아이콘 크기 */
.add-btn img {
    width: 36px;
    height: 36px;
    object-fit: contain;
}
/* 🔥 운동 검색 자동완성 스크롤 UI */
.autocomplete-box {
    max-height: 180px;
    overflow-y: auto;
    border: 1px solid #ddd;
    border-radius: 10px;
    background: white;
    margin-top: 6px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.15);
}

.autocomplete-item {
    padding: 10px;
    font-size: 14px;
    cursor: pointer;
    border-bottom: 1px solid #f2f2f2;
}

.autocomplete-item:last-child {
    border-bottom: none;
}

.autocomplete-item:hover {
    background: #e8f6f3;
}

</style>
