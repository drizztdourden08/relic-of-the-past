/* @layer renderer-hud @kind component */
import { PauseProgressPanel } from '../../../../compounds/PauseProgressPanel';
import { PauseSwordPartsPanel } from '../../../../compounds/PauseSwordPartsPanel';
import { PauseEquipmentPanel } from '../../../../compounds/PauseEquipmentPanel';
import type { StatusPanelsProps } from '../../PauseMenuView.type';
import './StatusPanels.css';

const StatusPanels = ({ data, headings, headingOnFrame, swordHeading, scale, spritesBase }: StatusPanelsProps) => (
  <>
    {data.fourSword.isInside ? (
      <PauseSwordPartsPanel
        parts={data.fourSword.parts}
        heading={swordHeading}
        spritesBase={spritesBase}
        scale={scale}
        className="pause-menu__progress"
      />
    ) : (
      <PauseProgressPanel
        pendants={data.pendants}
        crystals={data.crystals}
        showCrystals={data.showCrystals}
        headings={headings}
        headingOnFrame={headingOnFrame}
        spritesBase={spritesBase}
        scale={scale}
        className="pause-menu__progress"
      />
    )}

    <PauseEquipmentPanel
      sword={data.sword}
      shield={data.shield}
      armor={data.armor}
      heartPieces={data.heartPieces}
      isInDungeon={data.isInDungeon}
      bigKeys={data.bigKeys}
      maps={data.maps}
      compasses={data.compasses}
      palaceIndex={data.palaceIndex}
      basket={data.fourSword.basket}
      headings={headings}
      headingOnFrame={headingOnFrame}
      spritesBase={spritesBase}
      scale={scale}
      className="pause-menu__equipment"
    />
  </>
);

export { StatusPanels };
