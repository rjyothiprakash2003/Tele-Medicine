# Demo video script (2–3 minutes)

Record this before Sunday. Judges weight the demo at 25% of the scorecard.

## Shot list

### 0:00–0:20 · Problem

> “AI health apps drop people into a blank chat. Many bounce before they describe a symptom. We asked: does a 30-second guided triage raise first-message engagement?”

Show the hypothesis on `/experiment`.

### 0:20–1:20 · Product working

1. Open `/consult/chat` — point at the Flagsmith badge (`intake_flow = …`).
2. If `direct_chat`: show blank start → Begin → type a first message.
3. Clear `localStorage` / use a private window until you get `guided_triage`.
4. Complete the three triage steps → chat opens with seeded context.
5. Mention the guardrail: emergency escalations are tracked separately.

### 1:20–2:10 · Flagsmith side

1. Dashboard: multivariate flag `intake_flow`.
2. Experiment page: traffic split, primary metric `consultation_engaged`.
3. Exposures panel: both variations accumulating.
4. Results: lift, win probability, **credible interval**.
5. Say aloud whether the interval still spans zero.

### 2:10–2:40 · Simulator + ship path

1. Terminal: `pnpm simulate:traffic -- --users 200` (optional clip).
2. “When the winner is clear, we roll it out with the same flag — no redeploy of the experiment mechanism.”

### 2:40–3:00 · Close

> “Track 01: one hypothesis, versions behind a flag, a metric from real events, and results we can explain.”

## Tips

- Use a loud, clear mic; crop to the browser + Flagsmith tabs.
- Do not promise clinical outcomes — this is an intake UX experiment on an AI information product.
- Keep secrets off screen (blur environment keys).
