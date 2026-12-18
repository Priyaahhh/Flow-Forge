import { useQuery } from "@tanstack/react-query";
import { getHealth, getReadiness } from "../services/healthService";

export function useHealth() {
  return useQuery({
    queryKey: ["health"],
    queryFn: getHealth,
    refetchInterval: 10_000,
    retry: false,
  });
}

export function useReadiness() {
  return useQuery({
    queryKey: ["health", "ready"],
    queryFn: getReadiness,
    refetchInterval: 10_000,
    retry: false,
  });
}
