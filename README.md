# Wellbeing Check

Anonymous, mobile-first, rule-based wellbeing PWA for a public launch in Kenya. It is not an LLM product and is not a therapist or diagnostic service.

## Repository

- `apps/web`: Next.js App Router frontend, PWA, screening, chat, voice enhancement and admin UI.
- `packages/engine`: pure TypeScript engine; no UI or network calls.
- `supabase/migrations`: schema, RLS, rules, screening questions and starter content.
- `supabase/functions`: optional analytics and privileged admin-content endpoints.
- `docs`: legal and privacy drafts for review.

## Local setup

1. Install Node.js 20+ and npm 10+.
2. Copy `.env.example` to `apps/web/.env.local` (or root `.env.local`) and fill Supabase URL and anon key.
3. Run `npm install` from the repository root.
4. Run `npm test` to execute engine tests and `npm run test:crisis` for the 200-case crisis test suite.
5. Run `npm run dev` and open `http://localhost:3000`.

The app can run without Supabase configuration for local UI and local engine functionality. Anonymous authentication is attempted only when Supabase variables exist. Enable anonymous sign-in in Supabase Auth settings; disable email/password collection for this application.

## Supabase setup

1. Create a Supabase project in a region geographically close to Kenya. Confirm data-residency and cross-border-transfer implications with counsel; region selection alone does not establish legal compliance.
2. Apply migrations in order: `202612030001_initial.sql`, `202612030002_seed.sql`, `202612030003_questions_advice.sql`.
3. Enable anonymous sign-in in Authentication settings. Disable public email/password sign-up if not needed.
4. Create an authorised reviewer/admin identity and insert its UUID into `public.user_roles` using the SQL editor as project owner:

   ```sql
   insert into public.user_roles(user_id, role) values ('AUTH_USER_UUID', 'admin');
   ```

5. Set server-side secrets for Edge Functions: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`. Never expose the service-role key to the browser.
6. Deploy `analytics` and `admin-content` only if those endpoints are used. Add platform-level rate limiting/WAF rules. The sample analytics function should be fronted by an edge rate limiter before public launch.
7. Verify RLS with anon and authenticated non-admin accounts. Test admin role assignment and content versioning.

## Deployment

### Vercel
1. Import the repository into Vercel; set the Root Directory to `apps/web` only if your deployment pipeline installs workspace dependencies from the monorepo root. Prefer configuring the project root as repository root and build command `npm run build -w apps/web`.
2. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_APP_URL`. Never set service-role keys as `NEXT_PUBLIC_*`.
3. Deploy. Confirm `/manifest.webmanifest`, `/sw.js`, installability, HTTPS, offline shell and browser console.

### Cloudflare Pages
Use the Next.js Cloudflare adapter/OpenNext deployment flow compatible with the chosen Next.js version. Configure the monorepo root, Node compatibility, build command and environment variables as above. Test service-worker and edge runtime behaviour after deployment.

## Safety and clinical governance

- Crisis response is a deterministic first-stage check before all other message processing.
- Starter crisis patterns and all starter advice are marked `needs_review`; they are not clinically approved.
- The crisis detector includes a conservative built-in multilingual starter layer. It is not a validated suicide-risk instrument. A counsellor must review and expand phrase/regex patterns, including code-mixed language and negation cases.
- Do not launch until crisis recall, false positives, crisis escalation wording, and referral contacts have been independently validated in English, Kiswahili and Sheng by qualified reviewers and community testers.
- Screening is based on the supplied scoring specification; it is not a diagnosis. The questionnaire content and use of PHQ-4/AUDIT-C-style labels require clinical and licensing review.
- Verify 999/112, Kenya Red Cross 1199, Befrienders Kenya +254 722 178 177, NACADA 1192 and local campus counselling details immediately before launch. They are stored as `needs_verification`.

## Quality gates

- `npm test`: scoring thresholds, rule chaining, dialogue transitions and response generator tests.
- `npm run test:crisis`: 200 labelled synthetic cases; prints recall and false-positive rate; fails below 99% critical recall or total positive recall.
- Crisis preemption test ensures a crisis result returns no advice or fired expert rules.
- Add CI checks for `npm run build`, axe accessibility scans and Lighthouse PWA score. Manual assistive-technology testing is still required.
- The sample analytics Edge Function validates payloads but needs a production-grade rate limiter (for example Cloudflare/WAF/API gateway) before public exposure.

## Pre-launch checklist

- [ ] Clinical review of all advice, response variants, questionnaire wording and scoring.
- [ ] Counsellor review of all crisis patterns and 200+ representative local messages; expand dataset with consented, de-identified expert-labelled examples.
- [ ] Independently validate critical recall >=99%, false-positive rate, escalation behaviour and multilingual code-mixing.
- [ ] Verify every crisis/referral contact and configure campus counselling contact.
- [ ] Kenyan legal review of privacy policy, terms, consent and DPIA.
- [ ] Assess ODPC registration, sensitive-data lawful basis, children safeguards and cross-border transfers.
- [ ] Verify RLS, anonymous auth, admin authorization, backups, content rollback and rate limiting.
- [ ] Run axe, Lighthouse PWA, keyboard, screen-reader, reduced-motion and low-bandwidth/offline tests.
- [ ] Pilot with local users and a documented clinical escalation protocol; approve go/no-go.

## Assumptions and known limitations

1. Starter crisis phrases are deliberately limited and flagged for counsellor review; they are not a validated safety classifier.
2. The screening instrument and thresholds follow the supplied brief exactly and do not diagnose.
3. Referral contacts are stored as data but are unverified pending launch checks.
4. The engine runs in-browser by default; a future Edge Function can import the same package if required.
5. Supabase anonymous auth is enabled by the project operator; no personal profile fields are collected.
6. Analytics is opt-in and excludes transcript text; production rate limiting must be configured at the edge.
7. The admin page assumes reviewers are provisioned out-of-band in `user_roles`; public self-registration does not grant privileges.
8. Offline support caches the app shell; knowledge-base freshness and fully offline updates require a content-sync strategy.
9. Browser speech recognition/synthesis varies by browser and language; typing remains the reliable baseline.
10. Legal documents are drafts only and require review by Kenyan counsel and the responsible data protection officer.
