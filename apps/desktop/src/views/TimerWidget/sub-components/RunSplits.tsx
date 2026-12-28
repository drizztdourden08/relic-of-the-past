/* @layer renderer-widgets @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { SplitRows } from '@rotp/design';
import { splitLines } from '../behavior/split-lines';
import type { RunSplitsProps } from './RunSplits.type';

const RunSplits = ({ rows, large, count }: RunSplitsProps) => {
  const t = useT();
  const lines = splitLines({ rows, large, count }, t);
  if (lines.length === 0) return null;
  return <SplitRows rows={lines} label={t('widgets:timer.splits')} className="timer-widget__splits" />;
};

export { RunSplits };
