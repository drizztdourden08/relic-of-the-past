/* @layer renderer-components @kind types */
import type { GameSettings, TrickGroup } from '@rotp/features';
import type { TrickState } from '@rotp/game-core';

interface TricksSettingsProps {
  settings: GameSettings;
}

interface TrickLine {
  id: string;
  name: string;
  how: string;
  state: TrickState;
  mark: string;
  opens: string | null;
}

interface TrickSection {
  group: TrickGroup;
  title: string;
  lines: readonly TrickLine[];
}

interface TrickRowProps {
  line: TrickLine;
}

export type { TrickLine, TrickRowProps, TrickSection, TricksSettingsProps };
