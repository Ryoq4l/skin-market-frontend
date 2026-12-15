export const WEAR_NAMES = [
  'Factory New',
  'Minimal Wear',
  'Field-Tested',
  'Well-Worn',
  'Battle-Scarred',
] as const;

export type WearName = (typeof WEAR_NAMES)[number];

const WEAR_SUFFIX_RE = /\s*\((Factory New|Minimal Wear|Field-Tested|Well-Worn|Battle-Scarred)\)\s*$/i;

export const parseWearFromName = (name: string): WearName | null => {
  const match = name.match(WEAR_SUFFIX_RE);
  if (!match) return null;
  const found = WEAR_NAMES.find((w) => w.toLowerCase() === match[1].toLowerCase());
  return found ?? null;
};

export const stripWearFromName = (name: string): string =>
  name.replace(WEAR_SUFFIX_RE, '').trim();

export const getWearFromFloat = (floatValue?: number | null): WearName | null => {
  if (floatValue === null || floatValue === undefined) return null;
  if (floatValue < 0.07) return 'Factory New';
  if (floatValue < 0.15) return 'Minimal Wear';
  if (floatValue < 0.38) return 'Field-Tested';
  if (floatValue < 0.45) return 'Well-Worn';
  return 'Battle-Scarred';
};
