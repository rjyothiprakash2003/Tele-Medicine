import Link from 'next/link';
import { FlagInspector } from '@/components/experiment/flag-inspector';

export default function FlagsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
        New feature · Flagsmith identities, traits & remote config
      </p>
      <h1 className="mt-2 font-display text-4xl text-ink-900">Flag Inspector</h1>
      <p className="mt-3 max-w-2xl text-ink-700">
        Built on core Flagsmith capabilities from{' '}
        <a
          href="https://github.com/Flagsmith/flagsmith"
          className="font-semibold text-brand-800 underline"
          target="_blank"
          rel="noreferrer"
        >
          github.com/Flagsmith/flagsmith
        </a>
        : feature flags, remote config, identity traits, and segment targeting — live for this
        visitor.
      </p>
      <div className="mt-8">
        <FlagInspector />
      </div>
      <p className="mt-8 text-sm text-ink-600">
        Also see the A/B experiment at{' '}
        <Link href="/experiment" className="font-semibold text-brand-800 underline">
          /experiment
        </Link>
        .
      </p>
    </div>
  );
}
