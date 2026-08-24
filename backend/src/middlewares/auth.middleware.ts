import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { UnauthorizedError } from "../errors/UnauthorizedError.js";

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }

  return secret;
}

function isValidJwtPayload(
  payload: string | jwt.JwtPayload
): payload is jwt.JwtPayload & {
  userId: number;
  role: "ADMIN" | "ENGINEER" | "TECHNICIAN";
} {
  if (typeof payload === "string") {
    return false;
  }

  return (
    typeof payload.userId === "number" &&
    ["ADMIN", "ENGINEER", "TECHNICIAN"].includes(
      payload.role as string
    )
  );
}

export function authenticate(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(
        new UnauthorizedError("Authentication token is required")
      );
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return next(
        new UnauthorizedError("Authentication token is required")
      );
    }

    const decoded = jwt.verify(
      token,
      getJwtSecret()
    );

    if (!isValidJwtPayload(decoded)) {
      return next(
        new UnauthorizedError("Invalid authentication token")
      );
    }

    req.user = {
      userId: decoded.userId,
      role: decoded.role,
    };

    next();
  } catch {
    return next(
      new UnauthorizedError("Invalid or expired authentication token")
    );
  }
}