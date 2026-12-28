/* @layer renderer-widgets @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { SplitRowLine } from '@rotp/design';
import { rowWindow } from '@rotp/run-record';
import { splitLineOf } from '@app/game/split-text';
import type { RunSplitsProps } from '../sub-components/RunSplits.type';

const splitLines = ({ rows, large, count }: RunSplitsProps, t: I18n['t']): SplitRowLine[] =>
  rowWindow(rows, count).map((row) => splitLineOf(row, large, t));

export { splitLines };
