export const BETA_STATUSES = ["new", "reviewing", "shortlisted", "waitlisted", "accepted", "declined"] as const;
export type BetaStatus = (typeof BETA_STATUSES)[number];
