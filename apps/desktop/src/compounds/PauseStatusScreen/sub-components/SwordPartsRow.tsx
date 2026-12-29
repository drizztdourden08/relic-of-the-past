/* @layer renderer-hud @kind component */
import { HudBox } from '../../../primitives/HudBox';
import { HudImage } from '../../../primitives/HudImage';
import { ICON_PITCH, ICON_SIZE, MISSING_SWORD_PART, PENDANTS_Y, SWORD_PART_COLORS } from '../PauseStatusScreen.constants';
import type { SwordPartsRowProps } from '../PauseStatusScreen.type';
import { PauseStatusRow } from './PauseStatusRow';

const SwordPartsRow = ({ parts, label, scale, spritesBase }: SwordPartsRowProps) => (
  <PauseStatusRow label={label} top={PENDANTS_Y} scale={scale} spritesBase={spritesBase}>
    {SWORD_PART_COLORS.map((color, bit) => (
      <HudBox key={color} style={{ width: ICON_PITCH * scale }}>
        <HudImage
          src={`${spritesBase}palace-sword-${(parts & (1 << bit)) === 0 ? MISSING_SWORD_PART : color}.png`}
          width={ICON_SIZE * scale} height={ICON_SIZE * scale} block pixelated
        />
      </HudBox>
    ))}
  </PauseStatusRow>
);

export { SwordPartsRow };
