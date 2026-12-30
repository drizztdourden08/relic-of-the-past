/* @layer shared-game @kind types */
type DungeonDoorId =
  | 'eastern' | 'desert-south' | 'desert-west' | 'desert-east' | 'desert-north' | 'hera' | 'castle-tower'
  | 'dark-palace' | 'swamp' | 'skull-front' | 'skull-middle-east' | 'skull-middle-west' | 'skull-back' | 'thieves' | 'ice' | 'mire'
  | 'turtle-front' | 'castle-south' | 'castle-west' | 'castle-east' | 'sanctuary' | 'tower';

type CaveDoorId =
  | 'lost-woods-gamble' | 'snitch-lady-east' | 'snitch-lady-west' | 'sick-kids-house' | 'tavern-front'
  | 'bush-covered-house' | 'sahasrahlas-hut' | 'library' | 'light-world-bomb-hut' | 'chicken-house'
  | 'aginahs-cave' | 'dam' | 'hookshot-fairy' | 'mimic-cave' | 'cave-45'
  | 'graveyard-cave' | 'long-fairy-cave' | 'good-bee-cave' | 'kings-grave' | 'blinds-hideout'
  | 'lumberjack-house' | 'kakariko-gamble-game' | 'mini-moldorm-cave' | '50-rupee-cave' | 'bonk-rock-cave'
  | '20-rupee-cave' | 'checkerboard-cave' | 'ice-rod-cave' | 'fortune-teller-light' | 'lake-hylia-fortune-teller'
  | 'lake-hylia-fairy' | 'light-hype-fairy' | 'desert-fairy' | 'bonk-fairy-light' | 'hype-cave'
  | 'chest-game' | 'brewery' | 'c-shaped-house' | 'archery-game' | 'dark-sanctuary-hint'
  | 'mire-shed' | 'dark-desert-hint' | 'palace-of-darkness-hint' | 'east-dark-world-hint' | 'dark-lake-hylia-ledge-hint'
  | 'dark-lake-hylia-ledge-spike-cave' | 'spike-cave' | 'dark-world-hammer-peg-cave' | 'fortune-teller-dark' | 'dark-lake-hylia-fairy'
  | 'dark-lake-hylia-ledge-fairy' | 'dark-desert-fairy' | 'dark-death-mountain-fairy' | 'bonk-fairy-dark';

type ShopDoorId =
  | 'kakariko-shop' | 'lake-hylia-shop' | 'capacity-upgrade' | 'waterfall-of-wishing' | 'dark-death-mountain-shop'
  | 'village-of-outcasts-shop' | 'dark-lumberjack-shop' | 'dark-potion-shop' | 'dark-lake-hylia-shop' | 'red-shield-shop'
  | 'pyramid-fairy';

type PassageDoorId =
  | 'elder-west' | 'elder-east' | 'brothers-west' | 'brothers-east' | 'return-west' | 'return-east'
  | 'spectacle-bottom' | 'spectacle-top' | 'spectacle-peak' | 'spiral-bottom' | 'spiral-top' | 'ascension-bottom'
  | 'ascension-top' | 'paradox-bottom' | 'paradox-middle' | 'paradox-top' | 'bumper-bottom' | 'bumper-top'
  | 'superbunny-bottom' | 'superbunny-top' | 'hookshot-front' | 'hookshot-back';

type EntranceId = DungeonDoorId | CaveDoorId | ShopDoorId | PassageDoorId;

export type { EntranceId };
