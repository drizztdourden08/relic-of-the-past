/* @layer renderer-widgets @kind types */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { GearKey, InventoryView, OpenSlot, SlotPlace, SlotSpec, SlotWrite, TierOption } from '@app/compounds/InventoryEditor';

type SpriteOf = (value: number) => string | null;

type FlagSpecParams = {
  slot: number;
  nameKey: string;
  place: SlotPlace;
  gear?: GearKey;
  receiveItemId: number;
  sprite: SpriteOf;
};

type LadderSpecParams = {
  slot: number;
  nameKey: string;
  place: SlotPlace;
  gear?: GearKey;
  ladder: readonly number[];
  sprite: SpriteOf;
  rungValues?: readonly number[];
  topValue?: number;
};

type NamedView = Pick<InventoryView, 'items' | 'bottles' | 'equipment'>;

type LiveInventoryProps = {
  scale: number;
};

type OptionParams = {
  t: I18n['t'];
  spec: SlotSpec;
  tier: TierOption;
  current: number;
  spritesBase: string;
  write: (write: SlotWrite) => void;
};

type TierListProps = {
  open: OpenSlot;
  current: number;
  spritesBase: string;
  write: (write: SlotWrite) => void;
  onClose: () => void;
};

export type { FlagSpecParams, LadderSpecParams, LiveInventoryProps, NamedView, OptionParams, SpriteOf, TierListProps };
