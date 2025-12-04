import { prisma } from "../prismaClient.js";

export const getGoal = async (req, res) => {
  try {
    const { user_id, date } = req.query;

    const goal = await prisma.goal.findFirst({
      where: { user_id: Number(user_id), goal_date: new Date(date) }
    });

    res.json(goal || null);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const upsertGoal = async (req, res) => {
  try {
    const { user_id, date, target_min } = req.body;

    const existing = await prisma.goal.findFirst({
      where: { user_id: Number(user_id), goal_date: new Date(date) }
    });

    let result = null;

    if (!existing) {
      result = await prisma.goal.create({
        data: {
          user_id: Number(user_id),
          goal_date: new Date(date),
          target_min: Number(target_min)
        }
      });
    } else {
      result = await prisma.goal.update({
        where: { goal_id: existing.goal_id },
        data: { target_min: Number(target_min) }
      });
    }

    res.json(result);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
