/* @layer renderer-app @kind constants */
const FLUTE = { item: 'flute', slot: 13 } as const;
const FLUTE_RAM = 0xf34c;
const FLUTE_ASLEEP = 2;
const WEATHERVANE = { area: 0x18, left: 0x1cf, right: 0x230, top: 0x760, bottom: 0x7e0 } as const;

const BIRD_EFFECT = 0x27;
const MAP_STATE_RAM = 0x200;
const MAP_PICKED_STATE = 6;

const Y_ITEM_RAM = 0x3a;
const Y_ITEM_BUSY = 0x40;
const FLUTE_FRAMES = 140;

const LANDINGS = 9;
const NINTH = LANDINGS;
const CHOOSING: ReadonlySet<string> = new Set(['map-opens', 'map']);
const WORLD_OPTIONS = [{ value: 'light', label: 'light world' }, { value: 'dark', label: 'dark world' }] as const;
const PRESS_FRAMES = 2;
const PICK_TAPS = 30;
const PICK_MOVES = 40;
const STEP_FRAMES = 2;
const SOUND_FRAMES = 24;
const MAP_WAIT_FRAMES = 700;
const LAND_WAIT_FRAMES = 1200;
const SETTLE_FRAMES = 4;

const WRONG_LANDING = `landing is a number from 1 to ${LANDINGS}, as the bird map shows them`;
const INDOORS = 'Link is indoors, where the bird does not come: go outside first';
const DARK_WORLD = 'the bird does not come in the dark world: go to the light world first';
const NOT_OFFERED = 'the bird does not land there from here in this seed';
const NINTH_SHUT = 'the bird knows place 9 only with the option Ninth landing place, once Turtle Rock is open, and not in a seed '
  + 'with flight rules of its own';
const SPECIAL_AREA = 'the bird does not come to this area: walk back to a normal light world screen first';
const NO_FLUTE = 'Link does not have the flute';
const HANDS_FULL = 'Link carries something: use rotp_action throw first';
const BUNNY = 'Link is a bunny and cannot play the flute';
const AT_WEATHERVANE = 'the flute has not woken the bird yet, and Link stands at the weathervane: rotp_use_item flute here wakes it, '
  + 'then call again';
const NOT_ACTIVE = 'the flute is not active yet, so no bird came: play it with rotp_use_item flute beside the weathervane of Kakariko, '
  + 'near 512,1912, then call again';
const NO_BIRD = 'the flute was played and no bird came: Link may stand where he cannot play, so move a step and call again';
const LOST = 'the flight did not end as expected: read rotp_game_state';
const FLY_ON = 'the time of one call was over during the flight: call again with the same landing, and the flight goes on';


export {
  AT_WEATHERVANE, BIRD_EFFECT, BUNNY, CHOOSING, DARK_WORLD, FLUTE, FLUTE_ASLEEP, FLUTE_FRAMES, FLUTE_RAM, FLY_ON, HANDS_FULL, INDOORS,
  LAND_WAIT_FRAMES, LANDINGS, LOST, MAP_PICKED_STATE, MAP_STATE_RAM, MAP_WAIT_FRAMES, NINTH, NINTH_SHUT, NO_BIRD, NO_FLUTE, NOT_ACTIVE, NOT_OFFERED,
  PICK_MOVES, PICK_TAPS, PRESS_FRAMES, SETTLE_FRAMES, SOUND_FRAMES, SPECIAL_AREA, STEP_FRAMES, WEATHERVANE,
  WORLD_OPTIONS, WRONG_LANDING, Y_ITEM_BUSY, Y_ITEM_RAM,
};
