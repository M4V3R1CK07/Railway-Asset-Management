import auditLogRepository from "../repositories/audit-log.repository.js";
import {
  AuditLogQueryDto,
  CreateAuditLogDto,
  AuditAction,
  AuditEntity,
} from "../types/audit-log.types.js";

class AuditLogService {
  async create(data: CreateAuditLogDto) {
    return auditLogRepository.create(data);
  }

  async record(
    userId: number | undefined,
    action: AuditAction,
    entity: AuditEntity,
    entityId?: number,
    details?: Record<string, unknown>
  ) {
    return auditLogRepository.create({
      userId,
      action,
      entity,
      entityId,
      details,
    });
  }

  async getAll(filters?: AuditLogQueryDto) {
    const logs = await auditLogRepository.getAll(filters);

    return logs.map((log) => ({
      ...log,
      details: log.details
        ? JSON.parse(log.details)
        : null,
    }));
  }

  async getById(id: number) {
    const log = await auditLogRepository.getById(id);

    if (!log) {
      return null;
    }

    return {
      ...log,
      details: log.details
        ? JSON.parse(log.details)
        : null,
    };
  }
}

export default new AuditLogService();