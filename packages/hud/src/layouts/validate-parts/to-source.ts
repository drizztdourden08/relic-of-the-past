/* @layer shared-hud @kind logic */
import { intoPart } from './into-part';
import { isPartUse } from './is-part-use';
import { placesIn } from './places-in';
import { settle } from './settle';
import { INTO_PART, PATH_TOKEN, USE_ONLY } from './validate-parts.constants';
import type { Issues } from '../validate-box';
import type { PartTable, Place } from './validate-parts.type';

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

const toSource = (issues: Issues, layout: unknown, parts: PartTable): Issues => {
  const seen = new Set<string>();
  return issues.flatMap((issue) => {
    if (!issue.path) return [issue];
    const [, ...tokens] = issue.path.match(PATH_TOKEN) ?? [];
    const path = sourceOf(tokens, { value: layout, path: 'layout', scope: null }, parts);
    const { message } = issue;
    const inPart = path.split(INTO_PART).slice(1).pop();
    if (inPart === undefined) return [{ path, message }];
    const problem = JSON.stringify([inPart, message]);
    if (seen.has(problem)) return [];
    seen.add(problem);
    return [{ path, message }];
  });
};

export { toSource };
