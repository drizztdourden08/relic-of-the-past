/* @layer renderer-lib @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { copyRefusal } from '@rotp/hub-contracts';
import type { HudLayout } from '@rotp/hud';
import { errorText } from '@app/storage/localized-error';
import { copySourceOf } from './copy-source-of';

const copyProblemOf = async (layout: HudLayout): Promise<Text | null> => {
  try {
    const source = await copySourceOf(layout);
    return source ? copyRefusal(source.license) : null;
  } catch (err) {
    return errorText(err);
  }
};

export { copyProblemOf };
