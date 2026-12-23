/* @layer renderer-hud @kind logic */
import type { HudBoxStyle, HudElementSpec, Paint } from '@rotp/hud';
import { flatColor } from './flat-color';
import type { ColouredElement } from './node-drawing.type';

const colourElement = (
  element: HudElementSpec, style: HudBoxStyle | undefined, color: Paint | undefined,
): ColouredElement => {
  if (color === undefined) return { element, style };
  if (element.type === 'text' || element.type === 'link') return { element: { ...element, color }, style };
  if (element.type === 'bar') return { element: { ...element, fill: color }, style };
  if (element.type === 'shape' && element.colors) {
    return { element: { ...element, colors: { ...element.colors, fill: flatColor(color) } }, style };
  }
  return { element, style: { ...style, tint: { color, mode: 'replace' } } };
};

export { colourElement };
