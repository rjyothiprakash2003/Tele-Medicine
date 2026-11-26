'use client';

import { useFlags, useFlagsmithLoading } from '@flagsmith/flagsmith/react';
import {
  EXPERIMENT_FLAG,
  FEATURE_FLAGS,
  normalizeIntakeVariant,
} from '@/lib/experiment';
import { getVisitorId } from '@/lib/visitor-id';

/** Compact variant chip for demos — proves the flag is driving the UI. */
export function ExperimentBadge() {
  const hasFlagsmith = Boolean(process.env.NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_KEY);

  if (hasFlagsmith) {
    return <FlagsmithBadge />;
  }

  const id = typeof window !== 'undefined' ? getVisitorId() : 'local';
  const hash = Array.from(id).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const variant = hash % 2 === 0 ? 'guided_triage' : 'direct_chat';

  return (
    <Badge
      variant={variant}
      note="local fallback — set NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_KEY"
    />
  );
}

function FlagsmithBadge() {
  const loading = useFlagsmithLoading();
  const flags = useFlags([EXPERIMENT_FLAG, FEATURE_FLAGS.SHOW_EXPERIMENT_BADGE]);
  const show = flags[FEATURE_FLAGS.SHOW_EXPERIMENT_BADGE]?.enabled !== false;
  if (!show) return null;

  const variant = normalizeIntakeVariant(flags[EXPERIMENT_FLAG]?.value);
  const ready = loading?.isFetching === false || loading == null;

  return <Badge variant={ready ? variant : 'loading…'} />;
}

function Badge({ variant, note }: { variant: string; note?: string }) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2 rounded-2xl border border-teal-700/20 bg-teal-50/80 px-4 py-2 text-xs text-teal-950">
      <span className="font-semibold uppercase tracking-wide text-teal-800">
        Flagsmith experiment
      </span>
      <span className="font-mono">
        {EXPERIMENT_FLAG} = {variant}
      </span>
      {note && <span className="text-amber-800">({note})</span>}
    </div>
  );
}
