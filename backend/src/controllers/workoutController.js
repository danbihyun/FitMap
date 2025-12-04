import { prisma } from "../prismaClient.js";

export const getDayWorkout = async (req, res) => {
  try {
    const { user_id, date } = req.query;

    const logs = await prisma.workout_log.findMany({
      where: {
        user_id: Number(user_id),
        log_date: new Date(date)
      },
      include: {
        exercise_type: true
      }
    });

    const total_minutes = logs.reduce((sum, item) => sum + item.duration_min, 0);
    const total_kcal = logs.reduce((sum, item) => sum + (item.calories || 0), 0);

    res.json({
      total_minutes,
      total_kcal,
      items: logs
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createWorkout = async (req, res) => {
  try {
    const { user_id, exercise_type_id, date, duration_min, calories, intensity, memo } = req.body;

    const result = await prisma.workout_log.create({
      data: {
        user_id: Number(user_id),
        exercise_type_id: Number(exercise_type_id),
        log_date: new Date(date),
        duration_min: Number(duration_min),
        calories: calories ? Number(calories) : null,
        intensity,
        memo
      }
    });

    res.json(result);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateWorkout = async (req, res) => {
  try {
    const log_id = Number(req.params.id);
    const { duration_min, calories, memo } = req.body;

    const result = await prisma.workout_log.update({
      where: { log_id },
      data: {
        duration_min: duration_min ? Number(duration_min) : undefined,
        calories: calories ? Number(calories) : undefined,
        memo
      }
    });

    res.json(result);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteWorkout = async (req, res) => {
  try {
    const log_id = Number(req.params.id);

    const result = await prisma.workout_log.delete({
      where: { log_id }
    });

    res.json({ success: true });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
