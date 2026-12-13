/** Errores de dominio con código estable (para UI, API y pruebas). */
export class DomainError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = "DomainError";
  }
}

export class ForbiddenError extends DomainError {
  constructor(permission: string) {
    super("FORBIDDEN", `No tienes permiso para esta acción (${permission}).`, { permission });
    this.name = "ForbiddenError";
  }
}

export class NotFoundError extends DomainError {
  constructor(entity: string, id?: string) {
    super("NOT_FOUND", `${entity} no encontrado.`, { entity, id });
    this.name = "NotFoundError";
  }
}

export class ValidationError extends DomainError {
  constructor(message: string, fieldErrors?: Record<string, string[] | undefined>) {
    super("VALIDATION", message, { fieldErrors });
    this.name = "ValidationError";
  }
}

export class ConflictError extends DomainError {
  constructor(message: string, details?: Record<string, unknown>) {
    super("CONFLICT", message, details);
    this.name = "ConflictError";
  }
}

/** Código de Postgres/Prisma para violación de unicidad. */
export function isUniqueViolation(err: unknown): boolean {
  return (
    typeof err === "object" && err !== null && "code" in err && (err as { code: unknown }).code === "P2002"
  );
}
