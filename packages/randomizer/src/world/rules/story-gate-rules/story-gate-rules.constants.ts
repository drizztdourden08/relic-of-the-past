/* @layer shared-game @kind constants */
import { ITEM } from '../../item-ids';
import { STORY_EVENT } from '../../events/story-events.constants';
import { EASTERN_CLEARED } from '../../gate-events/gate-events.constants';
import { compileRule } from '../rule-eval';
import { TRUE, has, option, optionSwitch, when } from '../rule-node-build';
import { BARRIER_NODE } from './barrier-node.constants';
import { CRYSTALS_AND_SMITHS, ICE_AND_MIRE, PEDESTAL_NODE } from './story-gate-nodes.constants';
import { countGateNode } from './count-gate-node';

const pedestalRule = compileRule(PEDESTAL_NODE);

const sahasrahlaRule = compileRule(when(
  option('storyGates.sahasrahla', 'easternPalace'), has(EASTERN_CLEARED), has(ITEM.greenPendant),
));

const barrierRule = compileRule(BARRIER_NODE);

const bombShopRule = compileRule(optionSwitch('storyGates.bombShop', [
  ['iceAndMire', ICE_AND_MIRE],
  ['towerCount', countGateNode('tower')],
], CRYSTALS_AND_SMITHS));

const towerRule = compileRule(countGateNode('tower'));

const ganonRule = compileRule(countGateNode('ganon'));

const pyramidHoleRule = compileRule(optionSwitch('storyGates.pyramidHole', [
  ['open', TRUE],
  ['towerCount', countGateNode('tower')],
], has(STORY_EVENT.agahnim2Beaten)));

export {
  barrierRule, bombShopRule, ganonRule, pedestalRule, pyramidHoleRule, sahasrahlaRule, towerRule,
};
