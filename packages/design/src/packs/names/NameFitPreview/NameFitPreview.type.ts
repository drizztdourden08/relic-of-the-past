/* @layer renderer-components @kind types */
import type { BlockDoc, GlossaryTerm, GlyphMetrics, GlyphSheet } from '@rotp/languages';
import type { PreviewWords } from '../../language/compounds/preview';
import type { NameFitTone } from '../names.type';

type NameFitLine = {
  blocks: BlockDoc;
  title: string;
  tone: NameFitTone;
  status: string;
};

type NameFitPreviewWords = {
  title: string;
  previous: string;
  next: string;
  noLines: string;
  menu: string;
  screen: PreviewWords;
};

type NameFitPreviewProps = {
  line: NameFitLine | null;
  position: string;
  terms: GlossaryTerm[];
  metrics: GlyphMetrics | null;
  sheet: GlyphSheet | null;
  menuLines: string[] | null;
  menuStatus: string | null;
  menuTone: NameFitTone;
  words: NameFitPreviewWords;
  onPrevious: () => void;
  onNext: () => void;
};

export type { NameFitLine, NameFitPreviewProps, NameFitPreviewWords };
