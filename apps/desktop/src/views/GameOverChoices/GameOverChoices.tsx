/* @layer renderer-hud @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { wasmFileSelectPoint, wasmFileSelectPress } from '@rotp/game-core';
import { Box, Button, Text } from '@drizztdourden08/tessera/primitives';
import { ValueBox } from '@app/primitives/ValueBox';
import { useGameUIStore } from '@app/stores/game-ui-store';
import type { HudLayout } from '@rotp/hud';
import './GameOverChoices.css';

const choices = ['death.save-continue', 'schema.action.save-quit', 'death.continue'] as const;

const GameOverChoices = ({ layout }: { layout: HudLayout }) => {
  const t = useT();
  const stage = useGameUIStore(s => s.gameMode.subModule);
  const selected = useGameUIStore(s => s.gameMode.subSubModule);
  if (stage < 7 || stage > 9) return null;
  const palette = layout.palette ?? {};
  const style = {
    '--death-accent': palette.accent ?? palette.cream ?? palette.focus,
    '--death-panel': palette['ink-deep'] ?? palette['well-low'] ?? palette.card,
    '--death-rim': palette['card-rim'] ?? palette.line,
    '--death-picked': palette['accent-back'] ?? palette.cream ?? palette.panel,
    '--death-on-paper': palette.ink,
    '--death-text': palette.cream ?? palette.text ?? palette.ink,
  };
  return (
    <ValueBox as="section" className="death-choices" data-look={layout.id} values={style} aria-labelledby="death-title">
      <Text as="h1" id="death-title">{t('hud:death.title')}</Text>
      {stage === 9 && <Box className="death-choices__list">{choices.map((choice, index) => (
        <Button variant="ghost" key={choice} aria-current={selected === index}
          onClick={() => { if (wasmFileSelectPoint(index)) wasmFileSelectPress(); }}>
          {t(`hud:${choice}`)}
        </Button>
      ))}</Box>}
    </ValueBox>
  );
};

export { GameOverChoices };
