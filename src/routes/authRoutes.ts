import { Router, Request, Response } from "express";
import { register, login } from "../auth";

const router = Router();

router.post("/register", async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    await register(username, password);
    const token = await login(username, password);
    res.json({ token });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

router.post("/login", async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    const token = await login(username, password);
    res.json({ token });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
