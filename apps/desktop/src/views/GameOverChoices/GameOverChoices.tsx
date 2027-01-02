/* @layer renderer-hud @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { wasmFileSelectPoint, wasmFileSelectPress } from '@rotp/game-core';
import { Box, Button, Text } from '@drizztdourden08/tessera/primitives';
import { ValueBox } from '@app/primitives/ValueBox';
import { useGameUIStore } from '@app/stores/game-ui-store';
import type { HudLayout } from '@rotp/hud';
import { deathColors } from './behavior/death-colors';
import { DEATH_CHOICES, DEATH_STAGES } from './GameOverChoices.constants';
import './GameOverChoices.css';

const GameOverChoices = ({ layout }: { layout: HudLayout }) => {
  const t = useT();
  const stage = useGameUIStore(s => s.gameMode.subModule);
  const selected = useGameUIStore(s => s.gameMode.subSubModule);
  if (stage < DEATH_STAGES.first || stage > DEATH_STAGES.asks) return null;
  return (
    <ValueBox as="section" className="death-choices" data-look={layout.id} values={deathColors(layout)} aria-labelledby="death-title">
      <Text as="h1" id="death-title">{t('hud:death.title')}</Text>
      {stage === DEATH_STAGES.asks && <Box className="death-choices__list">{DEATH_CHOICES.map((choice, index) => (
        <Button variant="ghost" key={choice} aria-current={selected === index}
          onClick={() => { if (wasmFileSelectPoint(index)) wasmFileSelectPress(); }}>
          {t(`hud:${choice}`)}
        </Button>
      ))}</Box>}
    </ValueBox>
  );
};

export { GameOverChoices };
