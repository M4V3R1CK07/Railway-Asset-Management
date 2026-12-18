import { Router } from "express";

import {
  getAllAuditLogs,
  getAuditLogById,
} from "../controllers/audit-log.controller.js";

import { validateAuditLogQuery } from "../validators/audit-log.validator.js";

import { authenticate } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";
import { user_role } from "@prisma/client";

const router = Router();

router.get(
  "/",
  authenticate,
  authorizeRoles(user_role.ADMIN),
  validateAuditLogQuery,
  getAllAuditLogs
);

router.get(
  "/:id",
  authenticate,
  authorizeRoles(user_role.ADMIN),
  getAuditLogById
);

export default router;