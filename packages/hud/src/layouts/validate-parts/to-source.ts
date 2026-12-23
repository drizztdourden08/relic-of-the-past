/* @layer shared-hud @kind logic */
import { intoPart } from './into-part';
import { isPartUse } from './is-part-use';
import { placesIn } from './places-in';
import { settle } from './settle';
import { INTO_PART, PATH_TOKEN, USE_ONLY } from './validate-parts.constants';
import type { PartTable, Place } from './validate-parts.type';

const REASON = ': ';

const insidePart = (at: Place, token: string, parts: PartTable): Place => {
  const place = settle(at);
  if (!isPartUse(place.value) || (!USE_ONLY.has(token) && Object.hasOwn(place.value, token))) return place;
  const node = intoPart(place, parts);
  return node ? insidePart(node, token, parts) : place;
};

const isDrawn = (place: Place): boolean => place.scope === null || settle(place).value !== null;

const childAt = (place: Place, token: string): Place | undefined => (
  Array.isArray(place.value)
    ? placesIn(place).filter(isDrawn)[Number(token)]
    : placesIn(place).find(({ path }) => path === `${place.path}.${token}`)
);

const sourceOf = (tokens: readonly string[], root: Place, parts: PartTable): string => {
  let at = root;
  for (const [index, token] of tokens.entries()) {
    const holder = insidePart(at, token, parts);
    const next = childAt(holder, token);
    if (!next) {
      const rest = tokens.slice(index).map((one) => (/^\d+$/.test(one) ? `[${one}]` : `.${one}`)).join('');
      return `${holder.path}${rest}`;
    }
    at = next;
  }
  return settle(at).path;
};

const toSource = (issues: readonly string[], layout: unknown, parts: PartTable): string[] => {
  const seen = new Set<string>();
  return issues.flatMap((issue) => {
    const cut = issue.indexOf(REASON);
    if (cut < 0) return [issue];
    const [, ...tokens] = issue.slice(0, cut).match(PATH_TOKEN) ?? [];
    const path = sourceOf(tokens, { value: layout, path: 'layout', scope: null }, parts);
    const reason = issue.slice(cut);
    const inPart = path.split(INTO_PART).slice(1).pop();
    if (inPart === undefined) return [`${path}${reason}`];
    if (seen.has(`${inPart}${reason}`)) return [];
    seen.add(`${inPart}${reason}`);
    return [`${path}${reason}`];
  });
};

export { toSource };
