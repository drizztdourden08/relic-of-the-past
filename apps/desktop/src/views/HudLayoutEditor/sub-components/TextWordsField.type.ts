/* @layer renderer-components @kind types */
import type { TextContentProps, TextSpec } from './TextContent.type';

interface TextWordsFieldProps extends Pick<TextContentProps, 'scope' | 'insideRepeat'> {
  value: TextSpec['value'];
  onChange: (next: TextSpec['value']) => void;
}

export type { TextWordsFieldProps };
