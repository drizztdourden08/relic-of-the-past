/* @layer renderer-components @kind component */
import { useState } from 'react';
import { Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { SubsectionGroup } from './SubsectionGroup';
import type { OptionalGroupProps } from './OptionalGroup.type';

const OptionalGroup = (props: OptionalGroupProps) => {
  const t = useT();
  const { title, hint, summary = '', swatch, isSet, required = false, onSet, children } = props;
  const [open, setOpen] = useState(false);
  const toggled = required ? {} : {
    enabled: isSet,
    onEnabledChange: (on: boolean) => { setOpen(on); onSet(on); },
  };

  return (
    <SubsectionGroup
      title={title}
      summary={isSet ? summary : t('hud-editor:field.not-set')}
      swatch={isSet ? swatch : undefined}
      open={open}
      onToggle={() => setOpen(!open)}
      {...toggled}
    >
      {hint && <Text className="hud-editor__hint">{hint}</Text>}
      {children}
    </SubsectionGroup>
  );
};

export { OptionalGroup };
