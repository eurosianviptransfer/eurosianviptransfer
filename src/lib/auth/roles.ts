export const ADMIN_ROLES = ["SUPER_ADMIN", "ADMIN", "DISPATCHER", "CONTENT_MANAGER"] as const;
export const STAFF_ROLES = ["DRIVER", "GREETER"] as const;

export type AdminRole = (typeof ADMIN_ROLES)[number];
export type StaffRole = (typeof STAFF_ROLES)[number];
export type Role = AdminRole | StaffRole;

export function isAdminRole(role?: string | null): role is AdminRole {
  return role !== undefined && role !== null && ADMIN_ROLES.includes(role as AdminRole);
}

export function isStaffRole(role?: string | null): role is StaffRole {
  return role !== undefined && role !== null && STAFF_ROLES.includes(role as StaffRole);
}

export function isSuperAdminRole(role?: string | null): role is "SUPER_ADMIN" {
  return role === "SUPER_ADMIN";
}
