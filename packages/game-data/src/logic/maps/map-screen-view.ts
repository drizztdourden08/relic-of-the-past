/* @layer shared-game @kind logic */
import type { OutdoorMapScreen } from '../../data';
import { isRevealed } from './is-revealed';
import type { MapSave } from './map-save.type';
import type { MapScreenView } from './map-view.type';
import { revealedRows } from './revealed-rows';

const mapScreenView = (id: number, screen: OutdoorMapScreen, save: MapSave): MapScreenView => ({
  visited: save.isScreenVisited(id),
  rows: revealedRows(screen.rows, screen.hidden, save),
  entrances: screen.entrances.filter(({ shows }) => isRevealed(shows, save)),
  holes: screen.holes.filter(({ shows }) => isRevealed(shows, save)),
  whirlpools: screen.whirlpools ?? [],
});

export { mapScreenView };
