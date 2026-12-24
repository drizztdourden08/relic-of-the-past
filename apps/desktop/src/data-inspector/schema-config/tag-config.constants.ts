/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { TextSchemaConfig } from './schema-config.type';

const TAG_CONFIG: TextSchemaConfig = {
  defaultColumns: ['id', 'namespace', 'value', 'label', 'appliesTo'],
  order: ['id', 'namespace', 'value', 'name', 'label', 'namespaceLabel', 'appliesTo'],
  labels: {
    name: msg('views-data-inspector:field.tag.key'),
    value: msg('views-data-inspector:field.tag.term'),
    namespaceLabel: msg('views-data-inspector:field.tag.namespaceLabel'),
  },
  groups: [
    { id: 'hierarchy', label: msg('views-data-inspector:group.hierarchy'), paths: ['id', 'namespace', 'value', 'name'] },
    { id: 'display', label: msg('views-data-inspector:group.display'), paths: ['label', 'namespaceLabel'] },
    { id: 'scope', label: msg('views-data-inspector:group.scope'), paths: ['appliesTo'] },
  ],
};

export { TAG_CONFIG };
