/* @layer renderer-widgets @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { useEffect, useReducer } from 'react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import type { CheatCategory } from '@app/game';
import { onCheatRulesRestored } from '@rotp/game-core';
import type { CheatTabProps } from '../../CheatsWidget.type';
import { ACTION_TILES, PALACE_TILE, RULE_TILES, RUNG_TILES } from './RulesTab.constants';
import { RuleTile } from './sub-components/RuleTile';
import { RungTile } from './sub-components/RungTile';
import { ActionTile } from './sub-components/ActionTile';
import { usePalaceGate } from './behavior/usePalaceGate';
import './RulesTab.css';

const bump = (tick: number): number => tick + 1;

const RulesTab = (props: CheatTabProps) => {
  const { gates } = props;
  const t = useT();
  const [, rerender] = useReducer(bump, 0);
  const palace = usePalaceGate();
  useEffect(() => onCheatRulesRestored(rerender), []);
  const reasonFor = (category: CheatCategory): string | undefined =>
    (gates.allowed[category] ? undefined : gates.reason(category));

  return (
    <Box className="cheats-rules">
      <Text as="h3" className="cheats-section__title">{t('views-cheats:rules.states')}</Text>
      <Box className="cheats-rules__grid">
        {RULE_TILES.map((spec) => (
          <RuleTile
            key={spec.id}
            spec={spec}
            checked={spec.read()}
            reason={reasonFor(spec.category)}
            onChange={(on) => { spec.write(on); rerender(); }}
          />
        ))}
        <RuleTile
          spec={PALACE_TILE}
          checked={palace.open}
          reason={reasonFor(PALACE_TILE.category) ?? palace.reason}
          onChange={palace.set}
        />
      </Box>

      <Text as="h3" className="cheats-section__title">{t('views-cheats:rules.combat')}</Text>
      <Box className="cheats-rules__ladders">
        {RUNG_TILES.map((spec) => (
          <RungTile
            key={spec.id}
            spec={spec}
            value={spec.read()}
            reason={reasonFor(spec.category)}
            onChange={(value) => { spec.write(value); rerender(); }}
          />
        ))}
      </Box>

      <Text as="h3" className="cheats-section__title">{t('views-cheats:rules.actions')}</Text>
      <Box className="cheats-rules__grid">
        {ACTION_TILES.map((spec) => (
          <ActionTile key={spec.id} spec={spec} reason={reasonFor(spec.category)} />
        ))}
      </Box>
    </Box>
  );
};

export { RulesTab };
