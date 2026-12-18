import { NextFunction, Request, Response } from "express";
import auditLogService from "../services/audit-log.service.js";
import { NotFoundError } from "../errors/NotFoundError.js";

export async function getAllAuditLogs(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const logs = await auditLogService.getAll({
      userId: req.query.userId
        ? Number(req.query.userId)
        : undefined,
      action: req.query.action as any,
      entity: req.query.entity as any,
      entityId: req.query.entityId
        ? Number(req.query.entityId)
        : undefined,
    });

    res.status(200).json({
      success: true,
      data: logs,
    });
  } catch (error) {
    return next(error);
  }
}

export async function getAuditLogById(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = Number(req.params.id);

    const log = await auditLogService.getById(id);

    if (!log) {
      throw new NotFoundError("Audit log not found");
    }

    res.status(200).json({
      success: true,
      data: log,
    });
  } catch (error) {
    return next(error);
  }
}