'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  useFlags,
  useFlagsmith,
  useFlagsmithLoading,
} from '@flagsmith/flagsmith/react';
import {
  ASSISTANT_PERSONAS,
  EXPERIMENT_FLAG,
  FEATURE_FLAGS,
  TRAITS,
  normalizePersona,
  personaCopy,
} from '@/lib/experiment';

const WATCHED_FLAGS = [
  EXPERIMENT_FLAG,
  FEATURE_FLAGS.AI_VIDEO_ENABLED,
  FEATURE_FLAGS.SHOW_EXPERIMENT_BADGE,
  FEATURE_FLAGS.AI_ASSISTANT_PERSONA,
  FEATURE_FLAGS.URGENCY_BANNER,
] as const;

/**
 * Live Flag Inspector — inspired by Flagsmith identity + remote config.
 * Shows which flags this visitor sees, lets you set traits that drive segments,
 * and reflects remote-config persona without a redeploy.
 */
export function FlagInspector() {
  const hasFlagsmith = Boolean(process.env.NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_KEY);

  if (!hasFlagsmith) {
    return (
      <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-amber-950">
        <h2 className="font-display text-2xl">Flagsmith key required</h2>
        <p className="mt-2 text-sm">
          Set <code>NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_KEY</code> in{' '}
          <code>apps/web/.env.local</code>, create the flags listed in FLAGSMITH_SETUP.md, then
          reload. Until then the inspector cannot talk to Flagsmith Cloud.
        </p>
      </div>
    );
  }

  return <FlagInspectorLive />;
}

