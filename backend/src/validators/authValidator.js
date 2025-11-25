export function validateRegisterPayload(body) {
  const { email, password } = body;

  if (!email || !password) {
    const error = new Error("email과 password는 필수입니다.");
    error.status = 400;
    throw error;
  }

  return body;
}

export function validateLoginPayload(body) {
  const { email, password } = body;

  if (!email || !password) {
    const error = new Error("email과 password는 필수입니다.");
    error.status = 400;
    throw error;
  }

  return { email, password };
}

