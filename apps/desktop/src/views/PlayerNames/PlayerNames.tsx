/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { usePlayerNamesStore } from '@app/stores/player-names-store';
import { useNamePlaces } from './behavior/useNamePlaces';
import type { PlayerNamesProps } from './PlayerNames.type';
import './PlayerNames.css';

const PlayerNames = ({ width, height }: PlayerNamesProps) => {
  const isShown = usePlayerNamesStore((s) => s.isShown);
  const names = usePlayerNamesStore((s) => s.names);
  const count = isShown ? names.length : 0;
  const layerRef = useNamePlaces({ width, height }, count);

  if (count === 0) return null;
  return (
    <Box className="player-names" ref={layerRef} style={{ width, height }}>
      {names.map(({ id, name, isBusy }) => (
        <Box key={id} className="player-names__tag" data-player={id} data-busy={isBusy} hidden>
          <Text className="player-names__name">{name}</Text>
        </Box>
      ))}
    </Box>
  );
};

export { PlayerNames };
