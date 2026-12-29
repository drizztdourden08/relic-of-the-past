/* @layer renderer-lib @kind types */
import type { DungeonMap, DungeonMapKey, InteriorMaps, MapItems, MapSave, SpecialPlace, WorldMap, WorldMapKey } from '@rotp/game-data';
import type { MapDoorway, MapMark, MapPiece } from '@app/compounds/HudMap';

type MapPlace =
  | { kind: 'dungeon'; key: DungeonMapKey; room: number }
  | { kind: 'interior'; room: number }
  | { kind: 'outdoor'; key: WorldMapKey; special: SpecialPlace | null };

type MapFile =
  | { kind: 'dungeon'; map: DungeonMap }
  | { kind: 'interior'; map: InteriorMaps }
  | { kind: 'outdoor'; map: WorldMap };

type MapSignGroup = 'doors' | 'caves' | 'stairs' | 'chests';

interface MapFacts { save: MapSave; itemsOf: (palaceIndex: number) => MapItems }

interface MapScene { place: MapPlace; file: MapFile; facts: MapFacts; signs: ReadonlySet<MapSignGroup> }

interface MapAround { pieces: MapPiece[]; marks: MapMark[]; doors: MapDoorway[] }

interface CellPoint { x: number; y: number }

interface BossSpot { floor: number; corner: CellPoint; x: number; y: number }

interface Span { from: number; size: number }

export type { BossSpot, CellPoint, MapAround, MapFacts, MapFile, MapPlace, MapScene, MapSignGroup, Span };
