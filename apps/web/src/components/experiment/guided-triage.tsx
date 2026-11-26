'use client';

import { useState } from 'react';

export type TriageAnswers = {
  mainSymptom: string;
  duration: string;
  severity: string;
};

const STEPS: Array<{
  key: keyof TriageAnswers;
  title: string;
  hint: string;
  options: string[];
}> = [
  {
    key: 'mainSymptom',
    title: 'What is bothering you most today?',
    hint: 'Pick the closest match — you can add detail in chat next.',
    options: [
      'Fever or chills',
      'Cough or sore throat',
      'Headache',
      'Stomach pain or nausea',
      'Skin rash or itch',
      'Something else',
    ],
  },
  {
    key: 'duration',
    title: 'How long has this been going on?',
    hint: 'Rough timing helps the AI ask better follow-ups.',
    options: ['Less than 24 hours', '1–3 days', '4–7 days', 'More than a week'],
  },
  {
    key: 'severity',
    title: 'How severe does it feel right now?',
    hint: 'If this is an emergency, call 112 / 108 instead.',
    options: ['Mild', 'Moderate', 'Severe but not emergency', 'I am unsure'],
  },
];

type Props = {
  onComplete: (answers: TriageAnswers) => void;
  busy?: boolean;
};

export function GuidedTriage({ onComplete, busy }: Props) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<TriageAnswers>>({});

  const current = STEPS[step];
  const progress = ((step + 1) / STEPS.length) * 100;

  function choose(value: string) {
    const next = { ...answers, [current.key]: value };
    setAnswers(next);
    if (step < STEPS.length - 1) {
      setStep(step + 1);
      return;
    }
    onComplete(next as TriageAnswers);
  }

  return (
    <div className="rounded-3xl border border-brand-900/10 bg-white/90 p-8 shadow-soft">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
          Guided triage · step {step + 1} of {STEPS.length}
        </p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-brand-100">
          <div
            className="h-full rounded-full bg-brand-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <h2 className="font-display text-2xl text-ink-900">{current.title}</h2>
      <p className="mt-2 text-sm text-ink-700">{current.hint}</p>

      <div className="mt-6 grid gap-2">
        {current.options.map((option) => (
          <button
            key={option}
            type="button"
            disabled={busy}
            onClick={() => choose(option)}
            className="rounded-2xl border border-brand-900/10 bg-white px-4 py-3 text-left text-sm font-medium text-ink-900 transition hover:border-brand-500 hover:bg-brand-50 disabled:opacity-60"
          >
            {option}
          </button>
        ))}
      </div>

      {step > 0 && (
        <button
          type="button"
          disabled={busy}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className="mt-4 text-sm font-semibold text-brand-800 underline"
        >
          Back
        </button>
      )}
    </div>
  );
}

export function formatTriageMessage(answers: TriageAnswers): string {
  return [
    'I completed the guided triage.',
    `Main concern: ${answers.mainSymptom}.`,
    `Duration: ${answers.duration}.`,
    `Severity: ${answers.severity}.`,
    'Please ask any follow-up questions you need.',
  ].join(' ');
}
