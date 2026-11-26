'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import flagsmith from '@flagsmith/flagsmith';
import { FlagsmithProvider } from '@flagsmith/flagsmith/react';
import { getVisitorId } from '@/lib/visitor-id';

type Props = { children: ReactNode };

/**
 * Boots Flagsmith with a stable anonymous identity and event collection enabled.
 * Without NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_KEY the app still renders (local demos),
 * but experiment exposures/events will not reach Flagsmith Cloud.
 */
export function FlagsmithAppProvider({ children }: Props) {
  const environmentID = process.env.NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_KEY ?? '';
  const [identity, setIdentity] = useState<string | null>(null);

  useEffect(() => {
    if (!environmentID) return;
    setIdentity(getVisitorId());
  }, [environmentID]);

  useEffect(() => {
    if (!environmentID || !identity) return;
    const flush = () => {
      void flagsmith.flushEvents();
    };
    window.addEventListener('pagehide', flush);
    window.addEventListener('beforeunload', flush);
    return () => {
      window.removeEventListener('pagehide', flush);
      window.removeEventListener('beforeunload', flush);
      flush();
    };
  }, [environmentID, identity]);

  const options = useMemo(() => {
    if (!environmentID || !identity) return null;
    return {
      environmentID,
      identity,
      enableEvents: true as const,
      cacheFlags: true,
      // Matches Flagsmith README pattern: react to remote flag changes.
      onChange: () => {
        // FlagsmithProvider / useFlags subscribers re-render from SDK state.
      },
    };
  }, [environmentID, identity]);

  // No Flagsmith key → render app without provider (local fallback path).
  if (!environmentID) {
    return <>{children}</>;
  }

  // Key present but identity not ready yet → avoid Flagsmith hooks outside the provider.
  if (!options) {
    return null;
  }

  return (
    <FlagsmithProvider flagsmith={flagsmith} options={options}>
      {children}
    </FlagsmithProvider>
  );
}
