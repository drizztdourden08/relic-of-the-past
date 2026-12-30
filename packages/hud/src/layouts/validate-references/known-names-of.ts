/* @layer shared-hud @kind logic */
import { isRecord } from '../validate-box';
import type { KnownNames } from './validate-references.type';

const textAt = (value: unknown): string[] => (typeof value === 'string' && value ? [value] : []);

const insideOf = (value: unknown): unknown[] => (
  typeof value === 'object' && value !== null ? Object.values(value) : []
);

const nodeIdsIn = (raw: unknown): string[] => [
  ...(isRecord(raw) && raw.kind !== undefined ? textAt(raw.id) : []), ...insideOf(raw).flatMap(nodeIdsIn),
];

const pageIdsIn = (raw: unknown): string[] => (
  Array.isArray(raw) ? raw.flatMap((page: unknown) => (isRecord(page) ? [...textAt(page.id), ...pageIdsIn(page.pages)] : [])) : []
);

const knownNamesOf = ({ screen, menu, files, palette, ...others }: Record<string, unknown>): KnownNames => {
  const onScreen = nodeIdsIn(screen);
  return {
    screen: new Set(onScreen),
    nodes: new Set([...onScreen, ...nodeIdsIn([menu, files, others.quick, others.notices, others.streamer])]),
    pages: new Set([menu, files].flatMap((one) => (isRecord(one) ? pageIdsIn(one.pages) : []))),
    panels: new Set(isRecord(menu) ? pageIdsIn(menu.panels) : []),
    choices: new Set(isRecord(menu) ? pageIdsIn(menu.choices) : []),
    colors: new Set(isRecord(palette) ? Object.keys(palette) : []),
  };
};

export { knownNamesOf };
