/* @layer renderer-components @kind types */
type StageState = { position: number; total: number; atEnd: boolean; hasChoice: boolean };

type PreviewWords = {
  box: (position: number, total: number) => string;
  closes: string;
  choose: string;
  restart: string;
  next: string;
  stage: (state: StageState) => string;
  samples: string;
  playerName: (max: number) => string;
  digit: string;
  cannotDraw: string;
  loading: string;
};

export type { PreviewWords, StageState };
