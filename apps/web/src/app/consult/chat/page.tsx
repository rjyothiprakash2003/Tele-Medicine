import { IntakeExperiment } from '@/components/experiment/intake-experiment';
import { HYPOTHESIS } from '@/lib/experiment';

export default function ChatPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="font-display text-4xl text-ink-900">AI health chat</h1>
      <p className="mt-2 text-ink-700">
        Streamlined consultation with safety checks, token numbers, and optional prior prescription
        uploads. No login required.
      </p>
      <p className="mt-3 rounded-2xl border border-teal-700/15 bg-teal-50/50 px-4 py-3 text-sm text-teal-950">
        <span className="font-semibold">Experiment hypothesis: </span>
        {HYPOTHESIS}
      </p>
      <div className="mt-8">
        <IntakeExperiment mode="CHAT" />
      </div>
    </div>
  );
}
