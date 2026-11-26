'use client';

import { useEffect, useRef } from 'react';
import { useFlagsmith } from '@flagsmith/flagsmith/react';
import { TRAITS } from '@/lib/experiment';

const VISIT_KEY = 'tmai_visit_count';

/**
 * Syncs Flagsmith identity traits on each visit.
 * Traits power Segments in Flagsmith (e.g. urgency_banner for urgency_level=high).
 * @see https://github.com/Flagsmith/flagsmith — identities & traits
 */
export function TraitSync() {
  const hasFlagsmith = Boolean(process.env.NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_KEY);
  if (!hasFlagsmith) return null;
  return <TraitSyncInner />;
}

function TraitSyncInner() {
  const flagsmith = useFlagsmith();
  const ran = useRef(false);

  useEffect(() => {
    if (!flagsmith?.identity || ran.current) return;
    ran.current = true;

    let visits = 1;
    try {
      visits = Number(window.localStorage.getItem(VISIT_KEY) ?? '0') + 1;
      window.localStorage.setItem(VISIT_KEY, String(visits));
    } catch {
      // ignore storage errors
    }

    const language =
      typeof navigator !== 'undefined' ? navigator.language.slice(0, 2) || 'en' : 'en';

    const existingUrgency = flagsmith.getTrait?.(TRAITS.URGENCY_LEVEL);
    const traits: Record<string, string | number | boolean> = {
      [TRAITS.PREFERRED_LANGUAGE]: language,
      [TRAITS.RETURNING_VISITOR]: visits > 1,
      [TRAITS.VISIT_COUNT]: visits,
      [TRAITS.APP_SURFACE]: 'telemedicine_web',
    };
    if (existingUrgency == null || existingUrgency === '') {
      traits[TRAITS.URGENCY_LEVEL] = 'routine';
    }

    void flagsmith.setTraits(traits);
  }, [flagsmith]);

  return null;
}
