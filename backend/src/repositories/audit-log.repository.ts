import { prisma } from "../config/prisma.js";
import {
  CreateAuditLogDto,
  AuditLogQueryDto,
} from "../types/audit-log.types.js";

class AuditLogRepository {
  async create(data: CreateAuditLogDto) {
    return prisma.auditlog.create({
      data: {
        userId: data.userId,
        action: data.action,
        entity: data.entity,
        entityId: data.entityId,
        details: data.details
          ? JSON.stringify(data.details)
          : null,
      },
    });
  }

  async getAll(filters?: AuditLogQueryDto) {
    return prisma.auditlog.findMany({
      where: {
        userId: filters?.userId,
        action: filters?.action,
        entity: filters?.entity,
        entityId: filters?.entityId,
      },
      include: {
        user: {
          select: {
            id: true,
            employeeId: true,
            fullName: true,
            email: true,
            role: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async getById(id: number) {
    return prisma.auditlog.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            employeeId: true,
            fullName: true,
            email: true,
            role: true,
          },
        },
      },
    });
  }
}

export default new AuditLogRepository();