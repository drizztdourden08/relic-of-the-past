/* @layer renderer-appshell @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ProgressiveTierError, progressiveSettingOfValues, unrollableTickSetReasons } from '@rotp/randomizer';
import type { OptionValue } from '@rotp/randomizer';
import { textOf } from '@app/shell/text-bridge';
import { GAVE_UP } from './why-no-seed.constants';

const whyNoSeed = (error: Error, values: Readonly<Record<string, OptionValue>>): string => {
  const isRefused = error instanceof ProgressiveTierError;
  if (!isRefused && !GAVE_UP.test(error.message)) return error.message;
  const reasons = unrollableTickSetReasons(progressiveSettingOfValues(values));
  return [textOf(msg('views-randomizer:no-seed')), ...reasons].join(' ');
};

export { whyNoSeed };
