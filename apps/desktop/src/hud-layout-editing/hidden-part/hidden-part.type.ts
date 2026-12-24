/* @layer renderer-components @kind types */
import type { HudLayout, PlacedNode } from '@rotp/hud';
import type { MenuTrouble } from '../menu-preview';

type SampleValues = Readonly<Record<string, number>>;

interface PartSpot { screen: string; element: string }

interface ShownPlace extends PartSpot { dropsLists: boolean }

interface GateTest { expr: string; wants: boolean }

interface StageProbe {
  numbers: SampleValues;
  isOpen: (layout: HudLayout, spot: PartSpot, values?: SampleValues) => boolean;
}

interface ShownParts {
  layout: HudLayout;
  kept: readonly ShownPlace[];
  show: (place: ShownPlace) => void;
  hide: (spot: PartSpot) => void;
}

interface HiddenPart extends PartSpot {
  isShown: boolean;
  place: ShownPlace | null;
  values: SampleValues | null;
}

interface HiddenPartArgs {
  layout: HudLayout;
  spot: PartSpot;
  kept: readonly ShownPlace[];
  probe: StageProbe;
  scope: SampleValues;
}

interface HiddenPartInput {
  layout: HudLayout;
  doc: HudLayout;
  screen: string;
  selectedId: string | null;
  placed: readonly PlacedNode[];
  trouble: MenuTrouble | null;
  numbers: SampleValues;
  kept: readonly ShownPlace[];
  probe: StageProbe;
}

interface ValueSearch {
  tests: readonly GateTest[];
  scope: SampleValues;
  settable: SampleValues;
  accepts: (values: SampleValues) => boolean;
}

interface ValueOption { name: string; values: readonly number[] }

export type {
  GateTest, HiddenPart, HiddenPartArgs, HiddenPartInput, PartSpot, SampleValues, ShownParts, ShownPlace, StageProbe,
  ValueOption, ValueSearch,
};
