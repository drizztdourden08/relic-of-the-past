/* @layer renderer-components @kind types */
import type { HideGame, HideRules, HideTable } from '@rotp/play-modes';

interface RulesFormProps {
  rules: HideRules;
  onChange: (rules: HideRules) => void;
}

interface NextGameProps {
  game: HideGame | null;
}

interface TableProps {
  table: HideTable;
  game: HideGame;
  me: string;
}

interface TableViewProps extends TableProps {
  isIn: boolean;
}

export type { NextGameProps, RulesFormProps, TableProps, TableViewProps };
