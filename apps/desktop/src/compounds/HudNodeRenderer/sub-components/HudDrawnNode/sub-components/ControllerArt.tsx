/* @layer renderer-hud @kind component */
import type { CSSProperties } from 'react';
import { resolveValue } from '@rotp/hud';
import { KeyboardDrawing } from '../../../../KeyboardDrawing';
import { PadDrawing } from '../../../../PadDrawing';
import { HudBox } from '../../../../../primitives/HudBox';
import { CONTROLLER_LINE, IDLE_PAD, KEY_EDGE, KEY_INK, PAD_EDGE } from '../HudDrawnNode.constants';
import type { PartProps } from '../HudDrawnNode.type';
import { lineColor } from '../behavior/line-color';

const softened = (color: string, percent: number): string => `color-mix(in srgb, ${color} ${percent}%, transparent)`;

const ControllerArt = ({ spec, placed, surface }: PartProps<'controller'>) => {
  const { content: { controller }, dataScope, scale } = surface;
  if (!controller) return null;
  const { look, parts, keys } = controller;
  const color = lineColor(spec.color);
  const line = resolveValue(spec.width ?? CONTROLLER_LINE, dataScope) * placed.scale * scale;
  const isKeyboard = look === 'keyboard';
  const quiet = isKeyboard ? softened(color, KEY_INK) : color;
  const edge = softened(color, isKeyboard ? KEY_EDGE : PAD_EDGE);
  const style = {
    position: 'absolute', inset: 0,
    '--c-controller-line': edge, '--c-text': quiet, '--c-border': edge, '--c-border-strong': edge,
    '--c-primary': spec.lit ? lineColor(spec.lit) : color, '--border-width-thick': `${line}px`,
  } as CSSProperties;

  return (
    <HudBox style={style}>
      {look === 'keyboard'
        ? <KeyboardDrawing used={keys} pressed={keys} label="" block="tenkeyless" />
        : <PadDrawing look={look} parts={parts} state={IDLE_PAD} label="" />}
    </HudBox>
  );
};

export { ControllerArt };
