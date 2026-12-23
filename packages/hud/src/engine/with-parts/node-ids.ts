/* @layer shared-hud @kind logic */
import { isRecord } from '../../layouts/validate-box/is-record';

const nodeIds = (value: unknown): string[] => {
  if (Array.isArray(value)) return value.flatMap(nodeIds);
  if (!isRecord(value)) return [];
  const inner = Object.values(value).flatMap(nodeIds);
  return typeof value.kind === 'string' && typeof value.id === 'string' ? [value.id, ...inner] : inner;
};

export { nodeIds };
