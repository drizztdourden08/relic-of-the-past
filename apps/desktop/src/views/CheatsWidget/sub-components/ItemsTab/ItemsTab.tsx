/* @layer renderer-widgets @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { DisabledOverlay } from '@drizztdourden08/tessera/composites';
import { ITEMS_TILES_WIDE } from '@app/compounds/InventoryEditor/InventoryEditor.constants';
import { useConsoleScale } from '../../behavior/useConsoleScale';
import { PointerHintProvider } from '../PointerHintProvider';
import { useInPlay } from '../../behavior/useInPlay';
import type { CheatTabProps } from '../../CheatsWidget.type';
import { LiveInventory } from './sub-components/LiveInventory';
import './ItemsTab.css';

const ItemsTab = ({ gates }: CheatTabProps) => {
  const { ref, scale } = useConsoleScale(ITEMS_TILES_WIDE);
  const t = useT();
  const inPlay = useInPlay();

  return (
    <DisabledOverlay
      active={!gates.allowed.items || !inPlay}
      message={gates.allowed.items ? t('views-cheats:inPlay.reason') : gates.reason('items')}
      contained
    >
      <Box ref={ref} className="cheats-items">
        <PointerHintProvider>
          <LiveInventory scale={scale} />
        </PointerHintProvider>
      </Box>
    </DisabledOverlay>
  );
};

export { ItemsTab };
