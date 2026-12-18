export interface HealthResponse {
  status: "ok";
  service: string;
  version: string;
  environment: string;
  timestamp: string;
}

export type CheckStatus = "ok" | "error";

export interface ReadinessResponse {
  status: "ok" | "degraded";
  checks: Record<string, CheckStatus>;
}
