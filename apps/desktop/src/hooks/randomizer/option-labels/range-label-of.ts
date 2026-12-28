/* @layer renderer-hooks @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';

const rangeLabelOf = (stops: readonly (string | number)[], range: readonly [number, number], t: I18n['t']): string =>
  t('randomizer-rotp:range.from-to', { low: String(stops[range[0]]), high: String(stops[range[1]]) });

export { rangeLabelOf };
