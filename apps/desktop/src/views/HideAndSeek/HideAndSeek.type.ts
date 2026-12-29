/* @layer renderer-components @kind types */
import type { HideGame, HideRules, HideTable } from '@rotp/play-modes';
import type { LobbyWho } from '@app/hide-draft';

interface RulesFormProps {
  rules: HideRules;
  onChange: (rules: HideRules) => void;
}

interface LobbyDraft extends LobbyWho {
  way: 'open' | 'join';
  code: string;
  password: string;
  rules: HideRules;
}

interface LobbyFieldsProps {
  draft: LobbyDraft;
  onChange: (part: Partial<LobbyDraft>) => void;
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

export type { LobbyDraft, LobbyFieldsProps, NextGameProps, RulesFormProps, TableProps, TableViewProps };
