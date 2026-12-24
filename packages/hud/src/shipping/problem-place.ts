/* @layer shared-hud @kind logic */
import { isRecord } from '../layouts/validate-box/is-record';
import { INTO_PART, PATH_TOKEN } from '../layouts/validate-parts/validate-parts.constants';
import { SCREEN_OF_FIELD } from './shipping.constants';
import type { HudProblemPlace } from './shipping.type';

const PAGE_PATH = /^layout\.menu((?:\.pages\[\d+\])+)/;
const PAGE_INDEX = /\[(\d+)\]/g;
const DIGITS = /^\d+$/;
const PARTS_FIELD = 'parts';

interface Held { element?: string; rest: readonly string[] }

const tokensOf = (path: string): readonly string[] => path.match(PATH_TOKEN) ?? [];

const lastName = (tokens: readonly string[]): string | undefined => tokens.filter((token) => !DIGITS.test(token)).at(-1);

const pageScreen = (path: string): string | undefined => {
  const pages = PAGE_PATH.exec(path)?.[1];
  return pages && `menu${pages.replace(PAGE_INDEX, '.$1')}.root`;
};

const heldElement = (layout: unknown, tokens: readonly string[]): Held => {
  let at = layout;
  let held: Held = { rest: tokens };
  tokens.forEach((token, index) => {
    at = typeof at === 'object' && at !== null ? Reflect.get(at, token) : undefined;
    if (isRecord(at) && typeof at.kind === 'string' && typeof at.id === 'string') {
      held = { element: at.id, rest: tokens.slice(index + 1) };
    }
  });
  return held;
};

const problemPlace = (layout: unknown, path: string): HudProblemPlace => {
  const [own = '', ...inner] = path.split(INTO_PART);
  const [, ...tokens] = tokensOf(own);
  const [top = '', name] = tokens;
  const { element, rest } = heldElement(layout, tokens);
  const [usedPart, ...inPart] = tokensOf(inner.at(-1) ?? '');
  return {
    screen: pageScreen(own) ?? SCREEN_OF_FIELD.get(top),
    element: top === PARTS_FIELD ? undefined : element,
    part: usedPart ?? (top === PARTS_FIELD ? name : undefined),
    field: lastName(usedPart === undefined ? rest : inPart),
  };
};

export { problemPlace };
