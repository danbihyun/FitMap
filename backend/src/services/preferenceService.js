import { prisma } from "../prismaClient.js";

/**
 * 회원가입 시 선호도 설정 (10개 균등 분배)
 * @param {number} userId - 사용자 ID
 * @param {string} workoutType - 선택한 운동 타입 (cardio, strength, flexibility, balance, sports, daily)
 */
export async function createUserPreferences(userId, workoutType) {
  // 1. workoutType 문자열을 DB ENUM 형식으로 변환
  const workoutTypeMap = {
    cardio: "CARDIO",
    strength: "STRENGTH",
    flexibility: "FLEXIBILITY",
    balance: "BALANCE",
    sports: "SPORTS",
    daily: "DAILY_ACTIVITY",
  };

  const dbWorkoutType = workoutTypeMap[workoutType.toLowerCase()];
  if (!dbWorkoutType) {
    throw new Error(`Invalid workout type: ${workoutType}`);
  }

  // 2. 해당 workout_type에 맞는 모든 운동 가져오기
  const exercises = await prisma.exercise_type.findMany({
    where: {
      workout_type: dbWorkoutType,
    },
    select: {
      type_id: true,
      muscle_group: true,
    },
  });

  if (exercises.length === 0) {
    throw new Error(`No exercises found for workout type: ${dbWorkoutType}`);
  }

  // 3. muscle_group별로 그룹화
  const groupedByMuscle = {};
  exercises.forEach((ex) => {
    const muscle = ex.muscle_group || "기타";
    if (!groupedByMuscle[muscle]) {
      groupedByMuscle[muscle] = [];
    }
    groupedByMuscle[muscle].push(ex.type_id);
  });

  // 4. 균등 분배 로직으로 10개 선택
  const selectedTypeIds = selectBalanced10(groupedByMuscle);

  // 5. user_preference에 삽입
  const data = selectedTypeIds.map((typeId) => ({
    user_id: userId,
    type_id: typeId,
    preference_level: 3, // 기본값
  }));

  await prisma.user_preference.createMany({
    data,
    skipDuplicates: true, // 중복 방지
  });

  return data;
}

/**
 * muscle_group별로 균등하게 10개 선택
 * @param {Object} grouped - muscle_group별로 그룹화된 type_id 배열
 * @returns {Array<number>} - 선택된 10개의 type_id
 */
function selectBalanced10(grouped) {
  const muscleGroups = Object.keys(grouped);
  const totalGroups = muscleGroups.length;

  if (totalGroups === 0) {
    throw new Error("No muscle groups available");
  }

  // 각 그룹당 기본 할당 개수
  const baseCount = Math.floor(10 / totalGroups);
  const remainder = 10 % totalGroups;

  const selected = [];

  // 각 그룹에서 선택
  muscleGroups.forEach((muscle, index) => {
    const ids = grouped[muscle];
    // 나머지는 앞쪽 그룹에 1개씩 더 할당
    const countForThisGroup = baseCount + (index < remainder ? 1 : 0);

    // 해당 그룹에서 랜덤하게 선택 (셔플 후 슬라이스)
    const shuffled = ids.sort(() => Math.random() - 0.5);
    const picked = shuffled.slice(0, countForThisGroup);

    selected.push(...picked);
  });

  // 혹시 10개가 안 되면 추가 (모든 그룹의 남은 운동에서 랜덤 선택)
  if (selected.length < 10) {
    const remaining = [];
    muscleGroups.forEach((muscle) => {
      grouped[muscle].forEach((id) => {
        if (!selected.includes(id)) {
          remaining.push(id);
        }
      });
    });

    const shuffled = remaining.sort(() => Math.random() - 0.5);
    const needed = 10 - selected.length;
    selected.push(...shuffled.slice(0, needed));
  }

  return selected.slice(0, 10); // 안전하게 10개만 리턴
}
