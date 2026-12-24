/* @layer renderer-components @kind types */
import type {
  NameFitPreviewWords, NameFormsCardWords, NameValuesGridWords, NamesListWords, AddNameFormWords,
} from '@rotp/design/packs';

type NamesWords = {
  list: NamesListWords;
  creation: AddNameFormWords;
  values: NameValuesGridWords;
  forms: NameFormsCardWords;
  preview: NameFitPreviewWords;
};

export type { NamesWords };
