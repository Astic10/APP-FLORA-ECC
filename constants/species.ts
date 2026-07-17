import { Palette } from './theme';
import { species as exportedSpecies, getSpeciesBySlug, type Species as ExportedSpecies } from './species-export';

export type Species = ExportedSpecies;
export { getSpeciesBySlug } from './species-export';

export const species = exportedSpecies;

const FAMILY_COLORS: Record<string, string> = {
  Lamiaceae: Palette.primary,
  Asteraceae: Palette.tertiary,
  Rutaceae: Palette.secondary,
  Bixaceae: Palette.primaryFixed ?? Palette.primary,
};

export function getAccentByFamily(family: string): string {
  const keys = Object.keys(FAMILY_COLORS);
  const index = keys.indexOf(family);
  if (index !== -1) return FAMILY_COLORS[family];
  const fallbackKeys = Object.values(FAMILY_COLORS);
  return fallbackKeys[Math.abs(family.length) % fallbackKeys.length];
}

export const getSpeciesById = getSpeciesBySlug;

export const speciesFamilies = ['Todas', ...Array.from(new Set(species.map((s) => s.taxonomia.familia)))] as const;
