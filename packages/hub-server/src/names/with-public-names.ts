/* @layer hub-core @kind logic */
import { publicName } from './public-name';

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && Object.getPrototypeOf(value) === Object.prototype;

const ownerOf = ({ userId, id }: Record<string, unknown>): string => {
  if (typeof userId === 'string') return userId;
  return typeof id === 'string' ? id : '';
};

const withPublicNames = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(withPublicNames);
  if (!isRecord(value)) return value;
  const answer = Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, withPublicNames(entry)]));
  if (typeof value.displayName !== 'string') return answer;
  return { ...answer, displayName: publicName(ownerOf(value), value.displayName) };
};

export { withPublicNames };
