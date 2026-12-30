/* @layer renderer-hud @kind component */
import { HudNodeArt } from '../../HudNodeArt';
import type { DrawnPartProps } from '../HudDrawnNode.type';

const PlainArt = ({ placed, surface }: DrawnPartProps) => {
  const { rect, scale: unit } = placed;
  const { scale, content, spritesBase, dataScope, words, menu } = surface;

  return (
    <HudNodeArt
      placed={placed} scale={scale} content={content} spritesBase={spritesBase} dataScope={dataScope}
      words={words} pressGlyph={menu?.pressGlyph} room={{ w: rect.w / unit, h: rect.h / unit }}
    />
  );
};

export { PlainArt };
