/* @layer shared-game @kind data */
import type { TrickPassage } from './trick-logic.type';

const TRICK_PASSAGES: readonly TrickPassage[] = [
  { trick: 'desert-clip', from: 'region-002', to: 'region-012', exit: 'Kakariko Cliff Clip to Maze Race' },
  { trick: 'desert-clip', from: 'region-002', to: 'region-013', exit: 'Kakariko Cliff Clip to Desert Ledge' },
  { trick: 'ow-boots-clip', from: 'region-002', to: 'region-009', exit: 'Cave 45 Ledge Clip' },
  { trick: 'ow-boots-clip', from: 'region-002', to: 'region-030', exit: 'Bombos Tablet Ledge Clip' },
  { trick: 'ow-boots-clip', from: 'region-002', to: 'region-022', exit: 'Death Mountain Return Ledge Clip' },
  { trick: 'ow-boots-clip', from: 'region-021', to: 'region-028', exit: 'Death Mountain (Top) Clip' },
  { trick: 'ow-boots-clip', from: 'region-024', to: 'region-021', exit: 'East Death Mountain Sky Clip' },
  { trick: 'ow-boots-clip', from: 'region-024', to: 'region-027', exit: 'Fairy Ascension Ledge Clip' },
  { trick: 'spectacle-clip', from: 'region-021', to: 'region-029', exit: 'Spectacle Rock Clip' },
  { trick: 'floating-clip', from: 'region-024', to: 'region-031', exit: 'Floating Island Clip' },
  { trick: 'bumper-clip', from: 'region-041', to: 'region-045', exit: 'Bumper Cave Ledge Clip' },
  { trick: 'turtle-clip', from: 'region-050', to: 'region-032', exit: 'Turtle Rock Ledge Clip to Mimic Cave' },
  { trick: 'turtle-clip', from: 'region-050', to: 'region-025', exit: 'Turtle Rock Ledge Clip to Spiral Cave' },
  { trick: 'turtle-clip', from: 'region-053', to: 'region-027', exit: 'Isolated Ledge Clip to Fairy Ascension' },
  { trick: 'turtle-clip', from: 'region-050', to: 'region-051', exit: 'Turtle Rock Ledge Clip' },
  { trick: 'turtle-clip', from: 'region-053', to: 'region-052', exit: 'Isolated Ledge Clip' },
  { trick: 'dmd', from: 'region-049', to: 'region-041', exit: 'Dark Death Mountain Descent (West)' },
  { trick: 'dmd', from: 'region-053', to: 'region-036', exit: 'Dark Death Mountain Descent (East)' },
  { trick: 'edge-door', from: 'region-053', to: 'region-160', exit: 'Screen Edge to Hookshot Cave Back Entrance' },
  { trick: 'ow-superbunny', from: 'region-034', to: 'region-011', exit: 'Super Bunny Swim to Lake Hylia Island' },
  { trick: 'hera-clips', from: 'region-205', to: 'region-179', exit: 'Misery Mire Wall Clip to Tower of Hera' },
];

export { TRICK_PASSAGES };
