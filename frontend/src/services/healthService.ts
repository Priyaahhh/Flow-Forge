import { api } from "./api";
import type { HealthResponse, ReadinessResponse } from "../types/health";

export async function getHealth(): Promise<HealthResponse> {
  const res = await api.get<HealthResponse>("/health");
  return res.data;
}

export async function getReadiness(): Promise<ReadinessResponse> {
  // 503 is a meaningful answer here ("degraded"), not a transport failure.
  const res = await api.get<ReadinessResponse>("/health/ready", {
    validateStatus: (status) => status === 200 || status === 503,
  });
  return res.data;
}
