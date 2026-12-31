/* @layer packages @kind logic */
const CORE_HOOKS = ['frame', 'pad', 'hurt', 'fall', 'harm', 'drop', 'price', 'walk', 'music', 'magic', 'chest', 'sprite', 'saved', 'opened', 'song', 'sound', 'shop', 'talk', 'found'] as const;
const GAME_EVENTS = ['room', 'item', 'killed'] as const;
const RULE_HOOKS = [...CORE_HOOKS, ...GAME_EVENTS] as const;

export { CORE_HOOKS, GAME_EVENTS, RULE_HOOKS };
