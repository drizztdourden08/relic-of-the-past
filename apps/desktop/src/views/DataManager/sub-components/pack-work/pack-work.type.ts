/* @layer renderer-components @kind types */
import type { ReplaceChoice } from '@app/storage/names-packs-store';

type ReplaceQuestion = {
  title: string | null;
  answer: (choice: ReplaceChoice | null) => void;
};

export type { ReplaceQuestion };
