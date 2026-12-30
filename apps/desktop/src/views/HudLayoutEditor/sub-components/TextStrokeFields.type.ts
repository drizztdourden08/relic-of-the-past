/* @layer renderer-components @kind types */
import type { TextSpec } from './TextContent.type';

type TextLine = 'stroke' | 'underline';

interface TextStrokeFieldsProps {
  spec: TextSpec;
  line?: TextLine;
  onChange: (patch: Partial<TextSpec>) => void;
  scope: Readonly<Record<string, number>>;
  insideRepeat?: boolean;
}

export type { TextLine, TextStrokeFieldsProps };
