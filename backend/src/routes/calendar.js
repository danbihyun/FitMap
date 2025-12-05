import express from 'express'
import * as calendarController from '../controllers/calendarController.js'

const router = express.Router()

// 목표 관련
router.get('/goal', calendarController.getGoal)
router.post('/goal', calendarController.saveGoal)

// 운동 기록 관련
router.get('/workout/day', calendarController.getDayWorkout)
router.post('/workout', calendarController.addWorkout)
router.put('/workout/:id', calendarController.updateWorkout)
router.delete('/workout/:id', calendarController.deleteWorkout)

// 운동 검색
router.get('/exercise/search', calendarController.searchExercise)

export default router
