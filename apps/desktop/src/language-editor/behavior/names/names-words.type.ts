/* @layer renderer-components @kind types */
import type {
  NameFitPreviewWords, NameFormsCardWords, NameValuesGridWords, NamesListWords, NewNameFormWords,
} from '@rotp/design/packs';

type NamesWords = {
  list: NamesListWords;
  creation: NewNameFormWords;
  values: NameValuesGridWords;
  forms: NameFormsCardWords;
  preview: NameFitPreviewWords;
};

export type { NamesWords };
