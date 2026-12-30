/* @layer renderer-lib @kind logic */
import { buildItemCells, clampGearTier, gearTierCells, getItem, maxGearTier, spriteFilename } from '@rotp/game-data';
import { resolveGlyph } from '@rotp/input-mapping';
import { controllerContent } from './controller-content';
import { controlsOf } from './controller-kind';
import { dpadGlyph } from './dpad-glyph';
import { MAP_RECORD } from './menu-data/menu-data.constants';
import { namedPackGlyph } from './named-pack-glyph';
import { ownPackOf } from './own-pack-of';
import { packSlotGlyph } from './pack-slot-glyph';
import { slotScope } from './slot-scope';
import { GROUP_GLYPH_ART } from '@app/compounds/HudNodeRenderer';
import type { GlyphSource } from '@rotp/input-mapping';
import type { HudGlyphSpec, HudSlotContent } from '@app/compounds/HudNodeRenderer';
import type { SlotAssignment, SlotIndex } from '@rotp/game-data';
import type { SlotContent, SlotContentInput } from './slot-content.type';
import { NO_ASSIGNMENT } from '@rotp/hud';

const assignmentToken = (a: SlotAssignment | undefined): string =>
  (a?.kind === 'item' ? `item:${a.hudItem}` : a?.kind ?? 'none');

const equippedSwordSprite = (tier: number): string => {
  const cells = gearTierCells('sword', maxGearTier('sword'));
  return cells[clampGearTier('sword', tier)]?.sprite ?? '';
};

const fixedGearSprite = ({ kind }: SlotAssignment, swordSprite: string): string | null => {
  if (kind === 'map') return spriteFilename(getItem(MAP_RECORD).spriteId) ?? null;
  return kind === 'sword' ? (swordSprite || null) : null;
};

const isDimmed = (kind: SlotAssignment['kind'], isOwned: boolean, swordTier: number): boolean =>
  kind === 'none' || (kind === 'item' && !isOwned) || (kind === 'sword' && swordTier === 0);

const buildSlotContent = (input: SlotContentInput): SlotContent => {
  const { slots, assignments, items, bottles, shared, swordTier, family, kind } = input;
  const { packId, packs } = ownPackOf(kind, input);
  const itemCells = new Map(buildItemCells(items, bottles, shared).map((cell) => [cell.hudItem, cell]));
  const swordSprite = equippedSwordSprite(swordTier);

  const content: Record<SlotIndex, HudSlotContent> = {};
  const glyphs = new Map<SlotIndex, GlyphSource | null>();
  const positions = new Map(slots.map(({ index, position }) => [index, position]));
  const filledSlots: number[] = [];

  slots.forEach((slot, order) => {
    const assignment = assignments[slot.index] ?? NO_ASSIGNMENT;
    const cell = assignment.kind === 'item' ? itemCells.get(assignment.hudItem) : undefined;
    const itemSprite = assignment.kind === 'item' ? (cell?.sprite ?? null) : fixedGearSprite(assignment, swordSprite);
    content[slot.index] = {
      itemSprite,
      role: assignment.kind,
      dimmed: isDimmed(assignment.kind, Boolean(cell?.owned), swordTier),
    };
    glyphs.set(slot.index, packSlotGlyph({ slot, order, packId, family, packs }));
    if (assignment.kind !== 'none') filledSlots.push(slot.index);
  });

  const glyph = (spec: HudGlyphSpec): GlyphSource | null => {
    const pack = spec.pack ?? packId;
    if (spec.position === 'DPAD') return GROUP_GLYPH_ART.DPAD ?? null;
    if (spec.slot !== undefined) {
      return namedPackGlyph(spec.pack, positions.get(spec.slot), packs) ?? glyphs.get(spec.slot) ?? null;
    }
    if (!spec.position) return null;
    return resolveGlyph(pack, spec.position, family, packs);
  };

  const signature = [
    kind,
    ...slots.map((slot) => `${slot.index}=${assignmentToken(assignments[slot.index])}`),
  ].join('|');

  const controller = controllerContent({ slots, family, packId, glyph });

  return {
    slots: content, filledSlots, glyph, dpad: dpadGlyph(kind, packId, packs), controller, controls: controlsOf(kind, slots),
    signature, scope: slotScope(input),
  };
};

export { buildSlotContent };
export type { SlotContent };
