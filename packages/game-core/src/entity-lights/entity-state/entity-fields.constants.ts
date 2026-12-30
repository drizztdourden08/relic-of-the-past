/* @layer bridge-wasm @kind constants */
import type { AncillaField, EntityCast, EntityField, GarnishField, SpriteField } from '../../entity-light-types/entity-light.type';

const SPRITE_FIELDS: Record<SpriteField, number> = {
  speedY: 0xd40, speedX: 0xd50, behavior: 0xd80, a: 0xd90, b: 0xda0, c: 0xdb0, graphics: 0xdc0, spriteState: 0xdd0, facing: 0xde0, looking: 0xeb0,
  timer: 0xdf0, timer1: 0xe00, timer2: 0xe10, health: 0xe50, step: 0xe80, e: 0xe90, g: 0xed0, timer3: 0xee0, subtype: 0xe30,
  colorRow: 0xf50, timer4: 0xf10,
};
const ANCILLA_FIELDS: Record<AncillaField, number> = {
  speedY: 0xc22, speedX: 0xc2c, step: 0xc54, phase: 0xc5e, timer: 0xc68, facing: 0xc72,
};
const GARNISH_FIELDS: Record<GarnishField, number> = { countdown: 0x1f90e };
const ENTITY_FIELDS: Record<EntityCast, Partial<Record<EntityField, number>>> = {
  sprite: SPRITE_FIELDS, ancilla: ANCILLA_FIELDS, garnish: GARNISH_FIELDS,
};

export { ENTITY_FIELDS };
