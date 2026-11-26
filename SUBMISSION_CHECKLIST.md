# Submit before 8:00 PM IST · Sunday 29 Nov 2026

## You still need to do (cannot be automated here)

1. **Register** at https://www.wemakedevs.org/hackathons/flagsmith (every teammate)
2. **Create Flagsmith project** and follow [FLAGSMITH_SETUP.md](./FLAGSMITH_SETUP.md)
3. Put `NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_KEY` in `apps/web/.env.local` (never commit it)
4. Run the app + `pnpm simulate:traffic -- --users 400`
5. **Record the demo video** using [DEMO.md](./DEMO.md)
6. Make the **GitHub repo public**
7. Submit at https://www.wemakedevs.org/hackathons/flagsmith/submit  
   - Track: **Test Something Real**  
   - Repo URL + README + demo video link
8. Optional: star Flagsmith on GitHub for the AirPods draw

## Already done in this repo

- [x] Track 01 multivariate experiment (`intake_flow`)
- [x] Exposure via `useExperiment`
- [x] Conversion event `consultation_engaged`
- [x] Guardrail `emergency_escalation`
- [x] Stable visitor identity
- [x] Guided triage vs direct chat UI
- [x] Traffic simulator
- [x] Experiment lab page `/experiment`
- [x] README + setup + demo script
- [x] Web build passes
