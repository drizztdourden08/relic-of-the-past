/* @layer renderer-components @kind logic */
import { formulaGroups } from '@app/hud-layout-editing/formula-catalog';
import { formulaStarters } from '@app/hud-layout-editing/formula-starters';
import { matchesQuery } from '@app/hud-layout-editing/matches-query';
import { STARTER_TITLES } from './formula-sections.constants';
import type { FormulaMenuSection, FormulaSectionsParams } from './formula-sections.type';

const starterSection = ({ role, insideRepeat, text }: FormulaSectionsParams): FormulaMenuSection => ({
  title: text(STARTER_TITLES[role]),
  rows: formulaStarters({ role, insideRepeat }).map(({ title, expr, select }) => ({
    name: text(title), note: expr, snippet: expr, select,
  })),
});

const nameSections = ({ insideRepeat, extraNames, scope, text }: FormulaSectionsParams): FormulaMenuSection[] =>
  formulaGroups({ insideRepeat, extraNames }).map(({ title, items }) => ({
    title: text(title),
    rows: items.map(({ name, note, unavailable }) => ({
      name,
      note: text(unavailable ?? note),
      reading: unavailable === undefined ? scope[name] : undefined,
      isUnavailable: unavailable !== undefined,
      snippet: name,
    })),
  }));

const formulaSections = (params: FormulaSectionsParams): FormulaMenuSection[] =>
  [starterSection(params), ...nameSections(params)]
    .map(({ title, rows }) => ({
      title,
      rows: rows.filter(({ name, note }) => matchesQuery(params.query, [name, note])),
    }))
    .filter(({ rows }) => rows.length > 0);

export { formulaSections };
