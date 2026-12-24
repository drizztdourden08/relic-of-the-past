/* @layer renderer-components @kind types */
import type {
  NameCategoryNavWords, NameFitPreviewWords, NameFormsCardWords, NameValuesGridWords, NamesListWords,
} from '@rotp/design/packs';

type NamesWords = {
  list: NamesListWords;
  nav: NameCategoryNavWords;
  values: NameValuesGridWords;
  forms: NameFormsCardWords;
  preview: NameFitPreviewWords;
};

export type { NamesWords };
