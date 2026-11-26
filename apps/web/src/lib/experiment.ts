/** Flagsmith Experimentation — Track 01: Test Something Real */

export const EXPERIMENT_FLAG = 'intake_flow' as const;

/** Multivariate variation values (must match Flagsmith flag variation labels). */
export const INTAKE_VARIANTS = {
  DIRECT_CHAT: 'direct_chat',
  GUIDED_TRIAGE: 'guided_triage',
} as const;

export type IntakeVariant =
  (typeof INTAKE_VARIANTS)[keyof typeof INTAKE_VARIANTS];

/** Primary metric event — fires when the visitor sends their first consultation message. */
export const METRIC_CONSULTATION_ENGAGED = 'consultation_engaged';

/**
 * Guardrail metric — fires on emergency escalation.
 * We do not expect (or want) guided triage to increase this.
 */
export const METRIC_EMERGENCY_ESCALATION = 'emergency_escalation';

/** Secondary feature flags (gradual rollout / kill switches). */
export const FEATURE_FLAGS = {
  AI_VIDEO_ENABLED: 'ai_video_enabled',
  SHOW_EXPERIMENT_BADGE: 'show_experiment_badge',
} as const;

export function normalizeIntakeVariant(raw: unknown): IntakeVariant {
  const value = String(raw ?? '').trim().toLowerCase();
  if (value === INTAKE_VARIANTS.GUIDED_TRIAGE) return INTAKE_VARIANTS.GUIDED_TRIAGE;
  return INTAKE_VARIANTS.DIRECT_CHAT;
}

export const HYPOTHESIS =
  'Visitors who complete a short guided symptom triage before chat are more likely to send a first consultation message than visitors dropped into a blank chat.';
