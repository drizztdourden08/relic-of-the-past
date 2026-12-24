/* @layer renderer-app @kind logic */
import type { SchemaConfig } from '@drizztdourden08/tessera/data';
import { textOf } from '@app/shell/text-bridge';
import type { TextSchemaConfig } from './schema-config.type';

const schemaConfigText = (config: TextSchemaConfig | undefined): SchemaConfig | undefined => {
  if (!config) return undefined;
  const { groups, labels, ...rest } = config;
  return {
    ...rest,
    groups: groups?.map(group => ({ ...group, label: textOf(group.label) })),
    labels: labels && Object.fromEntries(Object.entries(labels).map(([path, label]) => [path, textOf(label)])),
  };
};

export { schemaConfigText };
