/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { NamesPackError } from '@rotp/languages';
import { errorText } from '../localized-error';
import { PROBLEM_TEXT } from './pack-error-text.constants';

const packErrorText = (err: unknown): Text => {
  if (!(err instanceof NamesPackError)) return errorText(err);
  const { problem, place } = err;
  return problem === 'mistake' ? msg('data-manager:names-packs.error.mistake', { place }) : PROBLEM_TEXT[problem];
};

export { packErrorText };
