/* @layer renderer-components @kind component */
import { isEnterExit } from '@app/hud-layout-editing/transition-edits';
import { EnterExitField } from '../../EnterExitField';
import type { FieldControlProps } from '../SchemaFields.type';

const MotionControl = (props: FieldControlProps) => {
  const { label, value, onChange, scope, insideRepeat } = props;

  return (
    <EnterExitField
      label={label}
      value={isEnterExit(value) ? value : undefined}
      onChange={onChange}
      scope={scope}
      insideRepeat={insideRepeat}
    />
  );
};

export { MotionControl };
