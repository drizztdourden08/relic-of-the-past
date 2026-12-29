/* @layer renderer-hud @kind component */
import { HudBox } from '../../../primitives/HudBox';
import { PauseCrystalIcon } from '../../../composites/PauseCrystalIcon';
import { PausePendantIcon } from '../../../composites/PausePendantIcon';
import {
  CRYSTALS_Y, CRYSTAL_COUNT, CRYSTAL_DROP, CRYSTAL_PITCH, ICON_PITCH, PENDANT_VARIANTS, PENDANTS_Y,
} from '../PauseStatusScreen.constants';
import type { PrizeRowsProps } from '../PauseStatusScreen.type';
import { PauseStatusRow } from './PauseStatusRow';

const PrizeRows = ({ pendants, crystals, labels, scale, spritesBase }: PrizeRowsProps) => (
  <>
    <PauseStatusRow label={labels.pendants} top={PENDANTS_Y} scale={scale} spritesBase={spritesBase}>
      {PENDANT_VARIANTS.map((variant, bit) => (
        <HudBox key={variant} style={{ width: ICON_PITCH * scale }}>
          <PausePendantIcon
            variant={(pendants & (1 << bit)) ? variant : 'empty'}
            scale={scale}
            spritesBase={spritesBase}
          />
        </HudBox>
      ))}
    </PauseStatusRow>

    <PauseStatusRow
      label={labels.crystals} top={CRYSTALS_Y} valueTop={CRYSTAL_DROP}
      scale={scale} spritesBase={spritesBase}
    >
      {Array.from({ length: CRYSTAL_COUNT }, (_, bit) => (
        <HudBox key={bit} style={{ width: CRYSTAL_PITCH * scale }}>
          <PauseCrystalIcon filled={Boolean(crystals & (1 << bit))} scale={scale} spritesBase={spritesBase} />
        </HudBox>
      ))}
    </PauseStatusRow>
  </>
);

export { PrizeRows };
