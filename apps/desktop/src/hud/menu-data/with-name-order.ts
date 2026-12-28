/* @layer renderer-hud @kind logic */
import type { HudMenuEntry } from '@rotp/hud';

const withNameOrder = (entries: readonly HudMenuEntry[], language: string): HudMenuEntry[] => {
  const { compare } = new Intl.Collator(language, { numeric: true });
  const ranked = [...entries].sort((a, b) => compare(a.texts.name ?? '', b.texts.name ?? '')).map(({ id }) => id);
  return entries.map((entry) => ({ ...entry, numbers: { ...entry.numbers, name_order: ranked.indexOf(entry.id) } }));
};

export { withNameOrder };
