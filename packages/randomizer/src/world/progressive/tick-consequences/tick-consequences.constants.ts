/* @layer shared-game @kind data */
import type { TickConsequence } from '../progressive.type';

const TICK_CONSEQUENCES: readonly TickConsequence[] = [
  {
    field: 'pullableCurtains',
    when: 'noBlade',
    line: { term: { key: 'randomizer-rotp:tick.pullable-curtains.term' }, detail: { key: 'randomizer-rotp:tick.pullable-curtains.detail' } },
  },
  {
    field: 'swordlessMedallions',
    when: 'noBlade',
    line: { term: { key: 'randomizer-rotp:tick.swordless-medallions.term' }, detail: { key: 'randomizer-rotp:tick.swordless-medallions.detail' } },
  },
  {
    field: 'hammerTablets',
    when: 'noBeam',
    line: { term: { key: 'randomizer-rotp:tick.hammer-tablets.term' }, detail: { key: 'randomizer-rotp:tick.hammer-tablets.detail' } },
  },
  {
    field: 'hammerTowerSeal',
    when: 'noBeam',
    line: { term: { key: 'randomizer-rotp:tick.hammer-tower-seal.term' }, detail: { key: 'randomizer-rotp:tick.hammer-tower-seal.detail' } },
  },
  {
    field: 'hammerLastFight',
    when: 'noBeam',
    line: { term: { key: 'randomizer-rotp:tick.hammer-last-fight.term' }, detail: { key: 'randomizer-rotp:tick.hammer-last-fight.detail' } },
  },
];

export { TICK_CONSEQUENCES };
