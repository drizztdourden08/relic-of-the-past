/* @layer renderer-components @kind component */
import { HiddenPartActions } from './HiddenPartActions';
import { StageHiddenNote } from './StageHiddenNote';
import { StageTrouble } from './StageTrouble';
import type { StageMessagesProps } from './StageMessages.type';

const StageMessages = (props: StageMessagesProps) => {
  const { hiddenPart, jump, layout, preview, shownParts, trouble } = props;
  const { values, setValues } = preview;
  const actions = hiddenPart && (
    <HiddenPartActions
      part={hiddenPart}
      shown={shownParts}
      onSetValues={(next) => setValues({ ...values, ...next })}
    />
  );

  if (trouble) return <StageTrouble trouble={trouble} layout={layout} onJump={jump}>{actions}</StageTrouble>;
  return hiddenPart && <StageHiddenNote part={hiddenPart} layout={layout}>{actions}</StageHiddenNote>;
};

export { StageMessages };
