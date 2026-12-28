/* @layer renderer-hud @kind component */
import { resolveValue } from '@rotp/hud';
import { HudBox } from '../../../primitives/HudBox';
import type { WrappedTextProps } from '../HudText.type';
import { lineBreaks } from '../behavior/line-breaks';
import { FontText } from './FontText';
import { SpriteLines } from './SpriteLines';

const WrappedText = (props: WrappedTextProps) => {
  const { text, spec, scope, room, scale, spritesBase } = props;
  const { face } = spec;
  const lines = spec.lines === undefined ? undefined : Math.max(1, Math.round(resolveValue(spec.lines, scope)));

  return (
    <HudBox style={{ width: room.w * scale, height: room.h * scale }}>
      {face.from === 'sprite'
        ? <SpriteLines text={text} spec={spec} face={face} room={room.w} lines={lines} scale={scale} spritesBase={spritesBase} />
        : <FontText text={text} spec={spec} face={face} scope={scope} scale={scale} breaks={lineBreaks(text, spec, room.w)} lines={lines} />}
    </HudBox>
  );
};

export { WrappedText };
