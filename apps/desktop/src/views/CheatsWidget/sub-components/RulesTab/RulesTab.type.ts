/* @layer renderer-widgets @kind types */
import type { CheatCategory } from '@app/game';
import type { Message } from '@drizztdourden08/brock-core/i18n';

type TileSpec = {
  id: string;
  label: Message;
  name: Message;
  sprite: string;
  category: CheatCategory;
};

type RuleTileSpec = TileSpec & {
  read: () => boolean;
  write: (on: boolean) => void;
};

type Rung = {
  value: number;
  label: Message;
};

type RungTileSpec = TileSpec & {
  rungs: Rung[];
  read: () => number;
  write: (value: number) => void;
};

type ActionTileSpec = TileSpec & {
  run: () => void;
};

type TileState = 'on' | 'off' | 'disabled';

type ActionTileProps = {
  spec: ActionTileSpec;
  reason?: string;
};

type RuleTileProps = {
  spec: TileSpec;
  checked: boolean;
  reason?: string;
  onChange: (on: boolean) => void;
};

type PalaceGate = {
  open: boolean;
  reason?: string;
  set: (open: boolean) => void;
};

type RungTileProps = {
  spec: RungTileSpec;
  value: number;
  reason?: string;
  onChange: (value: number) => void;
};

export type {
  ActionTileProps, ActionTileSpec, PalaceGate, RuleTileProps, RuleTileSpec, RungTileProps, RungTileSpec, TileSpec,
  TileState,
};
