// ─── Domain ──────────────────────────────────────────────────────────────────
export type DomainKey = 'work' | 'relationship' | 'self' | 'decision' | 'body' | 'other';

// ─── Impulse (Step 1) ────────────────────────────────────────────────────────
export type ImpulseKey =
  | 'ruminate' | 'withdraw' | 'explain' | 'push' | 'contact' | 'escape' | 'savor' | 'none';

// ─── Axis (Step 2) ───────────────────────────────────────────────────────────
export type AxisKey =
  | 'validity' | 'alignment' | 'safety' | 'control' | 'delivery' | 'fairness' | 'none';

// ─── Boundary signals (Step 3 Branch A) ──────────────────────────────────────
export type BoundaryKey =
  | 'dismissed' | 'misunderstood' | 'ignored' | 'judged' | 'out_of_control'
  | 'uncertain' | 'unfair' | 'boundary_crossed' | 'promise_broken' | 'time_pressure';

// ─── Shift signals (Step 3 Branch B) ─────────────────────────────────────────
export type ShiftKey = 'calmer' | 'boundaries' | 'less_care' | 'expressive' | 'distance' | 'observing';

// ─── Savor signals (Step 3 Branch C) ─────────────────────────────────────────
export type SavorKey = 'uncertain' | 'dismissed' | 'time_pressure';

export type Step3BranchKey = BoundaryKey | ShiftKey | SavorKey | 'none';
export type Step3Branch = 'boundary' | 'shift' | 'savor';

// ─── Card ────────────────────────────────────────────────────────────────────
export type CardStatus = 'draft' | 'incomplete' | 'complete';
export type InputSource = 'text' | 'voice' | 'mixed';

export interface CardData {
  id: string;
  createdAt: number;
  updatedAt: number;
  status: CardStatus;
  rawQuote: string;
  inputSource: InputSource;
  domains: DomainKey[];
  // Step 1
  impulse?: ImpulseKey;
  impulseNotes?: string;
  // Step 2
  axis?: AxisKey;
  axisNotes?: string;
  axisSkipped?: boolean;
  // Step 3
  step3Branch?: Step3Branch;
  step3Value?: Step3BranchKey;
  step3Notes?: string;
  step3Skipped?: boolean;
  savor_completion?: 'full';
  // Step 4 (Card Insight)
  eventSummary?: string;
  cardInsight?: CardInsight;
  adjustmentFeedback?: AdjustmentFeedback;
}

export interface CardInsight {
  mechanism: string;
  directionA: string;
  directionB: string;
}

export interface AdjustmentFeedback {
  accurate: boolean;
  reasons?: string[];
  supplement?: string;
}

// ─── Pattern ─────────────────────────────────────────────────────────────────
export type PatternStatus = 'candidate' | 'confirmed' | 'inactive';

export interface Pattern {
  id: string;
  createdAt: number;
  status: PatternStatus;
  expressionA: string;
  expressionB: string;
  expressionC: string;
  selectedExpression?: 'A' | 'B' | 'C';
  customName?: string;
  cardIds: string[];
  axis?: AxisKey;
  insight?: PatternInsight;
}

export interface PatternInsight {
  summary: string;
  mechanism?: string;
  outcome?: string;
  direction?: string;
}

// ─── Experiment ───────────────────────────────────────────────────────────────
export type ExperimentStatus = 'active' | 'done' | 'half' | 'skipped' | 'closed';

export interface Experiment {
  id: string;
  patternId: string;
  createdAt: number;
  status: ExperimentStatus;
  actionA: string;
  actionB: string;
  selectedAction?: 'A' | 'B';
  resultCardIds: string[];
}

// ─── Language ─────────────────────────────────────────────────────────────────
export type Lang = 'zh' | 'en';
