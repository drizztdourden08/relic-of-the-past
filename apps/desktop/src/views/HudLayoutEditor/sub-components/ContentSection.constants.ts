/* @layer renderer-components @kind constants */
import { ButtonContent } from './ButtonContent';
import { CountdownContent } from './CountdownContent';
import { GlyphContent } from './GlyphContent';
import { RepeatContent } from './RepeatContent';
import { ShapeContent } from './ShapeContent';
import { SlotContent } from './SlotContent';
import { SpacerContent } from './SpacerContent';
import { SpriteContent } from './SpriteContent';
import { SwitchContent } from './SwitchContent';
import { TextContent } from './TextContent';
import type { ElementContentTable } from './ContentSection.type';

const ELEMENT_CONTENT: ElementContentTable = {
  button: ButtonContent,
  countdown: CountdownContent,
  glyph: GlyphContent,
  repeat: RepeatContent,
  shape: ShapeContent,
  slot: SlotContent,
  spacer: SpacerContent,
  sprite: SpriteContent,
  switch: SwitchContent,
  text: TextContent,
};

export { ELEMENT_CONTENT };
