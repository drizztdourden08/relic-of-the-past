/* @layer renderer-app @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { ModReadError } from '@rotp/mods';
import { problemText } from './problem-text';

const reasonText = (error: unknown): Text => {
  if (error instanceof ModReadError) return problemText(error.problem);
  return error instanceof Error ? error.message : String(error);
};

export { reasonText };
