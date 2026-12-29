/* @layer renderer-components @kind types */
import type { MouseEvent } from 'react';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { RunCardContent } from '@rotp/design';
import type { RunChip, RunCounts, RunRecord, RunStatus, SeedCardFacts } from '@rotp/run-record';
import type { SplitLine } from '@app/game/split-text';

type CardFace = 'run' | 'seed';

type CardNotice = 'none' | 'copied' | 'failed';

type TextOf = (text: Text) => string;

type SeedOptionValues = SeedCardFacts['options'];

interface RunCardWords {
  badge: string;
  headings: Record<RunStatus, string>;
  seedHeading: string;
  gameTime: (time: string) => string;
  seed: string;
  sittings: string;
  counts: string;
  countsLine: (counts: RunCounts) => string;
  states: string;
  statesLine: (counts: RunCounts) => string;
  penalty: string;
  vanillaSafe: string;
  on: string;
  off: string;
  appRom: string;
  app: string;
  rom: string;
  build: string;
  runCode: string;
  raceEnded: string;
  raceHeadings: Partial<Record<RunStatus, string>>;
  raceCode: string;
  raceRules: string;
  rulesKept: string;
  rulesBroken: string;
  seedCode: string;
  changedOptions: string;
  more: (count: number) => string;
  sittingsChip: (count: number) => string;
  chips: Record<RunChip, string>;
}

interface RunCardDialogProps {
  open: boolean;
  onClose: () => void;
  run: RunRecord | null;
  seed: SeedCardFacts | null;
}

interface CardSource {
  run: RunRecord | null;
  seed: SeedCardFacts | null;
  face: CardFace;
  words: RunCardWords;
  text: TextOf;
  builds: string | null;
}

interface RunCardDialogState {
  card: RunCardContent | null;
  face: CardFace;
  hasBothFaces: boolean;
  lines: SplitLine[];
  showSplits: boolean;
  notice: CardNotice;
  handleFace: () => void;
  handleSplits: () => void;
  handleCopyPicture: (event: MouseEvent<HTMLElement>) => void;
  handleCopyText: () => void;
  handleSave: () => void;
}

interface RunCardActionsProps {
  state: RunCardDialogState;
  canSave: boolean;
}

type SeedLabels = Pick<RunCardWords, 'seed' | 'seedCode'>;

export type { CardFace, CardNotice, CardSource, RunCardActionsProps, RunCardDialogProps, RunCardDialogState, RunCardWords, SeedLabels, SeedOptionValues, TextOf };
