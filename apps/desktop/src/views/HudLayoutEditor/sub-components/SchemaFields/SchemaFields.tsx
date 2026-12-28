/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { isBag } from '@app/hud-layout-editing/field-values';
import { SchemaField } from './sub-components/SchemaField';
import { FIELD_CONTROLS } from './SchemaFields.constants';
import type { SchemaFieldsProps } from './SchemaFields.type';

const SchemaFields = (props: SchemaFieldsProps) => {
  const { fields, value, onPatch, scope, insideRepeat } = props;
  const bag = isBag(value) ? value : {};
  const shown = fields.filter((field) => field.type in FIELD_CONTROLS && field.group !== 'tree');

  return (
    <Box className="hud-inspect__group">
      {shown.map((field) => (
        <SchemaField
          key={field.name}
          field={field}
          value={bag[field.name]}
          siblings={bag}
          onChange={(next) => onPatch({ [field.name]: next })}
          scope={scope}
          insideRepeat={insideRepeat}
          Fields={SchemaFields}
        />
      ))}
    </Box>
  );
};

export { SchemaFields };
