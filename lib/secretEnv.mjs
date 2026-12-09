// THE KEYS LIVE OUTSIDE THE PROJECT (the user, 2026-12-08: "move .env file to a different folder where nobody can access it and secure it").
// They are in ~/.secrets/taskmaverick.env (C:\Users\<you>\.secrets\taskmaverick.env), in a hidden folder only your Windows account can open; TM_SECRETS_FILE names another
// file. Importing this module puts the file's KEY=value lines in process.env (a variable that is already set wins): next.config.mjs imports it for the dev server, and so
// does every script that calls ElevenLabs or Gemini (scripts/generate-voice.mjs ...). Nothing is printed. On Vercel the file is not there and nothing happens: the live
// site's keys are the project's Environment Variables. Never import this from a client component.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export const SECRETS_FILE = process.env.TM_SECRETS_FILE || path.join(os.homedir(), '.secrets', 'taskmaverick.env');

export function loadSecretEnv(file = SECRETS_FILE) {
  let text;
  try {
    text = fs.readFileSync(file, 'utf8');
  } catch {
    return false;
  }
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const m = line.match(/^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (!m) continue;
    let value = m[2].trim();
    if (value.length > 1 && (value[0] === '"' || value[0] === "'") && value[value.length - 1] === value[0]) value = value.slice(1, -1);
    if (!process.env[m[1]]) process.env[m[1]] = value;
  }
  return true;
}

loadSecretEnv();
