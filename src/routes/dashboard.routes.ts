import { Router } from "express";
import * as controller from "../controllers/dashboard.controller";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";

const router = Router();

router.get(
  "/summary",
  authenticate,
  authorize(["analyst", "admin"]),
  controller.getSummary,
);

router.get(
  "/category",
  authenticate,
  authorize(["analyst", "admin"]),
  controller.getCategoryBreakdown,
);

router.get(
  "/trends",
  authenticate,
  authorize(["analyst", "admin"]),
  controller.getMonthlyTrends,
);

router.get(
  "/recent",
  authenticate,
  authorize(["analyst", "admin"]),
  controller.getRecentActivity,
);

export default router;
