/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { AbilityGrid } from '@app/compounds/PauseAbilitiesPanel';
import {
  ABILITY_FLAG_LIFT, ABILITY_FLAG_PULL, ABILITY_FLAG_READ_TALK, ABILITY_FLAG_RUN, ABILITY_FLAG_SWIM, BOOK_SLOT_INDEX, SNES_TILE,
} from '../InventoryEditor.constants';
import { editorAbilities } from '../behavior/editor-abilities';
import type { AbilityTextGridProps } from '../InventoryEditor.type';

const derivedFlags = (gloves: number, book: number, boots: number, flippers: number): number =>
  (gloves > 0 ? ABILITY_FLAG_LIFT : 0) | (book > 0 ? ABILITY_FLAG_READ_TALK : 0) | ABILITY_FLAG_PULL
  | (boots > 0 ? ABILITY_FLAG_RUN : 0) | (flippers > 0 ? ABILITY_FLAG_SWIM : 0);

const AbilityTextGrid = ({ view, scale, spritesBase }: AbilityTextGridProps) => {
  const t = useT();
  const { equipment } = view;
  const book = view.items[BOOK_SLOT_INDEX] ?? 0;

  return (
    <AbilityGrid
      abilityFlags={equipment.abilityFlags || derivedFlags(equipment.gloves, book, equipment.boots, equipment.flippers)}
      abilityWords={editorAbilities(t)}
      liftLevel={equipment.gloves + 1}
      tile={SNES_TILE * scale}
      spritesBase={spritesBase}
    />
  );
};

export { AbilityTextGrid };
