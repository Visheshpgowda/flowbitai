export type Decision =
  | "AUTO_APPROVE"
  | "HUMAN_REVIEW";

export interface DecisionResult {
  decision: Decision;
  reasons: string[];
}
