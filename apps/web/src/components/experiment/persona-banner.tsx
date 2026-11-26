'use client';

import { useFlags } from '@flagsmith/flagsmith/react';
import { FEATURE_FLAGS, normalizePersona, personaCopy } from '@/lib/experiment';

/** Applies Flagsmith remote-config persona + segment urgency banner to consultation chrome. */
export function PersonaBanner() {
  const hasFlagsmith = Boolean(process.env.NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_KEY);
  if (!hasFlagsmith) return null;
  return <PersonaBannerInner />;
}

function PersonaBannerInner() {
  const flags = useFlags([FEATURE_FLAGS.AI_ASSISTANT_PERSONA, FEATURE_FLAGS.URGENCY_BANNER]);
  const persona = normalizePersona(flags[FEATURE_FLAGS.AI_ASSISTANT_PERSONA]?.value);
  const copy = personaCopy(persona);
  const urgencyOn = flags[FEATURE_FLAGS.URGENCY_BANNER]?.enabled === true;

  return (
    <div className="mb-4 grid gap-2">
      {urgencyOn && (
        <div className="rounded-2xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-950">
          <span className="font-semibold">High urgency segment active. </span>
          If symptoms feel life-threatening, call 112 / 108 now — do not wait on the AI chat.
        </div>
      )}
      <div className="rounded-2xl border border-teal-700/15 bg-teal-50/70 px-4 py-2 text-xs text-teal-950">
        {copy.toneNote} · change <code>{FEATURE_FLAGS.AI_ASSISTANT_PERSONA}</code> in Flagsmith to
        switch tone without redeploying
      </div>
    </div>
  );
}
