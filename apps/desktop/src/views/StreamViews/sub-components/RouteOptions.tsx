/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { OptionGroup, OptionRow } from '@drizztdourden08/tessera/composites';
import { Box, Button, Stack, Text } from '@drizztdourden08/tessera/primitives';
import type { OptionValue } from '@rotp/stream-views';
import { useInputDisplay } from '@app/input-display';
import { optionTextKey } from '../behavior/option-text-key';
import { shownOptions } from '../behavior/shown-options';
import { useStreamLayouts } from '../behavior/useStreamLayouts';
import { OptionControl } from './OptionControl';
import type { RoutePartProps } from '../StreamViews.type';

const RouteOptions = ({ model, route }: RoutePartProps) => {
  const t = useT();
  const layouts = useStreamLayouts();
  const { pads } = useInputDisplay();
  const { options } = model.settings.routes[route.id];
  const save = (next: Record<string, OptionValue>) => model.changeRoute(route.id, { options: next });
  if (route.options.length === 0) return <Text variant="caption" tone="dim">{t('stream-views:options.none')}</Text>;

  return (
    <Stack gap="sm">
      <OptionGroup title={t('stream-views:options.title')}>
        {shownOptions(route, options).map((option) => {
          const value = options[option.key] ?? option.initial;
          const label = t(optionTextKey(option.key));
          return (
            <OptionRow
              key={option.key}
              label={label}
              description={option.key === 'scale' ? t('stream-views:option.scale.description') : undefined}
              changed={value !== option.initial}
              onReset={() => save({ ...options, [option.key]: option.initial })}
              control={(
                <OptionControl
                  option={option}
                  label={label}
                  value={value}
                  layouts={layouts}
                  pads={pads}
                  onChange={(next) => save({ ...options, [option.key]: next })}
                />
              )}
            />
          );
        })}
      </OptionGroup>
      <Box><Button variant="secondary" size="sm" onClick={() => save({})}>{t('stream-views:options.reset')}</Button></Box>
    </Stack>
  );
};

export { RouteOptions };
