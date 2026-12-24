/* @layer renderer-hud @kind component */
import { textLineHeight, wrapText } from '@rotp/hud';
import { HudBox } from '../../../primitives/HudBox';
import { JUSTIFY_BY_ALIGN } from '../HudText.constants';
import type { SpriteLinesProps } from '../HudText.type';
import { SpriteText } from './SpriteText';

const SpriteLines = (props: SpriteLinesProps) => {
  const { text, spec, face, room, lines, scale, spritesBase } = props;
  const rows = wrapText(text, spec, room).slice(0, lines);

  return (
    <HudBox style={{ width: '100%' }}>
      {rows.map((row, index) => (
        <HudBox
          key={index}
          style={{
            display: 'flex', alignItems: 'flex-end', justifyContent: JUSTIFY_BY_ALIGN[spec.align ?? 'start'],
            height: textLineHeight(face) * scale,
          }}
        >
          <SpriteText text={row} face={face} scale={scale} spritesBase={spritesBase} />
        </HudBox>
      ))}
    </HudBox>
  );
};

export { SpriteLines };
