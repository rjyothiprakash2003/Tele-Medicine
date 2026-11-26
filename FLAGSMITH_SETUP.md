# Flagsmith setup (Toggle Wars · Track 01)

Follow this once before demo day. Keys never belong in git.

## 1. Create the project

1. Sign up at [Flagsmith](https://app.flagsmith.com/) (Cloud is fine for the hackathon).
2. Create a project, e.g. `telemedicine-ai`.
3. Open **Development** (or create a dedicated `Hackathon` environment).
4. Enable the **managed Flagsmith warehouse** for Experimentation (Environment settings).

## 2. Create the multivariate flag

Create feature flag:

| Field | Value |
|-------|-------|
| Name | `intake_flow` |
| Type | Multivariate |
| Variation A label | `direct_chat` |
| Variation B label | `guided_triage` |
| Weights | 50% / 50% |

Variation labels must match exactly — exposures are attributed by label.

## 3. Create metrics

| Metric name | Event name | Role |
|-------------|------------|------|
| Consultation engaged | `consultation_engaged` | Primary |
| Emergency escalation | `emergency_escalation` | Guardrail |

Event names are case-sensitive.

## 4. Create the experiment

1. Experimentation → **Create experiment**
2. Flag: `intake_flow`
3. Traffic: 100% of visitors into the experiment, 50/50 split
4. Primary metric: Consultation engaged
5. Optionally add the guardrail metric
6. Start the experiment

## 5. Optional feature flags

| Flag | Type | Default | Purpose |
|------|------|---------|---------|
| `ai_video_enabled` | Boolean | On | Kill-switch for AI video |
| `show_experiment_badge` | Boolean | On | Shows variant chip in the UI |

## 6. Wire the app

Copy your **client-side environment key** into `apps/web/.env.local`:

```bash
NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_KEY=your_client_side_key
NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
```

For the traffic simulator (root `.env` or shell):

```bash
export FLAGSMITH_ENVIRONMENT_KEY=your_client_side_or_server_key
pnpm simulate:traffic -- --users 400
```

## 7. Four wiring checks (do these Friday)

From [How to Win Toggle Wars](https://www.wemakedevs.org/blogs/how-to-win-toggle-wars):

1. **Stable identity** — visitor id is stored in `localStorage` (`tmai_visitor_id`). Simulator uses `sim_visitor_*` once per visitor.
2. **Exposures on both sides** — open `/consult/chat` in two private windows (or clear localStorage) and confirm both variations appear in Exposures.
3. **Conversions fire** — send a first message; `consultation_engaged` must rise.
4. **Started multivariate** — do not convert a boolean flag later; this project starts multivariate.

## 8. Reading results honestly

Flagsmith shows Bayesian win probability. Also read the **credible interval** on the difference. If it still spans zero, say the data is consistent with either variation winning and describe what more traffic would take. Do not ship on the first green number.
