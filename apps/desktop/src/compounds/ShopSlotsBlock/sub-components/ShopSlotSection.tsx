/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Grid } from '@drizztdourden08/tessera/primitives';
import { OptionGroup } from '@drizztdourden08/tessera/composites';
import { WORLD_TITLES } from '../behavior/shop-labels.constants';
import { ShopSlotCard } from './ShopSlotCard';
import type { ShopSlotSectionProps } from '../ShopSlotsBlock.type';
import './ShopSlotSection.css';

const ShopSlotSection = (props: ShopSlotSectionProps) => {
  const { section, disabled, readout, onSlotChange } = props;
  const text = useText();

  return (
    <OptionGroup title={text(WORLD_TITLES[section.world])} tone="live" className="shop-slot-section">
      <Grid className="shop-slot-section__grid">
        {section.cards.map((card) => (
          <ShopSlotCard
            key={card.id}
            card={card}
            disabled={disabled}
            readout={readout}
            onSlotChange={onSlotChange}
          />
        ))}
      </Grid>
    </OptionGroup>
  );
};

export { ShopSlotSection };
