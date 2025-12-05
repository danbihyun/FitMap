import express from 'express';
import bcrypt from 'bcrypt';
import prisma from '../prismaClient.js';

const router = express.Router();

// =============================
// 🔍 아이디 찾기
// =============================
router.post('/find-id', async (req, res) => {
  const { username } = req.body;
  console.log('🔍 아이디 찾기 요청:', { username }); // 디버깅용

  try {
    const user = await prisma.users.findFirst({
      where: { username },
      select: { email: true }
    });

    console.log('🔍 DB 조회 결과:', user); // 디버깅용

    if (!user) {
      return res.json({ ok: false, msg: '닉네임이 존재하지 않습니다.' });
    }

    return res.json({ ok: true, email: user.email });
  } catch (err) {
    console.error('🔍 에러:', err);
    res.status(500).json({ ok: false });
  }
});

// =============================
// 🔐 비밀번호 찾기
// =============================
router.post('/find-password', async (req, res) => {
  const { email, username } = req.body;

  try {
    const user = await prisma.users.findFirst({
      where: { email, username },
      select: { user_id: true }
    });

    if (!user) {
      return res.json({ ok: false, msg: '정보가 일치하지 않습니다.' });
    }

    return res.json({ ok: true, user_id: user.user_id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false });
  }
});

// =============================
// 🔐 비밀번호 재설정
// =============================
router.post('/reset-password', async (req, res) => {
  const user_id = Number(req.body.user_id);
  const password = req.body.password;

  if (!password) {
    return res.json({ ok: false, msg: '비밀번호가 필요합니다.' });
  }

  try {
    const hash = await bcrypt.hash(password, 10);

    await prisma.users.update({
      where: { user_id },
      data: { password: hash }
    });

    return res.json({ ok: true });
  } catch (err) {
    console.error('❌ reset-password error:', err);
    return res.status(500).json({ ok: false });
  }
});

export default router;
