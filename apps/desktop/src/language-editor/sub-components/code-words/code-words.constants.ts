/* @layer renderer-components @kind constants */
import type { CodeWordsOf } from './code-words.type';

const twoOptions: CodeWordsOf = (t) => ({
  label: t('language-editor:code.choice-two'),
  description: t('language-editor:code.choice.note'),
});

const unused: CodeWordsOf = (t) => ({ label: t('language-editor:code.unused'), description: '' });

const CODE_WORDS: Record<string, CodeWordsOf> = {
  Waitkey: (t) => ({
    label: t('language-editor:code.wait-button'),
    description: t('language-editor:code.wait-button.note'),
  }),
  Scroll: (t) => ({
    label: t('language-editor:code.scroll'),
    description: t('language-editor:code.scroll.note'),
  }),
  Name: (t) => ({
    label: t('language-editor:code.player-name'),
    description: t('language-editor:code.player-name.note'),
  }),
  Speed: (t) => ({
    label: t('language-editor:code.speed'),
    description: t('language-editor:code.speed.note'),
  }),
  Wait: (t) => ({
    label: t('language-editor:code.pause'),
    description: t('language-editor:code.pause.note'),
  }),
  Color: (t) => ({
    label: t('language-editor:code.color'),
    description: t('language-editor:code.color.note'),
  }),
  Number: (t) => ({
    label: t('language-editor:code.digit'),
    description: t('language-editor:code.digit.note'),
  }),
  Window: (t) => ({
    label: t('language-editor:code.no-frame'),
    description: t('language-editor:code.no-frame.note'),
  }),
  Position: (t) => ({
    label: t('language-editor:code.position'),
    description: t('language-editor:code.position.note'),
  }),
  Item: (t) => ({
    label: t('language-editor:code.item'),
    description: t('language-editor:code.item.note'),
  }),
  ScrollSpd: (t) => ({
    label: t('language-editor:code.scroll-speed'),
    description: t('language-editor:code.scroll-speed.note'),
  }),
  Sound: (t) => ({
    label: t('language-editor:code.sound'),
    description: '',
  }),
  NextPic: (t) => ({
    label: t('language-editor:code.next-picture'),
    description: t('language-editor:code.next-picture.note'),
  }),
  EndMessage: (t) => ({
    label: t('language-editor:code.end'),
    description: '',
  }),
  Choose: twoOptions,
  Choose2: twoOptions,
  Selchg: twoOptions,
  Choose3: (t) => ({
    label: t('language-editor:code.choice-three'),
    description: t('language-editor:code.choice.note'),
  }),
  Unused_Crash: unused,
  Unused_Mark: unused,
  Unused_Mark2: unused,
  Unused_Clear: unused,
  Mark: unused,
  Mark2: unused,
  Clear: unused,
};

const ROW_CODES: ReadonlySet<string> = new Set(['1', '2', '3']);

export { CODE_WORDS, ROW_CODES };
