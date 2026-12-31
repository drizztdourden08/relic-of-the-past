/* @layer bridge-wasm @kind logic */
import { log } from '../../log-bus';
import { activeRace } from '../race/active-race';
import { armFluteDigSpot } from '../flute-dig-spot';
import { armGroveGames } from '../grove-games';
import { armReceiptGates } from '../receipt-grants';
import { seedArenasNow } from '../record-text/arena-names';
import { armDungeonItemGrants } from '../dungeon-item-grants';
import { applyGearIcons } from '../gear-icons';
import { applyQuiverIcon } from '../quiver-icon';
import { applyCurrencySymbols } from '../currency-symbols';
import { armMazeRace } from '../maze-field';
import { armMinigameTables } from '../minigames';
import { armMedallionGates } from '../medallion-gates';
import { armBushes } from '../bushes';
import { armMovedEntrances } from '../moved-entrances';
import { armPots } from '../pots';
import { armEnemies } from '../enemies';
import { armFlying } from '../flying';
import { armOneHit } from '../one-hit';
import { armOpenStart } from '../open-start';
import { armSellerPrices } from '../seller-prices';
import { armStartItems } from '../start-items';
import { armTelepathicHints } from '../telepathic-hints';
import { armTraps } from '../traps';
import { armTellers } from '../tellers';
import { buildPhysicalPlan, withForeignIcons, pondSessionOf, resolveLocalItemId, pondDemandSessionOf, wishPondSessionOf, minigameSessionOf, withRaceLuck, gbaValuesOf } from '@rotp/randomizer';
import { logPlanSummary } from './plan-summary-log';
import { startSessionReceiptTexts } from './receipt-text-refresh';
import { applyOverrides, pollEntriesOf } from './apply-overrides';
import {
  armCapacitySession, capacitySessionOf, disarmCapacitySession, primeCapacitySession,
} from './capacity-session';
import { armPondSession } from './arm-pond-session';
import { disarmPondSession } from './disarm-pond-session';
import { armItemBehavior, disarmItemBehavior, itemBehaviorOf } from './item-behavior-session';
import { allocateFireId, armFireReporting } from './override-fire-registry';
import { armSeedRiddles, holdSeedGba } from '../seed-gba';
import { holdSeedPalace } from '../seed-palace/hold-seed-palace';
import { seedRefusals, tellSeedNotArmed, tellSeedRefusals } from '../seed-refusals';
import { armSeedGoal } from '../seed-goal';
import { armUniversalKeys } from '../universal-keys';
import { startTelling } from '../told';
import { seedSecrets } from '../told/seed-secrets';
import { armWishPondSession } from './wish-pond-session';
import { armPondDemandSession } from './pond-demand-session';
import type { Placement, PhysicalPlan, SessionArmResult, SessionStartHooks } from '@rotp/randomizer';

const refuseSession = (plan: PhysicalPlan, tag: string): SessionArmResult => {
  log.randomizer(`${tag} Session refused: ${plan.errors.length} plan errors (see above)`, 'error');
  log.randomizer(`${tag} NO overrides were applied. The game is running UNRANDOMIZED: `
    + 'every location gives its vanilla item until the profile is recreated.', 'error');
  disarmPondSession();
  disarmCapacitySession();
  disarmItemBehavior();
  holdSeedPalace(false);
  holdSeedGba(null);
  tellSeedNotArmed();
  return { ok: false, plan };
};

const tellReceiptTexts = (isComposed: boolean, tag: string): void => {
  if (isComposed) log.randomizer(`${tag} Receipt text: contextual message lines composed and armed, following the tracker`);
  else log.randomizer(`${tag} Receipt text: session dialogue unavailable, baked class templates in use`, 'warn');
};

const armSessionFromPlacement = async (
  given: Placement, tag: string, hooks: SessionStartHooks,
): Promise<SessionArmResult> => {
  const placement = activeRace() === undefined ? given : withRaceLuck(given);
  const { stats } = placement;
  seedRefusals.begin();
  holdSeedPalace(placement.fourSwordPalace === true);
  holdSeedGba(gbaValuesOf(placement.gba));
  seedSecrets.areKept = placement.trackerTells !== undefined;
  const capacity = capacitySessionOf(stats.capacity, stats.capacityProgressive, stats.capacityBonus);
  primeCapacitySession(capacity);
  armItemBehavior(itemBehaviorOf(placement.stats), tag);
  const plan = withForeignIcons(buildPhysicalPlan(placement), hooks.foreignIconIdOf);
  logPlanSummary(plan, tag);
  if (plan.errors.length > 0) return refuseSession(plan, tag);
  const { foreignItemOf, shownPlayerOf, voice } = hooks;
  seedArenasNow.set(placement.bossArenas);
  const receiptTexts = startSessionReceiptTexts(plan, placement, tag, { foreignItemOf, shownPlayerOf, voice });
  const { messageIdOf } = receiptTexts;
  tellReceiptTexts(receiptTexts.composed, tag);
  armFluteDigSpot(placement.fluteDigSpot);
  armTelepathicHints(receiptTexts.hintMessages);
  armSeedGoal(placement.goal, receiptTexts.hintMessages);
  armMazeRace(placement);
  armMedallionGates(placement);
  armGroveGames(placement.groveGames);
  armSeedRiddles(placement.gba);
  armSellerPrices(placement.sellers);
  armTellers(placement, { foreignItemOf, shownPlayerOf, voice });
  armOpenStart(placement.openStart);
  armBushes(placement.bushes);
  armMovedEntrances(placement.entrances);
  armPots(placement.pots);
  armOneHit(placement.oneHit);
  armTraps(placement.traps);
  armEnemies(placement);
  armFlying(placement.flying);
  armReceiptGates();
  armDungeonItemGrants();
  armStartItems(placement);
  await armCapacitySession(capacity, tag, receiptTexts);
  await applyGearIcons(tag);
  await applyQuiverIcon(tag);
  await applyCurrencySymbols(tag);
  armPondSession(pondSessionOf(placement, receiptTexts.pondMessages), tag);
  armFireReporting(hooks.reporter);
  applyOverrides(plan, messageIdOf, tag);
  armUniversalKeys(placement.universalKeys);
  armWishPondSession(wishPondSessionOf(placement, plan, { messageIdOf, fireIdOf: allocateFireId, lines: receiptTexts.wishPondMessages }), tag);
  armPondDemandSession(pondDemandSessionOf(placement, resolveLocalItemId, receiptTexts.pondDemandMessagesOf), tag);
  armMinigameTables(minigameSessionOf(placement, plan, {
    messageIdOf, fireIdOf: allocateFireId, receiveIdOf: resolveLocalItemId, priceMessagesOf: receiptTexts.minigamePriceMessagesOf,
  }), tag);
  tellSeedRefusals(seedRefusals.end());
  startTelling(placement, receiptTexts.hintMessages);
  return { ok: true, plan, receiptTexts, messageIdOf, pollEntries: pollEntriesOf(plan, tag) };
};

export { armSessionFromPlacement };
