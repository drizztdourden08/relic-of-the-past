/* @layer renderer-app @kind logic */
import { all } from '@rotp/game-data';
import type { EntityKind } from '@rotp/game-data';
import { RECORD_WRITERS } from '../record-writers';
import { SCHEMA_CONFIGS } from '../schema-config';
import { schemaConfigText } from '../schema-config/schema-config-text';
import type { InspectorRow, InspectorSource } from '@app/views/DataInspector/DataInspector.type';
import { SERIALIZERS, SOURCE_LABELS } from './source-for.constants';

const sourceFor = (kind: EntityKind): InspectorSource => ({
  id: kind,
  label: SOURCE_LABELS[kind] ?? kind,
  rows: all(kind) as readonly unknown[] as readonly InspectorRow[],
  getId: row => String(row.id),
  config: schemaConfigText(SCHEMA_CONFIGS[kind]),
  serialize: SERIALIZERS[kind],
  onSave: RECORD_WRITERS[kind],
});

export { sourceFor };
