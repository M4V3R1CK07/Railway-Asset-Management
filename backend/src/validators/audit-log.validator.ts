import { NextFunction, Request, Response } from "express";
import { ValidationError } from "../errors/ValidationError.js";

const VALID_ACTIONS = [
  "CREATE",
  "UPDATE",
  "DELETE",
  "LOGIN",
  "PASSWORD_CHANGE",
] as const;

const VALID_ENTITIES = [
  "USER",
  "ASSET",
  "LOCATION",
  "MAINTENANCE",
  "SENSOR_READING",
  "PREDICTION",
  "AUTH",
] as const;

export function validateAuditLogQuery(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  try {
    if (
      req.query.action &&
      !VALID_ACTIONS.includes(
        req.query.action as (typeof VALID_ACTIONS)[number]
      )
    ) {
      throw new ValidationError("Invalid audit action");
    }

    if (
      req.query.entity &&
      !VALID_ENTITIES.includes(
        req.query.entity as (typeof VALID_ENTITIES)[number]
      )
    ) {
      throw new ValidationError("Invalid audit entity");
    }

    if (
      req.query.userId &&
      !Number.isInteger(Number(req.query.userId))
    ) {
      throw new ValidationError("userId must be a valid integer");
    }

    if (
      req.query.entityId &&
      !Number.isInteger(Number(req.query.entityId))
    ) {
      throw new ValidationError("entityId must be a valid integer");
    }

    next();
  } catch (error) {
    next(error);
  }
}