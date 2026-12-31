/* @layer renderer-hud @kind component */
import { HudBox } from '../../primitives/HudBox';
import { usePauseMenu } from '../../hooks/usePauseMenu';
import { ItemArtContext } from '../../composites/PauseItemSlot';
import { LetterArtContext } from '../../composites/PauseText';
import { PauseAbilitiesPanel } from '../../compounds/PauseAbilitiesPanel';
import { useBottlePhase } from './behavior/useBottlePhase';
import { oneFontHeadings } from './behavior/one-font-headings';
import { useMenuLook } from './behavior/useMenuLook';
import { useMenuScale } from './behavior/useMenuScale';
import { useMenuSelection } from './behavior/useMenuSelection';
import { usePauseWords } from './behavior/usePauseWords';
import { BottleColumn } from './sub-components/BottleColumn';
import { ItemPanels } from './sub-components/ItemPanels';
import { StatusPanels } from './sub-components/StatusPanels';
import type { PauseMenuViewProps } from './PauseMenuView.type';
import './PauseMenuView.css';

const PauseMenuView = ({ slideTransform, slideTransition }: PauseMenuViewProps = {}) => {
  const { containerRef, scale } = useMenuScale();
  const { data, config } = usePauseMenu(scale);
  const { spritesBase } = config;
  const look = useMenuLook();
  const selection = useMenuSelection(data, look.isWide);
  const bottle = useBottlePhase(selection.isBottleSelected);
  const words = usePauseWords();
  const hasOneFont = look.letters === 'gba';
  const headings = hasOneFont ? oneFontHeadings(words.headings) : words.headings;
  const tile = 8 * scale;

  return (
    <LetterArtContext.Provider value={look.letters}>
      <ItemArtContext.Provider value={look.items}>
        <HudBox
          ref={containerRef}
          className="pause-menu"
          style={{ transform: slideTransform, transition: slideTransition }}
        >
          <HudBox className={look.className} style={{
            display: 'grid',
            gridTemplateColumns: `repeat(32, ${tile}px)`,
            gridTemplateRows: `repeat(28, ${tile}px)`,
          }}>
            <ItemPanels
              selection={selection} brackets={look.brackets} nameColor={bottle.showBottlePanel ? 'yellow' : 'green'}
              headings={headings} scale={scale} spritesBase={spritesBase}
            />

            <BottleColumn
              data={data} bottleSlot={selection.bottleSlot} bottle={bottle} brackets={look.brackets}
              scale={scale} spritesBase={spritesBase}
            />
            {bottle.showNormalPanels && (
              <StatusPanels
                data={data} headings={headings} headingOnFrame={hasOneFont} swordHeading={words.swordHeading}
                scale={scale} spritesBase={spritesBase}
              />
            )}

            <PauseAbilitiesPanel
              gloves={data.gloves}
              boots={data.boots}
              flippers={data.flippers}
              moonPearl={data.moonPearl}
              abilityFlags={selection.abilityFlags}
              isWide={look.isWide}
              headings={headings}
              abilityWords={words.abilities}
              spritesBase={spritesBase}
              scale={scale}
              className="pause-menu__abilities"
            />
          </HudBox>
        </HudBox>
      </ItemArtContext.Provider>
    </LetterArtContext.Provider>
  );
};

export { PauseMenuView };
