# CI Validation Contract

The feature branch is validated on Node.js 22 with a committed npm lockfile.

Required gates, in order:

1. `npm ci --no-audit --no-fund` — deterministic installation from the committed lockfile.
2. `npm audit --audit-level=moderate` — fail on moderate, high or critical dependency advisories.
3. `npm run lint` — ESLint using the repository's legacy Next.js configuration.
4. `npm run typecheck` — strict TypeScript validation.
5. `npm run build` — Next.js production build.

The lockfile refresh workflow only updates `package-lock.json` after `npm install --package-lock-only` and a clean `npm ci` succeed. It never changes application source files.

A successful preview build does not equal a production release. The production domain is updated only after the PR chain is merged into `main` and Vercel reports a READY production deployment for the merged commit.
