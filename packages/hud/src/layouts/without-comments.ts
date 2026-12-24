/* @layer shared-hud @kind logic */
import { isRecord } from './validate-box';
import { COMMENT_KEY } from './validate-box/validate-box.constants';

const withoutComments = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map((one: unknown) => withoutComments(one));
  if (!isRecord(value)) return value;
  const kept = Object.entries(value).filter(([key]) => key !== COMMENT_KEY);
  return Object.fromEntries(kept.map(([key, one]) => [key, withoutComments(one)]));
};

export { withoutComments };
