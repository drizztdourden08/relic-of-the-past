/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { StageShownMark } from './StageShownMark';
import type { StageShownMarksProps } from './StageShownMarks.type';

const StageShownMarks = (props: StageShownMarksProps) => {
  const { entries, scale } = props;
  const t = useT();

  return entries.map(({ id, rect }, at) => (
    <StageShownMark key={id} rect={rect} scale={scale} label={at === 0 ? t('hud-editor:stage-hidden.mark') : undefined} />
  ));
};

export { StageShownMarks };
