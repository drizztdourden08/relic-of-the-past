/* @layer shared-game @kind types */
type UIMode =
  | 'gameplay'
  | 'paused_menu'
  | 'text'
  | 'dungeon_map'
  | 'overworld_map'
  | 'flute_menu'
  | 'save_menu'
  | 'game_over'
  | 'save_and_quit'
  | 'triforce_room'
  | 'credits'
  | 'loading'
  | 'title';

interface HUDState {
  healthCurrent: number;
  healthCapacity: number;
  magicPower: number;
  halfMagic: boolean;
  magicLevel: number;
  rupees: number;
  rupeeTarget: number;
  bombs: number;
  arrows: number;
  keys: number;
  equippedY: number;
  equippedX: number;
  equippedL: number;
  equippedR: number;
  heartsFiller: number;
  magicFiller: number;
  bombFiller: number;
  arrowFiller: number;
  maxRupees: number;
  walletUpgrades: boolean;
  holding: boolean;
  maxBombs: number;
  maxArrows: number;
}

interface InventoryState {
  items: number[];
  bottles: number[];
  order: number[];
  shared: number;
}

interface EquipmentState {
  sword: number;
  swordAtSmiths: number;
  shield: number;
  armor: number;
  gloves: number;
  boots: number;
  flippers: number;
  moonPearl: number;
  abilityFlags: number;
  heartPieces: number;
}

interface DungeonProgressState {
  pendants: number;
  crystals: number;
  maps: number;
  compasses: number;
  bigKeys: number;
}

interface TextState {
  messageId: number;
  messagingModule: number;
  renderPhase: number;
  incrementalState: number;
  choice: number;
  waitTimer: number;
  isActive: boolean;
  itemHeldUp: boolean;
}

interface MapState {
  overworldMapState: number;
  dungeonFloor: number;
  dungeonIdx: number;
  dungeonInitState: number;
  palaceIndex: number;
  roomIndex: number;
  currentFloor: number;
  overworldScreenIndex: number;
  overworldAreaIndex: number;
  isIndoors: boolean;
  isDarkWorld: boolean;
  whichEntrance: number;
  doorArea: number;
  isLargeArea: boolean;
  linkLayer: number;
  linkX: number;
  linkY: number;
  linkFacing: number;
}

interface FloorIndicatorState {
  timer: number;
  floor: number;
  isVisible: boolean;
}

interface CountdownState {
  seconds: number;
  frames: number;
  isRunning: boolean;
}

interface SaveMenuState {
  cursorPosition: number;
  sourceModule: number;
  progressIndicator: number;
  fileNumber: number;
}

interface HostMenuState {
  holding: boolean;
  activeItem: number;
}

interface GameModeState {
  mainModule: number;
  subModule: number;
  subSubModule: number;
}

interface FourSwordState {
  isInside: boolean;
  parts: number;
  basket: number;
}

interface GoalProgressState {
  pieces: number;
  bosses: number;
  met: number;
  have: number;
  need: number;
}

interface GameUIState {
  mode: UIMode;
  gameMode: GameModeState;
  hud: HUDState;
  inventory: InventoryState;
  equipment: EquipmentState;
  dungeonProgress: DungeonProgressState;
  text: TextState;
  map: MapState;
  floorIndicator: FloorIndicatorState;
  countdown: CountdownState;
  saveMenu: SaveMenuState;
  hostMenu: HostMenuState;
  fourSword: FourSwordState;
  goal: GoalProgressState;
}

export type {
  CountdownState,
  DungeonProgressState,
  EquipmentState,
  FloorIndicatorState,
  FourSwordState,
  GameModeState,
  GameUIState,
  GoalProgressState,
  HostMenuState,
  HUDState,
  InventoryState,
  MapState,
  SaveMenuState,
  TextState,
  UIMode,
};
