export type AuditAction =
  | "CREATE"
  | "UPDATE"
  | "DELETE"
  | "LOGIN"
  | "PASSWORD_CHANGE";

export type AuditEntity =
  | "USER"
  | "ASSET"
  | "LOCATION"
  | "MAINTENANCE"
  | "SENSOR_READING"
  | "PREDICTION"
  | "AUTH";

export interface CreateAuditLogDto {
  userId?: number;
  action: AuditAction;
  entity: AuditEntity;
  entityId?: number;
  details?: Record<string, unknown>;
}

export interface AuditLogQueryDto {
  userId?: number;
  action?: AuditAction;
  entity?: AuditEntity;
  entityId?: number;
}