function FlagInspectorLive() {
  const flagsmith = useFlagsmith();
  const loading = useFlagsmithLoading();
  const flags = useFlags([...WATCHED_FLAGS]);
  const [urgency, setUrgency] = useState('routine');
  const [language, setLanguage] = useState('en');
  const [note, setNote] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const currentUrgency = flagsmith.getTrait?.(TRAITS.URGENCY_LEVEL);
    const currentLang = flagsmith.getTrait?.(TRAITS.PREFERRED_LANGUAGE);
    if (typeof currentUrgency === 'string') setUrgency(currentUrgency);
    if (typeof currentLang === 'string') setLanguage(currentLang);
  }, [flagsmith, tick]);

  // Realtime: Flagsmith onChange (see Flagsmith README init example).
  useEffect(() => {
    const handler = () => setTick((t) => t + 1);
    flagsmith?.getFlags?.().then?.(handler).catch?.(() => undefined);
    return undefined;
  }, [flagsmith]);

  const saveTraits = useCallback(async () => {
    setNote(null);
    try {
      await flagsmith.setTraits({
        [TRAITS.URGENCY_LEVEL]: urgency,
        [TRAITS.PREFERRED_LANGUAGE]: language,
      });
      await flagsmith.getFlags();
      setTick((t) => t + 1);
      setNote(
        'Traits saved. If you created a Segment on urgency_level=high that enables urgency_banner, it should update after Flagsmith evaluates.',
      );
    } catch (err) {
      setNote(err instanceof Error ? err.message : 'Could not save traits');
    }
  }, [flagsmith, urgency, language]);

  const persona = normalizePersona(flags[FEATURE_FLAGS.AI_ASSISTANT_PERSONA]?.value);
  const copy = personaCopy(persona);
  const urgencyOn = flags[FEATURE_FLAGS.URGENCY_BANNER]?.enabled === true;

  return (
    <div className="grid gap-6">
      {urgencyOn && (
        <div className="rounded-2xl border border-rose-300 bg-rose-50 p-4 text-rose-950" role="alert">
          <p className="font-semibold">Urgency banner (segment-targeted)</p>
          <p className="mt-1 text-sm">
            Flag <code>{FEATURE_FLAGS.URGENCY_BANNER}</code> is on for this identity — typically
            because trait <code>urgency_level</code> matched a Flagsmith Segment. This is remote
            config + targeting without a redeploy.
          </p>
        </div>
      )}

      <section className="rounded-3xl border border-brand-900/10 bg-white/90 p-6 shadow-soft">
        <h2 className="font-display text-2xl text-ink-900">Identity</h2>
        <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-ink-500">Identifier</dt>
            <dd className="font-mono text-ink-900">{flagsmith.identity ?? '—'}</dd>
          </div>
          <div>
            <dt className="text-ink-500">Flags loading</dt>
            <dd>{loading?.isFetching ? 'fetching…' : 'ready'}</dd>
          </div>
        </dl>
      </section>

      <section className="rounded-3xl border border-brand-900/10 bg-white/90 p-6 shadow-soft">
        <h2 className="font-display text-2xl text-ink-900">Live flags</h2>
        <p className="mt-1 text-sm text-ink-700">
          Same flags the product reads. Flip them in the Flagsmith dashboard — this table updates
          after refresh / trait save.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[28rem] text-left text-sm">
            <thead>
              <tr className="border-b border-brand-900/10 text-ink-500">
                <th className="py-2 pr-3 font-medium">Flag</th>
                <th className="py-2 pr-3 font-medium">Enabled</th>
                <th className="py-2 font-medium">Value</th>
              </tr>
            </thead>
            <tbody>
              {WATCHED_FLAGS.map((name) => {
                const flag = flags[name];
                return (
                  <tr key={name} className="border-b border-brand-900/5">
                    <td className="py-2 pr-3 font-mono text-ink-900">{name}</td>
                    <td className="py-2 pr-3">{flag?.enabled ? 'yes' : 'no'}</td>
                    <td className="py-2 font-mono text-ink-800">
                      {flag?.value == null || flag.value === '' ? '—' : String(flag.value)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-3xl border border-teal-700/20 bg-teal-50/50 p-6">
        <h2 className="font-display text-2xl text-ink-900">Remote config · AI persona</h2>
        <p className="mt-2 text-sm text-ink-700">
          Flag <code>{FEATURE_FLAGS.AI_ASSISTANT_PERSONA}</code> is string remote config (
          {Object.values(ASSISTANT_PERSONAS).join(' / ')}). Current:{' '}
          <strong>{persona}</strong>
        </p>
        <div className="mt-4 rounded-2xl border border-brand-900/10 bg-white p-4">
          <p className="font-semibold text-ink-900">{copy.title}</p>
          <p className="mt-1 text-sm text-ink-700">{copy.subtitle}</p>
          <p className="mt-2 text-xs text-brand-800">{copy.toneNote}</p>
        </div>
      </section>

      <section className="rounded-3xl border border-brand-900/10 bg-white/90 p-6 shadow-soft">
        <h2 className="font-display text-2xl text-ink-900">Traits → segments</h2>
        <p className="mt-1 text-sm text-ink-700">
          Write traits to this identity (Flagsmith identity storage). Create a Segment in Flagsmith
          where <code>urgency_level</code> equals <code>high</code>, override{' '}
          <code>{FEATURE_FLAGS.URGENCY_BANNER}</code> on for that segment, then save here.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1 text-sm">
            <span className="font-medium text-ink-800">urgency_level</span>
            <select
              value={urgency}
              onChange={(e) => setUrgency(e.target.value)}
              className="rounded-xl border border-brand-900/15 bg-white px-3 py-2"
            >
              <option value="routine">routine</option>
              <option value="elevated">elevated</option>
              <option value="high">high</option>
            </select>
          </label>
          <label className="grid gap-1 text-sm">
            <span className="font-medium text-ink-800">preferred_language</span>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="rounded-xl border border-brand-900/15 bg-white px-3 py-2"
            >
              <option value="en">en</option>
              <option value="hi">hi</option>
              <option value="te">te</option>
              <option value="ta">ta</option>
            </select>
          </label>
        </div>
        <button
          type="button"
          onClick={() => void saveTraits()}
          className="mt-4 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Save traits to Flagsmith
        </button>
        {note && <p className="mt-3 text-sm text-ink-700">{note}</p>}
      </section>
    </div>
  );
}
