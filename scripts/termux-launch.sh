#!/data/data/com.termux/files/usr/bin/bash
set -Eeuo pipefail

REPO_URL="https://github.com/Erdemhasates35/quantum-nexus-command-center.git"
APP_DIR="$HOME/quantum-nexus-command-center"
APP_BRANCH="${QN_BRANCH:-feature/live-supabase-mesh-control-plane-2026-12-12}"

fail() {
  printf 'ERROR: %s\n' "$1" >&2
  exit 1
}

printf '%s\n' "Quantum Nexus Command Center — Termux launcher"
printf 'Architecture: %s\n' "$(uname -m)"

command -v git >/dev/null 2>&1 || fail "Git is missing. Install without root: pkg install -y git"
command -v node >/dev/null 2>&1 || fail "Node.js is missing. Install without root: pkg install -y nodejs-lts"
command -v npm >/dev/null 2>&1 || fail "npm is missing. Reinstall the Termux nodejs-lts package."

if [ ! -e "$APP_DIR" ]; then
  git clone --branch "$APP_BRANCH" --single-branch "$REPO_URL" "$APP_DIR" ||
    fail "Clone failed. Existing files were not changed."
else
  [ -d "$APP_DIR/.git" ] || fail "$APP_DIR exists but is not a Git repository; refusing to overwrite it."
  CURRENT_REMOTE="$(git -C "$APP_DIR" remote get-url origin 2>/dev/null || true)"
  [ "$CURRENT_REMOTE" = "$REPO_URL" ] || fail "Existing repository remote does not match the expected origin; refusing to change it."

  CURRENT_BRANCH="$(git -C "$APP_DIR" branch --show-current)"
  if [ "$CURRENT_BRANCH" = "$APP_BRANCH" ] && [ -z "$(git -C "$APP_DIR" status --porcelain)" ]; then
    git -C "$APP_DIR" fetch origin "$APP_BRANCH"
    git -C "$APP_DIR" pull --ff-only origin "$APP_BRANCH"
  else
    printf 'Preserving existing checkout: branch=%s; working tree changes are not overwritten.\n' "$CURRENT_BRANCH"
    fail "Existing checkout is on another branch or has local changes. No pull, install, or start was performed."
  fi
fi

[ -f "$APP_DIR/package.json" ] || fail "package.json is missing; no install was attempted."
[ -f "$APP_DIR/package-lock.json" ] || fail "package-lock.json is missing; refusing a non-reproducible install."

if [ ! -d "$APP_DIR/node_modules" ]; then
  (cd "$APP_DIR" && npm ci --no-audit --no-fund)
else
  printf '%s\n' "node_modules already exists; left untouched. Run npm install manually only if dependency refresh is required."
fi

printf '\n%s\n' "Application directory: $APP_DIR"
printf '%s\n' "Local URL: http://127.0.0.1:3000"
printf '%s\n' "Required local environment variables:"
printf '%s\n' "  SUPABASE_URL=https://ocausuhwxvwbwcpbbzds.supabase.co"
printf '%s\n' "  SUPABASE_PUBLISHABLE_KEY=<Supabase publishable key>"
printf '%s\n' "Set them in your shell or an ignored .env.local file. Never commit .env.local."
if [ -z "${SUPABASE_URL:-}" ] && { [ ! -f "$APP_DIR/.env.local" ] || ! grep -q '^SUPABASE_URL=' "$APP_DIR/.env.local"; }; then
  fail "SUPABASE_URL is missing from the shell and .env.local."
fi
if [ -z "${SUPABASE_PUBLISHABLE_KEY:-}" ] && { [ ! -f "$APP_DIR/.env.local" ] || ! grep -q '^SUPABASE_PUBLISHABLE_KEY=' "$APP_DIR/.env.local"; }; then
  fail "SUPABASE_PUBLISHABLE_KEY is missing from the shell and .env.local."
fi
printf '\n%s\n' "Starting Next.js in the foreground. Press Ctrl+C to stop."
cd "$APP_DIR"
exec npm run dev -- --hostname 127.0.0.1
