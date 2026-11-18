import { writeFile } from 'node:fs/promises';
import colors from '../data/brand-colors.json' with { type:'json' };
const variables=Object.entries(colors).map(([key,value])=>`  --brand-${key.replace(/[A-Z]/g,char=>`-${char.toLowerCase()}`)}: ${value};`).join('\n');
await writeFile('app/palette.css', `/* Generated from data/brand-colors.json by scripts/export-palette.mjs. */
:root {
${variables}
  --ocean: var(--brand-navy);
  --white: var(--brand-white);
  --ink: var(--brand-ink);
  --teal: var(--brand-green);
  --teal-dark: var(--brand-green-text);
  --blue: var(--brand-blue);
  --blue-text: var(--brand-blue-text);
  --muted: var(--brand-ink);
  --line: var(--brand-line);
  --paper: var(--brand-surface);
  --on-dark-muted: color-mix(in srgb, var(--white) 80%, var(--ocean));
  --on-dark-accent: color-mix(in srgb, var(--teal) 45%, var(--white));
  --navy-surface: color-mix(in srgb, var(--ocean) 92%, var(--white));
  --button-hover: color-mix(in srgb, var(--blue) 85%, var(--ocean));
}
`);
