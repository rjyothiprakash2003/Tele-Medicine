import Link from 'next/link';
import {
  EXPERIMENT_FLAG,
  FEATURE_FLAGS,
  HYPOTHESIS,
  INTAKE_VARIANTS,
  METRIC_CONSULTATION_ENGAGED,
  METRIC_EMERGENCY_ESCALATION,
} from '@/lib/experiment';

export default function ExperimentPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
        Toggle Wars · Track 01 · Test Something Real
      </p>
      <h1 className="mt-2 font-display text-4xl text-ink-900">Flagsmith experiment lab</h1>
      <p className="mt-3 text-ink-700">
        One multivariate flag. One primary metric. Simulated traffic is enough for the hackathon —
        the experiment is the product.
      </p>

      <section className="mt-10 rounded-3xl border border-brand-900/10 bg-white/90 p-6 shadow-soft">
        <h2 className="font-display text-2xl text-ink-900">Hypothesis</h2>
        <p className="mt-3 text-ink-700">{HYPOTHESIS}</p>
      </section>

      <section className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-brand-900/10 bg-white/90 p-6">
          <h3 className="font-semibold text-brand-800">Control · {INTAKE_VARIANTS.DIRECT_CHAT}</h3>
          <p className="mt-2 text-sm text-ink-700">
            Blank chat start. Visitor clicks Begin, then faces an empty thread. Friction is low to
            start, high to write the first message.
          </p>
        </div>
        <div className="rounded-3xl border border-brand-900/10 bg-white/90 p-6">
          <h3 className="font-semibold text-brand-800">Treatment · {INTAKE_VARIANTS.GUIDED_TRIAGE}</h3>
          <p className="mt-2 text-sm text-ink-700">
            Three multiple-choice triage steps seed the consultation, then chat opens with context
            already captured.
          </p>
        </div>
      </section>

      <section className="mt-6 rounded-3xl border border-teal-700/20 bg-teal-50/60 p-6">
        <h2 className="font-display text-2xl text-ink-900">Flagsmith wiring</h2>
        <ul className="mt-3 space-y-2 text-sm text-ink-800">
          <li>
            Multivariate flag: <code className="rounded bg-white px-1.5 py-0.5">{EXPERIMENT_FLAG}</code>
          </li>
          <li>
            Primary metric event:{' '}
            <code className="rounded bg-white px-1.5 py-0.5">{METRIC_CONSULTATION_ENGAGED}</code>
          </li>
          <li>
            Guardrail metric:{' '}
            <code className="rounded bg-white px-1.5 py-0.5">{METRIC_EMERGENCY_ESCALATION}</code>
          </li>
          <li>
            Rollout flag: <code className="rounded bg-white px-1.5 py-0.5">{FEATURE_FLAGS.AI_VIDEO_ENABLED}</code>
          </li>
          <li>
            Demo badge: <code className="rounded bg-white px-1.5 py-0.5">{FEATURE_FLAGS.SHOW_EXPERIMENT_BADGE}</code>
          </li>
        </ul>
        <p className="mt-4 text-sm text-ink-700">
          Exposure is recorded with <code>useExperiment(&apos;{EXPERIMENT_FLAG}&apos;)</code> when the
          consultation intake renders. Conversion fires on the first real user message — not on page
          load.
        </p>
      </section>

      <section className="mt-6 rounded-3xl border border-brand-900/10 bg-white/90 p-6">
        <h2 className="font-display text-2xl text-ink-900">How to read results</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-ink-700">
          <li>Open the experiment in Flagsmith → Exposures should rise on both variations.</li>
          <li>
            Check win probability <em>and</em> the credible interval on the difference. If the interval
            still spans zero, say so — that is the honest reading.
          </li>
          <li>
            Confirm the guardrail did not spike on the winning variation before you ship the winner
            with the same flag.
          </li>
        </ol>
      </section>

      <section className="mt-6 rounded-3xl border border-brand-900/10 bg-white/90 p-6">
        <h2 className="font-display text-2xl text-ink-900">Also new: Flag Inspector</h2>
        <p className="mt-2 text-sm text-ink-700">
          Beyond Experimentation, this app uses Flagsmith remote config (
          <code>ai_assistant_persona</code>) and identity traits that power segments (
          <code>urgency_banner</code>) — core features from the{' '}
          <a
            href="https://github.com/Flagsmith/flagsmith"
            className="font-semibold text-brand-800 underline"
            target="_blank"
            rel="noreferrer"
          >
            Flagsmith open-source platform
          </a>
          .
        </p>
      </section>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/consult/chat"
          className="rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Enter the experiment
        </Link>
        <Link
          href="/flags"
          className="rounded-full border border-brand-900/15 px-5 py-2.5 text-sm font-semibold text-ink-900"
        >
          Open Flag Inspector
        </Link>
        <Link
          href="/how-it-works"
          className="rounded-full border border-brand-900/15 px-5 py-2.5 text-sm font-semibold text-ink-900"
        >
          How the product works
        </Link>
      </div>
    </div>
  );
}
