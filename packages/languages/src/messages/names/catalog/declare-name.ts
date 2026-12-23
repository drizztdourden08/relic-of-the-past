/* @layer shared-game @kind logic */
import type { NameCategory, NameDeclaration, RecordLink } from '../../variables/types';

type DeclareOptions = {
  menuSlots?: string[];
  items?: string[];
  places?: string[];
  checks?: string[];
  screens?: string[];
};

const linksOf = (kind: RecordLink['kind'], ids: string[] | undefined): RecordLink[] =>
  (ids ?? []).map((id) => ({ kind, id }));

const declareName = (
  key: string, category: NameCategory, label: string, options: DeclareOptions = {},
): NameDeclaration => ({
  key,
  category,
  label,
  origin: 'builtin',
  menuSlots: options.menuSlots ?? [],
  records: [
    ...linksOf('item', options.items),
    ...linksOf('place', options.places),
    ...linksOf('check', options.checks),
    ...linksOf('screen', options.screens),
  ],
});

export { declareName };
export type { DeclareOptions };
