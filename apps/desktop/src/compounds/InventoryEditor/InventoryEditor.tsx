/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { SlotHintContext } from './behavior/slot-hint-context';
import { NO_MARKS } from './InventoryEditor.constants';
import type { InventoryEditorProps } from './InventoryEditor.type';
import { AbilitiesEditor } from './sub-components/AbilitiesEditor';
import { EquipmentEditor } from './sub-components/EquipmentEditor';
import { ItemGridEditor } from './sub-components/ItemGridEditor';
import { ItemNamePanel } from './sub-components/ItemNamePanel';
import { ProgressEditor } from './sub-components/ProgressEditor';
import './InventoryEditor.css';

const InventoryEditor = (props: InventoryEditorProps) => {
  const { view, specs, name, hovered, scale, spritesBase, marked = NO_MARKS, hint = null, onHover, onOpen, write } = props;
  const panel = { view, specs, marked, scale, spritesBase, onHover, onOpen, write };

  return (
    <SlotHintContext.Provider value={hint}>
      <Box className="inventory-editor">
        <ItemNamePanel name={name} hovering={hovered !== null} scale={scale} spritesBase={spritesBase} />
        <ItemGridEditor {...panel} hovered={hovered} />
        <Box className="inventory-editor__row">
          <EquipmentEditor {...panel} />
          <ProgressEditor view={view} scale={scale} spritesBase={spritesBase} write={write} />
        </Box>
        <AbilitiesEditor {...panel} />
      </Box>
    </SlotHintContext.Provider>
  );
};

export { InventoryEditor };
