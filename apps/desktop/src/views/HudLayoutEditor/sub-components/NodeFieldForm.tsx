/* @layer renderer-components @kind component */
import { HUD_NODE_FIELDS } from '@rotp/hud';
import { SchemaFields } from './SchemaFields';
import type { NodeFieldFormProps } from './NodeFieldForm.type';

const NodeFieldForm = (props: NodeFieldFormProps) => {
  const { node, onPatch, names, scope, insideRepeat } = props;
  const wanted: readonly string[] = names;

  return (
    <SchemaFields
      fields={HUD_NODE_FIELDS.filter((field) => wanted.includes(field.name))}
      value={node}
      onPatch={(patch) => onPatch({ ...node, ...patch })}
      scope={scope}
      insideRepeat={insideRepeat}
    />
  );
};

export { NodeFieldForm };
