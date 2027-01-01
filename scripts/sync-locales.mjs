import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const args = process.argv.slice(2);
const check = args[0] === '--check';
const [checkout, ref = 'origin/main'] = check ? args.slice(1) : args;
if (!checkout)
  throw new Error('Usage: node scripts/sync-locales.mjs [--check] <app-checkout> [ref]');

const git = (...parameters) =>
  execFileSync('git', ['-C', checkout, ...parameters], { encoding: 'utf8' }).trim();
const revision = git('rev-parse', '--verify', `${ref}^{commit}`);
const preferences = git('show', `${revision}:packages/localization/src/preferences.ts`);
const codesSource = preferences.match(
  /export const supportedLocales = (\[[^\]]+\]) as const;/,
)?.[1];
const namesSource = preferences.match(/export const localeNames:[^=]+?=\s*\{([^}]+)\}/)?.[1];
if (!codesSource || !namesSource) throw new Error('Could not read the app locale definitions');

const codes = JSON.parse(codesSource);
const names = Object.fromEntries(
  Array.from(namesSource.matchAll(/([a-z]+):\s*("(?:[^"\\]|\\.)+")/g), ([, code, name]) => [
    code,
    JSON.parse(name),
  ]),
);
if (
  !Array.isArray(codes) ||
  codes.length === 0 ||
  new Set(codes).size !== codes.length ||
  Object.keys(names).length !== codes.length ||
  !codes.every((code) => /^[a-z]{2}$/.test(code) && names[code]?.trim())
) {
  throw new Error('The app locale codes and names must match');
}

const url = new URL('../src/i18n/app-locales.json', import.meta.url);
if (check) {
  const { codes: previousCodes, names: previousNames } = JSON.parse(readFileSync(url, 'utf8'));
  if (JSON.stringify([codes, names]) !== JSON.stringify([previousCodes, previousNames])) {
    throw new Error('The website locale snapshot differs from the app');
  }
  console.log(`Website locales match app revision ${revision}`);
} else {
  writeFileSync(url, `${JSON.stringify({ revision, codes, names }, null, 2)}\n`);
  console.log(`Updated website locales from app revision ${revision}`);
}
