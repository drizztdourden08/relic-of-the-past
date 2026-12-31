/* @layer renderer-components @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { ModAbout } from '@rotp/mods';
import type { ModQuestion } from '@app/mods/install/mod-question.type';
import type { ModsState } from '@app/stores/mods-store';

interface QuestionFacts {
  question: ModQuestion;
  about: ModAbout | undefined;
  state: Pick<ModsState, 'found' | 'contents'>;
  on: readonly string[];
  spritesShown: boolean;
  text: (text: Text) => string;
}

interface QuestionTitle {
  title: Text;
  byline: Text;
  confirm: Text;
}

interface ShownQuestion {
  title: string;
  byline: string;
  level: string;
  source: string;
  facts: readonly string[];
  risk: string | null;
  warnings: readonly string[];
  changes: string | null;
  confirm: string;
}

export type { QuestionFacts, QuestionTitle, ShownQuestion };
