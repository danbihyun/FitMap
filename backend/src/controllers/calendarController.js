import prisma from '../prismaClient.js'

// 목표 불러오기
export const getGoal = async (req, res) => {
  try {
    const { user_id, date } = req.query

    const goal = await prisma.$queryRaw`
      SELECT target_min FROM goal 
      WHERE user_id = ${parseInt(user_id)} AND goal_date = ${date} 
      LIMIT 1
    `

    if (!goal || goal.length === 0) {
      return res.json({ target_min: null })
    }

    res.json(goal[0])
  } catch (error) {
    console.error('getGoal error:', error)
    res.status(500).json({ error: 'Failed to get goal' })
  }
}

// 목표 저장/업데이트
export const saveGoal = async (req, res) => {
  try {
    const { user_id, goal_date, target_min } = req.body

    await prisma.$executeRaw`
      INSERT INTO goal (user_id, goal_date, target_min)
      VALUES (${parseInt(user_id)}, ${goal_date}, ${parseInt(target_min)})
      ON DUPLICATE KEY UPDATE target_min = VALUES(target_min)
    `

    res.json({ success: true })
  } catch (error) {
    console.error('saveGoal error:', error)
    res.status(500).json({ error: 'Failed to save goal' })
  }
}

// 하루 운동 기록 불러오기
export const getDayWorkout = async (req, res) => {
  try {
    const { user_id, date } = req.query

    const rows = await prisma.$queryRaw`
      SELECT wl.*, et.type_name AS exercise_name
      FROM workout_log wl
      LEFT JOIN exercise_type et ON wl.exercise_type_id = et.type_id
      WHERE wl.user_id = ${parseInt(user_id)} AND wl.log_date = ${date}
    `

    res.json(rows)
  } catch (error) {
    console.error('getDayWorkout error:', error)
    res.status(500).json({ error: 'Failed to get workouts' })
  }
}

// 운동 기록 추가
export const addWorkout = async (req, res) => {
  try {
    const { user_id, log_date, duration_min, exercise_type_id, name } = req.body

    await prisma.$executeRaw`
      INSERT INTO workout_log 
      (user_id, log_date, duration_min, exercise_type_id, memo)
      VALUES (${parseInt(user_id)}, ${log_date}, ${parseInt(duration_min)}, ${exercise_type_id || null}, ${name})
    `

    res.json({ success: true })
  } catch (error) {
    console.error('addWorkout error:', error)
    res.status(500).json({ error: 'Failed to add workout' })
  }
}

// 운동 기록 수정
export const updateWorkout = async (req, res) => {
  try {
    const log_id = parseInt(req.params.id)
    const { user_id, duration_min, exercise_type_id, name } = req.body

    await prisma.$executeRaw`
      UPDATE workout_log
      SET duration_min = ${parseInt(duration_min)}, 
          exercise_type_id = ${exercise_type_id || null}, 
          memo = ${name}
      WHERE log_id = ${log_id} AND user_id = ${parseInt(user_id)}
    `

    res.json({ success: true })
  } catch (error) {
    console.error('updateWorkout error:', error)
    res.status(500).json({ error: 'Failed to update workout' })
  }
}

// 운동 기록 삭제
export const deleteWorkout = async (req, res) => {
  try {
    const log_id = parseInt(req.params.id)

    await prisma.$executeRaw`
      DELETE FROM workout_log WHERE log_id = ${log_id}
    `

    res.json({ success: true })
  } catch (error) {
    console.error('deleteWorkout error:', error)
    res.status(500).json({ error: 'Failed to delete workout' })
  }
}

// 운동 검색
export const searchExercise = async (req, res) => {
  try {
    const { q, category } = req.query

    let rows
    if (category) {
      rows = await prisma.$queryRaw`
        SELECT type_id, type_name, workout_type 
        FROM exercise_type 
        WHERE type_name LIKE ${`%${q}%`} AND workout_type = ${category}
      `
    } else {
      rows = await prisma.$queryRaw`
        SELECT type_id, type_name, workout_type 
        FROM exercise_type 
        WHERE type_name LIKE ${`%${q}%`}
      `
    }

    res.json(rows)
  } catch (error) {
    console.error('searchExercise error:', error)
    res.status(500).json({ error: 'Failed to search exercise' })
  }
}
