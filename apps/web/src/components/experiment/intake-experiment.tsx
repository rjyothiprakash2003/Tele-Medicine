'use client';

import { useCallback, useMemo, useState } from 'react';
import {
  useExperiment,
  useFlagsmith,
  useFlagsmithLoading,
} from '@flagsmith/flagsmith/react';
import {
  EXPERIMENT_FLAG,
  INTAKE_VARIANTS,
  METRIC_CONSULTATION_ENGAGED,
  METRIC_EMERGENCY_ESCALATION,
  normalizeIntakeVariant,
  type IntakeVariant,
} from '@/lib/experiment';
import { getVisitorId } from '@/lib/visitor-id';
import { ExperimentBadge } from './experiment-badge';
import { PersonaBanner } from './persona-banner';
import { GuidedTriage, formatTriageMessage, type TriageAnswers } from './guided-triage';
import { ChatConsultation } from '@/components/chat-consultation';

/**
 * Core of the Track 01 experiment.
 * `useExperiment` records exposure when FlagsmithIntake mounts a variation.
 */
export function IntakeExperiment({ mode = 'CHAT' }: { mode?: 'CHAT' | 'ASSESSMENT' }) {
  const hasFlagsmith = Boolean(process.env.NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_KEY);

  if (hasFlagsmith) {
    return <FlagsmithIntake mode={mode} />;
  }
  return <LocalIntake mode={mode} />;
}

function FlagsmithIntake({ mode }: { mode: 'CHAT' | 'ASSESSMENT' }) {
  const flagsmith = useFlagsmith();
  const loading = useFlagsmithLoading();
  const experimentFlag = useExperiment(EXPERIMENT_FLAG);
  const variant = normalizeIntakeVariant(experimentFlag?.value);

  const onEngaged = useCallback(() => {
    flagsmith.trackEvent(METRIC_CONSULTATION_ENGAGED, {
      traits: { intake_variant: variant },
    });
  }, [flagsmith, variant]);

  const onEmergency = useCallback(() => {
    flagsmith.trackEvent(METRIC_EMERGENCY_ESCALATION, {
      traits: { intake_variant: variant },
    });
  }, [flagsmith, variant]);

  const stillLoading = loading?.isFetching === true && experimentFlag == null;

  if (stillLoading) {
    return (
      <div className="rounded-3xl border border-brand-900/10 bg-white/85 p-8 shadow-soft">
        <p className="text-sm text-ink-700">Loading experiment assignment…</p>
      </div>
    );
  }

  return (
    <IntakeShell
      mode={mode}
      variant={variant}
      onConsultationEngaged={onEngaged}
      onEmergencyEscalation={onEmergency}
    />
  );
}

function LocalIntake({ mode }: { mode: 'CHAT' | 'ASSESSMENT' }) {
  const variant = useMemo<IntakeVariant>(() => {
    const id = getVisitorId();
    const hash = Array.from(id).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    return hash % 2 === 0 ? INTAKE_VARIANTS.GUIDED_TRIAGE : INTAKE_VARIANTS.DIRECT_CHAT;
  }, []);

  return <IntakeShell mode={mode} variant={variant} />;
}

function IntakeShell({
  mode,
  variant,
  onConsultationEngaged,
  onEmergencyEscalation,
}: {
  mode: 'CHAT' | 'ASSESSMENT';
  variant: IntakeVariant;
  onConsultationEngaged?: () => void;
  onEmergencyEscalation?: () => void;
}) {
  const [triageSeed, setTriageSeed] = useState<string | null>(null);
  const [triageDone, setTriageDone] = useState(false);

  function finishTriage(answers: TriageAnswers) {
    setTriageSeed(formatTriageMessage(answers));
    setTriageDone(true);
  }

  const showGuided = variant === INTAKE_VARIANTS.GUIDED_TRIAGE && !triageDone;

  return (
    <div>
      <ExperimentBadge />
      <PersonaBanner />
      {showGuided ? (
        <GuidedTriage onComplete={finishTriage} />
      ) : (
        <ChatConsultation
          mode={mode}
          intakeVariant={variant}
          seedMessage={triageSeed ?? undefined}
          autoStart={Boolean(triageSeed)}
          onConsultationEngaged={onConsultationEngaged}
          onEmergencyEscalation={onEmergencyEscalation}
        />
      )}
    </div>
  );
}
