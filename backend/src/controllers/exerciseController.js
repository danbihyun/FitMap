import { prisma } from "../prismaClient.js";

export const searchExercise = async (req, res) => {
  try {
    const { q, category } = req.query;

    const items = await prisma.exercise_type.findMany({
      where: {
        AND: [
          q ? { type_name: { contains: q } } : {},
          category ? { workout_type: category } : {}
        ]
      }
    });

    res.json(items);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
