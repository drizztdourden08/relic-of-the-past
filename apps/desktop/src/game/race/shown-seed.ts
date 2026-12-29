/* @layer renderer-lib @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { raceSeed } from '@rotp/run-record';

const shownSeed = (seed: string, t: I18n['t']): string => (raceSeed.is(seed) ? t('race:seed.hidden') : seed);

export { shownSeed };
