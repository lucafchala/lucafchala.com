# TODO — ecosystem follow-ups

_Last updated: 2026-12-21. Each open item is a GitHub issue; this file is the index._

## Open

Everything open needs the owner: a secret, the private key, a decision, or a dashboard check. Each issue has the exact steps and how to verify them.

- [ ] **Click counts:** they work (the dash secrets are set). Left: roll the `dash cliques` token and check the numbers after logging in → lucafchala/dash.lucafchala.com#28
- [ ] **status:** `STATUS_ADMIN_TOKEN` (optional; Turnstile would need a CSP change first) → lucafchala/status.lucafchala.com#50
- [ ] **PGP:** add an @lucafchala.com UID, revoke the tucas.me UIDs, publish WKD → lucafchala/lucafchala.com#19; re-sign the proof statement → lucafchala/proof.lucafchala.com#6
- [ ] **Old branches:** delete the merged ones → #35
- [ ] **Ideas not built:** hreflang, homepage staleness check → #38
- [ ] **fotos** and **t-embed-cc1101-suite** keep their own issue lists.

## Done ✅
- 2026-12-21: **year-end cleanup** — CI on `actions/checkout@v7` everywhere; `copies.yml` compares the files shared between repos every month (#38, idea 2); homelab watchdog confirmed live on status (status#64). Docs of every repo checked against the code: the design system in the README described the look the sibling sites left in October, and the ecosystem map lacked five deployed projects.
- 2026-09-27: **ecosystem pass merged** — 9 PRs, one per repo (review guide and production checks: #36). Highlights: fotos stored XSS via event title + IPv6 rate limits per /64 (fotos#191); status latency panel broken since #51, subscribe abuse, watchdog and duplicate-alert fixes (status#54); dash post-login open redirect, save/sync race (dash#34); notice pages off Google Fonts, stale status dots hidden, sturdier smoke-test (#34); landmarks in url/paste/keys/proof/pays.
- 2026-09-25 (afternoon):
  - **Web Analytics:** site token in, lucafchala.com#29 merged; the beacon is on the homepage only (#18 closed);
  - **status-agendador:** preview builds off in the panel (status#52);
  - **JavaScript Detections:** left on by the owner's decision (recorded in #18);
  - **"Galerias recentes" updates itself** from fotos' new `/api/recentes` (fotos#190, lucafchala.com#32);
  - **fotos deploy check** passed on the #190 merge: the rollback target was the previous tagged version (fotos#189 closed);
- 2026-09-25:
  - **homepage status dots work:** they read status's new `/api/resumo` (~1 KB, CORS-open, D1 read only). `/api/painel` had no CORS (status#52, status#53, lucafchala.com#27);
  - **data:** `ibiúna_2025` → fotos gallery and `/review` removed (dash#26, dash#30); `e-mail-me` has a single address (paste#10);
  - **click-count code** in the dash (dash#32; needs the secrets above).
- 2026-09-24 (panel, by the owner + Cowork): status D1 + scheduler + SSL scope (status#49), `DASH_KV`, zone settings, fotos deploy command, 122 merged branches deleted.
- 2026-09-24 (code issues):
  - weekly PURL destination check (dash#29, opens/closes "Links quebrados");
  - video-project pastes became generated `type: "links"` pages (paste#11);
  - pays encrypted backup + price history (pays#3);
  - smoke test that runs, live status dots, `security.txt` renewal check (lucafchala.com#25, proof#7).
- 2026-09-24:
  - homepage live status dots, active once status has D1 (#21);
  - `security.txt` renewed to 2027-09-01, with a monthly CI check (#20);
  - `smoke-test.yml` now runs on push/daily (#24).
- 2026-09-24: all eight PRs of the pass merged in order and verified in production (lucafchala/lucafchala.com#17): 39/39 route checks, 13/13 services up on status, plus the top-bar overflow at 390 px (lucafchala/lucafchala.com#22).
- status phase 2 (lucafchala/status.lucafchala.com#51): reliable alerts, double opt-in, PT/EN, shared prefs, 404 probes, self-check marker restored.
- 2026-09 ecosystem pass:
  - self-hosted fonts everywhere (they were CSP-blocked by Cloudflare Fonts rewrites);
  - no `'unsafe-inline'` scripts anywhere;
  - shared theme/lang cookies;
  - dash hardened (proxy traversal, open redirect, SW poisoned cache, conflict-safe saves) with validation, 302 links, QR codes and import/export;
  - url list baked into HTML (`/fern` restored);
  - paste `/pgp` complete again;
  - keys with raw `pgp.asc`/`ssh.pub`;
  - proof shows real addresses and is verified by CI;
  - subs rebuilt (XSS, valid `.ics`, editing, calendar);
  - homepage split into HTML/CSS/JS;
  - READMEs and CLAUDE.md everywhere.
- Event PURLs → fotos galleries: piauifut2024, piauifut2025, piauifest2025, mostra2025, isa_16anos, paraty, natal-2024, viagem-familia_2024, ecp_carros, ecp_125_anos. Also `/pgp` → keys, `/portfolio` → fotos, and the `/teste` and `/schor` placeholders removed.
- The shared 404 no longer uses inline `onclick=` handlers or needs CSP hashes (external `404.js`).
- 2026-09 homepage redesign: sections, command palette, a11y contrast.
- keys/proof content and DNS; `/pgp` paste with the real key; now/weblog discontinued; favicon redrawn; READMEs across all repos.
