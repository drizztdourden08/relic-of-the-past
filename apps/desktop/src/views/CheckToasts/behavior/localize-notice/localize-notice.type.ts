/* @layer renderer-components @kind types */
import type { MessageKey, Text } from '@drizztdourden08/brock-core/i18n';
import type { NoticePart } from '@drizztdourden08/brock-randomizer/archipelago';

interface NoticeRule {
  pattern: RegExp;
  key: MessageKey;
}

interface NoticeShape {
  line: string;
  named: ReadonlyMap<string, NoticePart>;
}

type ResolveText = (value: Text) => string;

export type { NoticeRule, NoticeShape, ResolveText };
