import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const basePath = resolve(root, "src", "lib", "maintainxepert", "i18n");
const localeCodes = ["te", "hi", "ta", "kn", "ml"];

function readStringProperties(source, start, end) {
  const body = source.slice(source.indexOf(start) + start.length, source.indexOf(end, source.indexOf(start)));
  const properties = new Map();
  const propertyPattern = /("(?:[^"\\]|\\.)+")\s*:\s*("(?:[^"\\]|\\.)*")/g;
  for (const match of body.matchAll(propertyPattern)) {
    const key = JSON.parse(match[1]);
    const value = JSON.parse(match[2]);
    if (properties.has(key)) throw new Error(`Duplicate translation key "${key}".`);
    properties.set(key, value);
  }
  return properties;
}

const englishSource = await readFile(resolve(basePath, "en.ts"), "utf8");
const english = readStringProperties(englishSource, "export const dictionary = {", "} as const;");
if (!english.size) throw new Error("No English translation entries were found.");

const translations = new Map([["en", english]]);
for (const code of localeCodes) {
  const source = await readFile(resolve(basePath, `${code}.ts`), "utf8");
  if (!source.includes("{ ...english, ...translations }")) {
    throw new Error(`${code}.ts must inherit the complete English key set.`);
  }
  const overrides = readStringProperties(source, "const translations:", "\n};");
  for (const [key, value] of overrides) {
    if (!english.has(key)) throw new Error(`${code}.ts contains unknown key "${key}".`);
    const placeholders = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((entry) => entry[1]).sort().join(",");
    if (placeholders(value) !== placeholders(english.get(key))) {
      throw new Error(`${code}.ts has mismatched placeholders for "${key}".`);
    }
  }
  translations.set(code, new Map([...english, ...overrides]));
}

for (const [code, entries] of translations) {
  if (entries.size !== english.size || [...english.keys()].some((key) => !entries.has(key))) {
    throw new Error(`${code} is missing one or more English translation keys.`);
  }
}

const fallbackCounts = Object.fromEntries(localeCodes.map((code) => [
  code,
  [...translations.get(code)].filter(([key, value]) => value === english.get(key)).length,
]));
console.log(`Checked ${english.size} keys across en, ${localeCodes.join(", ")}.`);
console.log(`English fallbacks: ${Object.entries(fallbackCounts).map(([code, count]) => `${code}=${count}`).join(", ")}.`);

if (process.argv.includes("--write-sheet")) {
  const rows = [["key", "en", ...localeCodes], ...[...english.keys()].map((key) => [
    key,
    english.get(key),
    ...localeCodes.map((code) => translations.get(code).get(key)),
  ])];
  const csv = rows.map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\r\n");
  await writeFile(resolve(basePath, "translations-review.csv"), `${csv}\r\n`, "utf8");
  console.log("Updated src/lib/i18n/translations-review.csv.");
}
