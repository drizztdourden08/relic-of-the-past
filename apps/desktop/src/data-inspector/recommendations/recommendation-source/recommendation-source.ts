/* @layer renderer-app @kind logic */
import type { Recommendation } from '@rotp/navigation';
import { RECOMMENDATIONS_KIND } from '@app/views/DataInspector/DataInspector.constants';
import type { InspectorRow, InspectorSource } from '@app/views/DataInspector/DataInspector.type';
import { schemaConfigText } from '../../schema-config/schema-config-text';
import { recommendationRows } from '../recommendation-rows';
import { RECOMMENDATION_SCHEMA } from '../recommendations.constants';

const recommendationSource = (entries: readonly Recommendation[]): InspectorSource => ({
  id: RECOMMENDATIONS_KIND,
  label: RECOMMENDATIONS_KIND,
  rows: recommendationRows(entries) as readonly unknown[] as readonly InspectorRow[],
  getId: row => String(row.id),
  config: schemaConfigText(RECOMMENDATION_SCHEMA),
});

export { recommendationSource };
