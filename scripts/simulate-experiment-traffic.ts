/**
 * Simulated visitors for Toggle Wars Track 01.
 *
 * Usage:
 *   FLAGSMITH_ENVIRONMENT_KEY=... pnpm simulate:traffic -- --users 400
 *
 * Behaviour model (intentionally biased so the treatment can win with enough traffic):
 * - direct_chat converts ~28% of the time
 * - guided_triage converts ~42% of the time
 * - emergency guardrail stays ~2% on both sides
 *
 * Uses a stable identity per simulated visitor (never a fresh UUID per request).
 */

import { Flagsmith } from '@flagsmith/nodejs';

const FLAG = 'intake_flow';
const METRIC = 'consultation_engaged';
const GUARDRAIL = 'emergency_escalation';

type Args = { users: number; delayMs: number };

function parseArgs(argv: string[]): Args {
  let users = 300;
  let delayMs = 15;
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--users' && argv[i + 1]) users = Number(argv[i + 1]);
    if (argv[i] === '--delay' && argv[i + 1]) delayMs = Number(argv[i + 1]);
  }
  return { users, delayMs };
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function convertProbability(variant: string): number {
  if (variant === 'guided_triage') return 0.42;
  return 0.28;
}

async function main() {
  const key = process.env.FLAGSMITH_ENVIRONMENT_KEY || process.env.NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_KEY;
  if (!key) {
    console.error('Set FLAGSMITH_ENVIRONMENT_KEY (client-side or server-side env key).');
    process.exit(1);
  }

  const { users, delayMs } = parseArgs(process.argv.slice(2));
  const flagsmith = new Flagsmith({
    environmentKey: key,
    enableEvents: true,
    // Flush often so short scripts do not drop the buffer on exit.
    eventProcessorConfig: { maxBuffer: 1 },
  });

  const counts = {
    direct_chat: { exposures: 0, conversions: 0, emergencies: 0 },
    guided_triage: { exposures: 0, conversions: 0, emergencies: 0 },
    other: { exposures: 0, conversions: 0, emergencies: 0 },
  };

  console.log(`Simulating ${users} visitors against flag "${FLAG}"…`);

  for (let i = 0; i < users; i += 1) {
    const identity = `sim_visitor_${i}_${Date.now().toString(36)}`;

    // Record exposure via experiment flag API.
    const flag = await flagsmith.getExperimentFlag(FLAG, identity);
    const variant = String(
      ('variant' in flag && flag.variant) || flag.value || 'direct_chat',
    );
    const bucket =
      variant === 'guided_triage'
        ? counts.guided_triage
        : variant === 'direct_chat'
          ? counts.direct_chat
          : counts.other;
    bucket.exposures += 1;

    if (Math.random() < convertProbability(variant)) {
      flagsmith.trackEvent(METRIC, { identifier: identity });
      bucket.conversions += 1;
    }

    if (Math.random() < 0.02) {
      flagsmith.trackEvent(GUARDRAIL, { identifier: identity });
      bucket.emergencies += 1;
    }

    if ((i + 1) % 50 === 0) {
      console.log(`  …${i + 1}/${users}`);
    }

    if (delayMs > 0) await sleep(delayMs);
  }

  await flagsmith.close();

  console.log('\nLocal simulation summary (app-side model):');
  for (const [name, row] of Object.entries(counts)) {
    if (row.exposures === 0) continue;
    const rate = ((row.conversions / row.exposures) * 100).toFixed(1);
    console.log(
      `  ${name}: exposures=${row.exposures} conversions=${row.conversions} (${rate}%) emergencies=${row.emergencies}`,
    );
  }
  console.log(
    '\nOpen Flagsmith → Experimentation → Exposures & results. Wait a minute for the warehouse to catch up.',
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
