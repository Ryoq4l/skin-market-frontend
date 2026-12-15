export const PAGE_SIZE = 20;

export const WEAPONS = [
  'AK-47', 'AUG', 'AWP', 'Bayonet', 'Bloodhound Gloves', 'Bowie Knife', 'Broken Fang Gloves',
  'Butterfly Knife', 'Classic Knife', 'CZ75-Auto', 'Desert Eagle', 'Driver Gloves', 'Dual Berettas',
  'Falchion Knife', 'FAMAS', 'Five-SeveN', 'Flip Knife', 'G3SG1', 'Galil AR', 'Glock-18', 'Gut Knife',
  'Hand Wraps', 'Huntsman Knife', 'Hydra Gloves', 'Karambit', 'Kukri Knife', 'M249', 'M4A1-S', 'M4A4',
  'M9 Bayonet', 'MAC-10', 'MAG-7', 'Moto Gloves', 'MP5-SD', 'MP7', 'MP9', 'Navaja Knife', 'Negev',
  'Nomad Knife', 'Nova', 'P2000', 'P250', 'P90', 'Paracord Knife', 'PP-Bizon', 'R8 Revolver',
  'Sawed-Off', 'SCAR-20', 'SG 553', 'Shadow Daggers', 'Skeleton Knife', 'Specialist Gloves',
  'Sport Gloves', 'SSG 08', 'Stiletto Knife', 'Survival Knife', 'Talon Knife', 'Tec-9', 'UMP-45',
  'Ursus Knife', 'USP-S', 'XM1014', 'Zeus x27',
];

export const RARITIES = [
  'Consumer Grade',
  'Industrial Grade',
  'Mil-Spec Grade',
  'Restricted',
  'Classified',
  'Covert',
  'Extraordinary',
  'Contraband',
];

export const WEAR_PRESETS = [
  { label: 'FN', min: 0.00, max: 0.07 },
  { label: 'MW', min: 0.07, max: 0.15 },
  { label: 'FT', min: 0.15, max: 0.38 },
  { label: 'WW', min: 0.38, max: 0.45 },
  { label: 'BS', min: 0.45, max: 1.00 },
] as const;

export const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price ↑' },
  { value: 'price_desc', label: 'Price ↓' },
] as const;

export const FLOAT_GRADIENT =
  'linear-gradient(to right, #59c16f 0%, #8fd15a 25%, #d9c84f 45%, #e89a3c 65%, #C3073F 100%)';
