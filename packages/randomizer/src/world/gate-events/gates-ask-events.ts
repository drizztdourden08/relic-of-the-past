/* @layer shared-game @kind logic */
import type { StoryGateSetting } from '../story-gates/story-gate.type';

const gatesAskEvents = (gates: StoryGateSetting | undefined): boolean => {
  if (gates === undefined) return false;
  const { pedestal, sahasrahla, barrier, bombShop, tower, ganon } = gates;
  return pedestal === 'lightWorldDungeons' || pedestal === 'anyThreeDungeons' || sahasrahla === 'easternPalace'
    || barrier === 'pedestal' || barrier === 'lightWorldDungeons' || bombShop === 'iceAndMire'
    || [tower, ganon].some(({ kind }) => kind === 'darkWorldDungeons');
};

export { gatesAskEvents };
