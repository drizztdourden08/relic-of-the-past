/* @layer renderer-app @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { FieldGroup, SchemaConfig } from '@drizztdourden08/tessera/data';

type TextFieldGroup = Omit<FieldGroup, 'label'> & { label: Text };

type TextSchemaConfig = Omit<SchemaConfig, 'groups' | 'labels'> & {
  groups?: readonly TextFieldGroup[];
  labels?: Record<string, Text>;
};

export type { TextSchemaConfig };
