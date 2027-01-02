/* @layer renderer-hud @kind component */
import { HudBox } from '../../primitives/HudBox';
import { HudImage } from '../../primitives/HudImage';
import { PauseBorderBox } from '../../primitives/PauseBorderBox';
import { useItemFile } from '../../composites/PauseItemSlot';
import { AMPERSAND_COLS } from './PauseNamePanel.constants';
import type { PauseNamePanelProps } from './PauseNamePanel.type';
import { NameLine } from './sub-components/NameLine';
import './PauseNamePanel.css';

const PauseNamePanel = ({ itemName, itemSprite, borderColor = 'green', scale, spritesBase, className }: PauseNamePanelProps) => {
  const tile = 8 * scale;
  const innerCols = 8;
  const innerRows = 4;
  const lines = Array.isArray(itemName) ? itemName : [itemName];
  const fileOf = useItemFile();
  const lineWidth = (line: string): number =>
    line.split('').reduce((cols, char) => cols + (char === '&' ? AMPERSAND_COLS : 1), 0);
  const longestLine = Math.max(...lines.map(lineWidth));
  const glyphSize = longestLine > innerCols ? (tile * innerCols) / longestLine : tile;

  return (
    <PauseBorderBox color={borderColor} cols={innerCols} rows={innerRows} scale={scale} spritesBase={spritesBase} className={className}>
      <HudBox style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        width: innerCols * tile,
      }}>
        {itemSprite && (
          <HudImage
            src={`${spritesBase}${fileOf(itemSprite)}.png`}
            width={tile * 2}
            height={tile * 2}
            className="pause-name-panel__sprite"
            block
            pixelated
          />
        )}

        <HudBox style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          height: tile * 2,
          overflow: 'hidden',
        }}>
          {lines.map((line, idx) => (
            <NameLine key={idx} line={line} glyphSize={glyphSize} spritesBase={spritesBase} />
          ))}
        </HudBox>
      </HudBox>
    </PauseBorderBox>
  );
};

export { PauseNamePanel };
