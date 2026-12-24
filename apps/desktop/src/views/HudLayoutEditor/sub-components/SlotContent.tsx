/* @layer renderer-components @kind component */
import { SlotValueField } from './SlotValueField';
import type { SlotContentProps } from './SlotContent.type';
import { useT } from '@drizztdourden08/brock-react';

const SlotContent = (props: SlotContentProps) => {
  const t = useT();
  const { spec, onChange, glyphPacks, scope, insideRepeat } = props;

  return (
    <SlotValueField
      label={t('hud-editor:slot-content.label.slot')}
      value={spec.index}
      onChange={(index) => onChange({ index })}
      glyphPacks={glyphPacks}
      scope={scope}
      insideRepeat={insideRepeat}
    />
  );
};

export { SlotContent };
