/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { HudWords } from '@rotp/hud';

interface WordsFieldProps {
  label: string;
  hint?: ReactNode;
  value: HudWords | undefined;
  onChange: (next: HudWords | undefined) => void;
  required?: boolean;
  insideRepeat?: boolean;
}

interface WordsPerLanguageProps {
  label: string;
  words: Readonly<Record<string, string>>;
  onChange: (next: HudWords) => void;
}

interface WordsInsertProps { insideRepeat?: boolean; onInsert: (text: string) => void }

export type { WordsFieldProps, WordsInsertProps, WordsPerLanguageProps };
