/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { textOf } from '@app/shell/text-bridge';
import type { BatchResult } from './recommendations.type';

const batchMessage = (result: BatchResult): string | null => {
  const failed = result.failures.length;
  const skipped = result.skipped.length;
  if (failed > 0 && skipped > 0) return textOf(msg('views-data-inspector:err.batch.both', { failed, skipped }));
  if (failed > 0) return textOf(msg('views-data-inspector:err.batch.failed', { count: failed }));
  if (skipped > 0) return textOf(msg('views-data-inspector:err.batch.skipped', { count: skipped }));
  return null;
};

export { batchMessage };
