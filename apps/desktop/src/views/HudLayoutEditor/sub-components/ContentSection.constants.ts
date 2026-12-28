/* @layer renderer-components @kind constants */
import { ButtonContent } from './ButtonContent';
import { ControlsContent } from './ControlsContent';
import { CountdownContent } from './CountdownContent';
import { GlyphContent } from './GlyphContent';
import { PartContent } from './PartContent';
import { RepeatContent } from './RepeatContent';
import { ShapeContent } from './ShapeContent';
import { SlotContent } from './SlotContent';
import { SpacerContent } from './SpacerContent';
import { SpriteContent } from './SpriteContent';
import { SwitchContent } from './SwitchContent';
import { TextContent } from './TextContent';
import type { HudElementType } from '@rotp/hud';
import type { ElementContentTable } from './ContentSection.type';

const ELEMENT_CONTENT: ElementContentTable = {
  button: ButtonContent,
  controls: ControlsContent,
  countdown: CountdownContent,
  glyph: GlyphContent,
  part: PartContent,
  repeat: RepeatContent,
  shape: ShapeContent,
  slot: SlotContent,
  spacer: SpacerContent,
  sprite: SpriteContent,
  switch: SwitchContent,
  text: TextContent,
};

const SHOWN_BY_HAND: Partial<Record<HudElementType, readonly string[]>> = {
  glyph: ['press'],
  repeat: ['list'],
};

export { ELEMENT_CONTENT, SHOWN_BY_HAND };
