/* @layer renderer-components @kind types */
import type { DialogueEntry, RowFit } from '@rotp/languages';
import type { LanguageConfig } from '@rotp/asset-extraction';
import type { LineWork } from '../behavior/line-work';
import type { DialogueRowShared } from './DialogueTab.type';

type LineEditorProps = Omit<DialogueRowShared, 'cfg' | 'highlight' | 'onOpen' | 'onClose' | 'onModeChange' | 'variableIndex'> & {
  entry: DialogueEntry;
  work: LineWork;
  rows: RowFit[];
  cfg: LanguageConfig;
};

export type { LineEditorProps };
