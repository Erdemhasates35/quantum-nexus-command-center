# Live Supabase Control Plane

## Verified deployment target

- Supabase project: `quantum-nexus-mesh-control-plane`
- Project ref: `ocausuhwxvwbwcpbbzds`
- Region: `eu-central-1`
- Database: PostgreSQL 17.12
- Edge Function: `mesh-control-plane`, ACTIVE, version 3
- Vercel project: `quantum-nexus-command-center`
- Production domain: `https://quantum-nexus-command-center.vercel.app`

The Command Center uses the Supabase Edge Function as its source of truth. The UI must not infer that a repository link is a deployed integration or that a declared motor is executing.

## Environment configuration

Vercel project variables are configured for Production, Preview and Development:

- `SUPABASE_URL`: project API URL
- `SUPABASE_PUBLISHABLE_KEY`: publishable API key

The application never receives a service-role key. Authentication tokens are stored in HttpOnly, Secure-in-production, SameSite=Lax cookies.

For a local Termux run, set these values in the local environment or in an ignored `.env.local` file. Do not commit either value to Git.

## Authentication bootstrap

The new project currently has no Auth users and no workspace memberships. The first user created in Supabase Auth is assigned the `owner` role by the database bootstrap trigger; subsequent users are assigned `viewer` by that trigger. Create the intended owner account directly from the Command Center's **İlk hesabı oluştur** control, or through Supabase Dashboard → Authentication → Users. If email confirmation is enabled, confirm the address before signing in.

Dashboard: https://supabase.com/dashboard/project/ocausuhwxvwbwcpbbzds/auth/users

## Agent execution truth

The live Edge Function reports 10 enabled registry entries. Three deterministic core agents are executable without an external model provider:

- `mesh-supervisor`
- `evidence-steward`
- `runtime-operator`

Seven model-backed agents correctly report unavailable until one provider is configured in the Edge Function secrets:

- `OPENAI_API_KEY` and `OPENAI_MODEL`, or
- `OPENROUTER_API_KEY` and `OPENROUTER_MODEL`

Do not mark those seven agents online before a real provider request succeeds. The current health endpoint confirms the database and registry, not external model connectivity.

## Live API contract

- `GET /api/health`: live Edge Function health and agent registry
- `POST /api/auth/signup`: Supabase email/password account creation; first user receives owner membership via the database bootstrap trigger
- `POST /api/auth/login`: Supabase password authentication
- `GET /api/auth/session`: validate or refresh the HttpOnly session
- `POST /api/auth/logout`: revoke and clear the session
- `GET /api/control`: authenticated workspace overview
- `POST /api/control`: authenticated runtime health, evidence audit, mesh supervisor, or sync reconciliation

The sync reconciliation action currently performs a read-only audit of integration status and stored cursors; it does not pull or push third-party data. The control API rejects unsupported actions. It does not claim that exchange orders were sent. Trading execution remains outside this control plane.

## Current data baseline

Live SQL inspection returned:

- Workspaces: 1
- Agent registry: 10
- Auth users: 0
- Workspace members: 0
- Agent runs: 0
- Telemetry events: 0
- Workflow jobs: 0
- Integration status rows: 0
- Sync cursors: 0
- System health rows: 0
- Audit events: 0

Therefore sync reconciliation currently has no connected integrations or cursors to reconcile. Empty results are reported as empty, not fabricated as successful sync activity.

## Validation

The pull request must pass the repository CI workflow: locked dependency install, high-severity npm audit, ESLint, TypeScript and Next.js production build. After deployment, verify the public health endpoint and sign in with the owner account before exercising authenticated operations.
