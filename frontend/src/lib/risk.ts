export type RiskLevel = "low" | "medium" | "high" | "critical"

export interface RiskMeta {
  label: string
  order: number
  badge: string
  dot: string
  bar: string
  hex: string
}

export const RISK_LEVELS: RiskLevel[] = ["low", "medium", "high", "critical"]

export const RISK_META: Record<RiskLevel, RiskMeta> = {
  low: {
    label: "Low",
    order: 0,
    badge:
      "border-emerald-600/30 bg-emerald-50 text-emerald-800",
    dot: "bg-emerald-600 ring-2 ring-emerald-600/15",
    bar: "bg-emerald-500",
    hex: "#10b981",
  },
  medium: {
    label: "Medium",
    order: 1,
    badge:
      "border-amber-500/35 bg-amber-50 text-amber-800",
    dot: "bg-amber-500 ring-2 ring-amber-500/20",
    bar: "bg-amber-500",
    hex: "#f59e0b",
  },
  high: {
    label: "High",
    order: 2,
    badge:
      "border-orange-500/35 bg-orange-50 text-orange-800",
    dot: "bg-orange-500 ring-2 ring-orange-500/20",
    bar: "bg-orange-500",
    hex: "#f97316",
  },
  critical: {
    label: "Critical",
    order: 3,
    badge:
      "border-rose-600/35 bg-rose-50 text-rose-800",
    dot: "bg-rose-600 ring-2 ring-rose-600/15",
    bar: "bg-rose-500",
    hex: "#f43f5e",
  },
}

export function riskLevelFromScore(score: number): RiskLevel {
  if (score >= 75) return "critical"
  if (score >= 50) return "high"
  if (score >= 25) return "medium"
  return "low"
}

export function toRiskLevel(value: string | null | undefined): RiskLevel | null {
  if (!value) return null
  const lowered = value.toLowerCase()
  if (lowered === "low" || lowered === "medium" || lowered === "high" || lowered === "critical") {
    return lowered
  }
  return null
}

export function riskLevelFromScoreOrNull(score: number | null | undefined): RiskLevel | null {
  if (score === null || score === undefined) return null
  return riskLevelFromScore(score)
}
