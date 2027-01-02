/* @layer packages @kind constants */
const RULE_CALL_NAMES = [
  'game.inPlay', 'game.free', 'game.indoors', 'game.room', 'game.area', 'game.x', 'game.y', 'game.health', 'game.maxHealth', 'game.rupees',
  'game.heal', 'game.give', 'game.say', 'game.line', 'game.spawn', 'game.openDoor', 'game.enter', 'game.place', 'game.nameOf', 'game.nameAt', 'game.remove', 'game.itemOf', 'game.isIn', 'ram.read', 'ram.write', 'ram.bytes', 'random', 'tell', 'memory', 'settings',
] as const;

export { RULE_CALL_NAMES };
