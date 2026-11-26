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
  /** Remote config string: empathetic | clinical | brief */
  AI_ASSISTANT_PERSONA: 'ai_assistant_persona',
  /** Segment-targeted banner for high-urgency traits */
  URGENCY_BANNER: 'urgency_banner',
} as const;

/** Identity traits written to Flagsmith (drive segments / targeting). */
export const TRAITS = {
  PREFERRED_LANGUAGE: 'preferred_language',
  URGENCY_LEVEL: 'urgency_level',
  RETURNING_VISITOR: 'returning_visitor',
  VISIT_COUNT: 'visit_count',
  APP_SURFACE: 'app_surface',
} as const;

export const ASSISTANT_PERSONAS = {
  EMPATHETIC: 'empathetic',
  CLINICAL: 'clinical',
  BRIEF: 'brief',
} as const;

export type AssistantPersona =
  (typeof ASSISTANT_PERSONAS)[keyof typeof ASSISTANT_PERSONAS];

export function normalizePersona(raw: unknown): AssistantPersona {
  const value = String(raw ?? '').trim().toLowerCase();
  if (value === ASSISTANT_PERSONAS.CLINICAL) return ASSISTANT_PERSONAS.CLINICAL;
  if (value === ASSISTANT_PERSONAS.BRIEF) return ASSISTANT_PERSONAS.BRIEF;
  return ASSISTANT_PERSONAS.EMPATHETIC;
}

export function personaCopy(persona: AssistantPersona) {
  switch (persona) {
    case ASSISTANT_PERSONAS.CLINICAL:
      return {
        title: 'Clinical AI intake',
        subtitle:
          'Structured questions, precise wording, and clear uncertainty framing.',
        placeholder: 'Chief concern, onset, and key symptoms…',
        toneNote: 'Persona: clinical (Flagsmith remote config)',
      };
    case ASSISTANT_PERSONAS.BRIEF:
      return {
        title: 'Quick AI check-in',
        subtitle: 'Short answers. One question at a time. Fast token handoff.',
        placeholder: 'What hurts, and since when?',
        toneNote: 'Persona: brief (Flagsmith remote config)',
      };
    default:
      return {
        title: 'AI health chat',
        subtitle:
          'Tell us what you are feeling — we will listen carefully and guide the next steps.',
        placeholder: 'Describe your concern in your own words…',
        toneNote: 'Persona: empathetic (Flagsmith remote config)',
      };
  }
}

export function normalizeIntakeVariant(raw: unknown): IntakeVariant {
  const value = String(raw ?? '').trim().toLowerCase();
  if (value === INTAKE_VARIANTS.GUIDED_TRIAGE) return INTAKE_VARIANTS.GUIDED_TRIAGE;
  return INTAKE_VARIANTS.DIRECT_CHAT;
}

export const HYPOTHESIS =
  'Visitors who complete a short guided symptom triage before chat are more likely to send a first consultation message than visitors dropped into a blank chat.';
