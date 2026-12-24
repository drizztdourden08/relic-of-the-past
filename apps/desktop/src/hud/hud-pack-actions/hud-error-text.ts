/* @layer renderer-lib @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { HudPackError } from '@rotp/packs';
import { errorText } from '@app/storage/localized-error';
import { hudProblemText } from './hud-problem-text';

const hudErrorText = (err: unknown, text: (text: Text) => string): Text => (
  err instanceof HudPackError ? hudProblemText(err, text) : errorText(err)
);

export { hudErrorText };
