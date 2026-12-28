/* @layer renderer-hud @kind component */
import { HudBox } from '../../../primitives/HudBox';
import { HudSprite } from '../../../primitives/HudSprite';
import { DUNGEON_Y, ICON_PITCH, ICON_SIZE } from '../PauseStatusScreen.constants';
import type { StatusIconRowsProps } from '../PauseStatusScreen.type';
import { PauseStatusRow } from './PauseStatusRow';
import { PrizeRows } from './PrizeRows';
import { SwordPartsRow } from './SwordPartsRow';

const StatusIconRows = (props: StatusIconRowsProps) => {
  const { pendants, crystals, swordParts, dungeonItems, labels, scale, spritesBase } = props;
  const px = (n: number): number => n * scale;

  return (
    <>
      {swordParts === undefined
        ? <PrizeRows pendants={pendants} crystals={crystals} labels={labels} scale={scale} spritesBase={spritesBase} />
        : <SwordPartsRow parts={swordParts} label={labels['four-sword']} scale={scale} spritesBase={spritesBase} />}

      <PauseStatusRow label={labels.dungeon} top={DUNGEON_Y} scale={scale} spritesBase={spritesBase}>
        {dungeonItems.map((item) => (
          <HudBox key={item.sprite} style={{ width: px(ICON_PITCH) }}>
            <HudSprite
              src={`${spritesBase}${item.sprite}.png`}
              width={px(ICON_SIZE)}
              height={px(ICON_SIZE)}
              silhouette={!item.owned}
              silhouetteTone="light"
              scale={scale}
            />
          </HudBox>
        ))}
      </PauseStatusRow>
    </>
  );
};

export { StatusIconRows };
