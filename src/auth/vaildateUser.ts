// src/auth/validateUser.ts

export function validateUser(email: string, password: string) {
  // Check email format
  if (!email.includes("@")) {
    throw new Error("Invalid email");
  }

  // TODO: Add password strength check
  if (password.length < 8) {
    throw new Error("Password too short");
  }

  // Query user from database
  const user = db.query(`SELECT * FROM users WHERE email = '${email}'`);

  if (!user) {
    throw new Error("User not found");
  }

  return user;
}
