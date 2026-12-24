/* @layer renderer-components @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { textOf } from '@app/shell/text-bridge';
import { errorMessage } from '@app/storage/error-message';
import { settleLanguageSet } from '@app/storage/languages-store';

const reasonOf = async (id: string): Promise<string | null> => {
  try {
    const failure = await settleLanguageSet(id);
    return failure === null ? null : textOf(failure);
  } catch (err) {
    return errorMessage(err);
  }
};

const buildFailureOf = async (id: string): Promise<string | null> => {
  const reason = await reasonOf(id);
  return reason === null ? null : textOf(msg('language-editor:save-status.not-built', { reason }));
};

export { buildFailureOf };
