/* @layer shared-game @kind logic */
import { isFourSwordReceiveId } from '../four-sword-receive-id';
import { isNativeReceiveId } from '../native-receive-id';
import { isProgressiveReceiveId } from '../progressive-receive-id';
import { isPrizeReceiveId } from '../prize-receive-id';
import { isDungeonItemReceiveId } from '../dungeon-item-receive-id';
import { isKeyBundleReceiveId } from '../key-bundles';
import { TRIFORCE_PIECE_RECEIVE_ID } from '../triforce-piece';
import { SWORD_TECHNIQUE_RECEIVE_ID } from '../sword-technique';
import { isTrapReceiveId } from '../traps';
import { isUpgradeReceiveId } from './is-upgrade-receive-id';

const isGrantableReceiveId = (id: number): boolean =>
  isNativeReceiveId(id) || isUpgradeReceiveId(id) || isProgressiveReceiveId(id)
  || isPrizeReceiveId(id) || isDungeonItemReceiveId(id) || isKeyBundleReceiveId(id) || isFourSwordReceiveId(id)
  || id === TRIFORCE_PIECE_RECEIVE_ID || id === SWORD_TECHNIQUE_RECEIVE_ID || isTrapReceiveId(id);

export { isGrantableReceiveId };
