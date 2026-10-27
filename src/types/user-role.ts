export type UserRole = "student" | "tutor";

export const USER_ROLES: UserRole[] = ["student", "tutor"];

export type AuthStatePayload = {
  role: UserRole;
};
