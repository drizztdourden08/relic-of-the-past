/* @layer renderer-app @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Card, Flex } from '@drizztdourden08/tessera/primitives';
import { GROUP_PRESET_IDS } from '@rotp/input-mapping';
import { emitName } from '@app/input/emit-name';
import { ALL_EMITS } from '../../TouchLayoutEditor.constants';
import { GROUP_NAMES } from './TouchAddCard.constants';
import './TouchAddCard.css';
import type { TouchAddCardProps } from './TouchAddCard.type';

const TouchAddCard = ({ onPick, onPickGroup }: TouchAddCardProps) => {
  const t = useT();
  return (
    <Card className="touch-add-card" onPointerDown={(event) => event.stopPropagation()}>
      <Flex direction="column" gap="sm">
        <Flex gap="xs" wrap>
          {GROUP_PRESET_IDS.map((presetId) => (
            <Button key={presetId} size="sm" variant="primary" onClick={() => onPickGroup(presetId)}>
              {t(GROUP_NAMES[presetId])}
            </Button>
          ))}
        </Flex>
        <Flex gap="xs" wrap>
          {ALL_EMITS.map((emit) => (
            <Button key={emit} size="sm" variant="secondary" onClick={() => onPick(emit)}>
              {emitName(emit, t)}
            </Button>
          ))}
        </Flex>
      </Flex>
    </Card>
  );
};

export { TouchAddCard };
