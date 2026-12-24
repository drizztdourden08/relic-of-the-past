/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Confidence, Recommendation } from '@rotp/navigation';
import type { TextSchemaConfig } from '../schema-config/schema-config.type';
import type { ProposalDraft } from './recommendations.type';

const NO_RECOMMENDATIONS: readonly Recommendation[] = [];

const NO_LINES: readonly number[] = [];

const CONFIDENCE_RANK: Record<Confidence, number> = { certain: 0, likely: 1 };

const RECOMMENDATION_GROUP_BY: readonly string[] = ['kind'];

const RECOMMENDATION_SCHEMA: TextSchemaConfig = {
  order: ['kind', 'action', 'targetId', 'reason', 'confidence', 'screenId', 'firstSeenAt'],
  labels: {
    kind: msg('views-data-inspector:field.rec.collection'),
    action: msg('views-data-inspector:field.rec.action'),
    targetId: msg('views-data-inspector:field.rec.target'),
    reason: msg('views-data-inspector:field.rec.reason'),
    confidence: msg('views-data-inspector:field.rec.confidence'),
    screenId: msg('views-data-inspector:field.rec.screen'),
    firstSeenAt: msg('views-data-inspector:field.rec.firstSeen'),
  },
  hidden: ['id'],
  defaultColumns: ['kind', 'action', 'targetId', 'reason', 'confidence', 'screenId', 'firstSeenAt'],
};

const NO_DRAFT: ProposalDraft = { forId: null, record: null };

const FINDING_NO_TARGET = msg('views-data-inspector:err.findingNoTarget');
const WRITE_FAILED = msg('views-data-inspector:err.writeFailed');

export {
  CONFIDENCE_RANK, FINDING_NO_TARGET, NO_DRAFT, NO_LINES, NO_RECOMMENDATIONS, RECOMMENDATION_GROUP_BY,
  RECOMMENDATION_SCHEMA, WRITE_FAILED,
};
