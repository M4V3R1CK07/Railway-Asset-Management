import { NextFunction, Request, Response } from "express";
import { user_role } from "@prisma/client";
import { ForbiddenError } from "../errors/ForbiddenError.js";

export function authorizeRoles(
  ...allowedRoles: user_role[]
) {
  return (
    req: Request,
    _res: Response,
    next: NextFunction
  ) => {
    if (!req.user) {
      return next(
        new ForbiddenError("Authentication required")
      );
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new ForbiddenError(
          "You do not have permission to perform this action"
        )
      );
    }

    next();
  };
}