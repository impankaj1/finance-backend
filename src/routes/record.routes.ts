import { Router } from "express";
import * as controller from "../controllers/record.controller";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";
import { validate } from "../middlewares/validate.middleware";
import {
  createRecordSchema,
  updateRecordSchema,
} from "../validators/record.schema";

const router = Router();

// All logged-in users
router.get("/", authenticate, controller.getRecords);

// Admin only
router.post(
  "/",
  authenticate,
  authorize(["admin"]),
  validate(createRecordSchema),
  controller.createRecord,
);

router.patch(
  "/:id",
  authenticate,
  authorize(["admin"]),
  validate(updateRecordSchema),
  controller.updateRecord,
);

router.delete(
  "/:id",
  authenticate,
  authorize(["admin"]),
  controller.deleteRecord,
);

export default router;
