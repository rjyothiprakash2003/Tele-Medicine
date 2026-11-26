# Toggle Wars submission — Track 01: Test Something Real

**Hackathon:** [Toggle Wars: The Flagsmith Experimentation Hackathon](https://www.wemakedevs.org/hackathons/flagsmith)  
**Dates:** 26–29 Nov 2026 · Submit by **8:00 PM IST on 29 Nov**  
**Track:** 01 — Test Something Real ($2,000)

## One-sentence pitch

We A/B test AI consultation intake with Flagsmith Experimentation: blank chat vs guided triage, measured by first-message engagement.

## Hypothesis

Visitors who complete a short guided symptom triage before chat are more likely to send a first consultation message than visitors dropped into a blank chat.

## Why Flagsmith is core

Delete Flagsmith and the experiment disappears: variation assignment, exposure recording, conversion events, and the path to ship the winner all run through Flagsmith. The telemedicine UI is the vehicle; the experiment is the submission.

| Piece | Implementation |
|-------|----------------|
| Multivariate flag | `intake_flow` → `direct_chat` \| `guided_triage` |
| Exposure | `useExperiment('intake_flow')` on intake render |
| Primary metric | `consultation_engaged` on first user message |
| Guardrail | `emergency_escalation` |
| Extra flags | `ai_video_enabled`, `show_experiment_badge` |
| Simulated traffic | `pnpm simulate:traffic` |

## Rules compliance checklist

- [x] Flagsmith is a core part of the project (Rule 05)
- [x] Single track: Track 01
- [x] Public GitHub repo (make sure the remote is public before submit)
- [x] README with setup + how Flagsmith is used
- [ ] Demo video recorded ([DEMO.md](./DEMO.md))
- [ ] Registered on WeMakeDevs + every teammate registered
- [x] No secrets committed (client key only via env)
- [x] AI tools allowed — you must be able to explain the experiment wiring

## Submission package

1. Public GitHub repository URL
2. README (this project README + [FLAGSMITH_SETUP.md](./FLAGSMITH_SETUP.md))
3. Short demo video (2–3 min) — upload link as required by the submit form
4. Enter track: **Test Something Real**

Submit at: https://www.wemakedevs.org/hackathons/flagsmith/submit

## Local quick start

```bash
# 1. Install
pnpm install

# 2. Infra
docker compose up -d
cp .env.example apps/api/.env
# edit apps/api/.env if needed

# 3. Database
pnpm db:generate && pnpm db:migrate && pnpm db:seed

# 4. Flagsmith key
cp .env.example apps/web/.env.local
# set NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_KEY (see FLAGSMITH_SETUP.md)

# 5. Run
pnpm dev
# web http://localhost:3000  ·  api http://localhost:4000

# 6. Simulate traffic (after experiment is live in Flagsmith)
export FLAGSMITH_ENVIRONMENT_KEY=...
pnpm simulate:traffic -- --users 400
```

## Honest results language (use in the video)

> “Win probability is Bayesian belief, not a significance verdict. Our credible interval [does / does not] still span zero. Guided triage shows X% lift with Y% win probability; we would need roughly Z more exposures to tighten the interval before shipping.”

## Out of scope / safety

- Not a licensed clinician product; AI content is educational.
- No real PHI required for the experiment — simulated visitors are enough.
- Emergency guidance remains available in both variations.
