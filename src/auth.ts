import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const JWT_SECRET = "dev_secret_change_later";

// in-memory user store for now
const users: { id: string; username: string; passwordHash: string }[] = [];

export async function register(username: string, password: string) {
  const existing = users.find((u) => u.username === username);
  if (existing) throw new Error("Username taken");

  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: crypto.randomUUID(), username, passwordHash };
  users.push(user);
  return user;
}

export async function login(username: string, password: string) {
  const user = users.find((u) => u.username === username);
  if (!user) throw new Error("User not found");

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) throw new Error("Wrong password");

  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET);
  return token;
}

export function verifyToken(token: string) {
  return jwt.verify(token, JWT_SECRET) as { id: string; username: string };
}
