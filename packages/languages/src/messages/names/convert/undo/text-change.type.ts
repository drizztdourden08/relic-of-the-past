/* @layer shared-game @kind types */
import type { LanguageSet } from '../../../types';

type NamedText = Pick<LanguageSet, 'dialogue' | 'nameVariables'>;

type TextChange = { before: NamedText; after: NamedText };

export type { NamedText, TextChange };
