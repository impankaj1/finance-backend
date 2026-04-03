import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";

const router = Router();

router.get("/", authenticate, authorize(["admin"]), (req, res) => {
  res.json({ message: "All users (admin only)" });
});

export default router;
