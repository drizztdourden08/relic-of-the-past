/* @layer shared-game @kind constants */
import { helperRule } from '../combinators';

const hasSword = helperRule('hasSword');
const hasBeamSword = helperRule('hasBeamSword');
const hasMeleeWeapon = helperRule('hasMeleeWeapon');
const canLiftRocks = helperRule('canLiftRocks');
const canLiftHeavyRocks = helperRule('canLiftHeavyRocks');
const hasFireSource = helperRule('hasFireSource');
const canMeltThings = helperRule('canMeltThings');
const canBombOrBonk = helperRule('canBombOrBonk');
const canActivateCrystalSwitch = helperRule('canActivateCrystalSwitch');
const canGetGoodBee = helperRule('canGetGoodBee');
const canRetrieveTablet = helperRule('canRetrieveTablet');

export {
  canActivateCrystalSwitch, canBombOrBonk, canGetGoodBee, canLiftHeavyRocks, canLiftRocks, canMeltThings,
  canRetrieveTablet, hasBeamSword, hasFireSource, hasMeleeWeapon, hasSword,
};
