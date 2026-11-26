'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { FlagsmithAppProvider } from '@/components/flagsmith-provider';
import { TraitSync } from '@/components/experiment/trait-sync';

export function Providers({ children }: { children: React.ReactNode }) {
  const [client] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={client}>
      <FlagsmithAppProvider>
        <TraitSync />
        {children}
      </FlagsmithAppProvider>
    </QueryClientProvider>
  );
}
