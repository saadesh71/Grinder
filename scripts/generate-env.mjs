/**
 * Writes src/environments/environment.generated.ts from the environment.
 *
 * Values come from a local .env during development and from Vercel's
 * environment variables in CI. The file is gitignored, so project-specific
 * values never land in the repo — the Supabase anon key is public by design,
 * but a public repo is still a poor place to advertise a project URL.
 *
 * With no values set, the app falls back to the localStorage adapter and runs
 * without auth, which is what a fresh clone should do.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const target = resolve(root, 'src/environments/environment.generated.ts');

/** Minimal .env reader — avoids a dependency for six lines of parsing. */
function readDotEnv(file) {
  if (!existsSync(file)) return {};
  const out = {};
  for (const rawLine of readFileSync(file, 'utf8').split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    out[key] = value;
  }
  return out;
}

const dotEnv = readDotEnv(resolve(root, '.env'));
const pick = (key) => process.env[key] ?? dotEnv[key] ?? '';

const supabaseUrl = pick('SUPABASE_URL');
const supabaseAnonKey = pick('SUPABASE_ANON_KEY');
const configured = Boolean(supabaseUrl && supabaseAnonKey);

const contents = `// GENERATED FILE — do not edit, do not commit.
// Written by scripts/generate-env.mjs on every build, serve, and test run.
import type { Environment } from './environment';

export const generatedEnvironment: Environment = {
  supabaseUrl: ${JSON.stringify(supabaseUrl)},
  supabaseAnonKey: ${JSON.stringify(supabaseAnonKey)},
  useSupabase: ${configured},
};
`;

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, contents, 'utf8');

console.log(
  configured
    ? `[env] Supabase configured (${supabaseUrl.replace(/^https?:\/\//, '')})`
    : '[env] No Supabase credentials found — using local storage, auth disabled.',
);
