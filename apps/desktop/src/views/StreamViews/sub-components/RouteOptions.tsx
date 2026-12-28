/* @layer renderer-components @kind component */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import { useT } from '@drizztdourden08/brock-react';
import { OptionGroup, OptionRow } from '@drizztdourden08/tessera/composites';
import { Box, Button, Stack, Text } from '@drizztdourden08/tessera/primitives';
import type { OptionValue } from '@rotp/stream-views';
import { useStreamLayouts } from '../behavior/useStreamLayouts';
import { OptionControl } from './OptionControl';
import type { RoutePartProps } from '../StreamViews.type';

const RouteOptions = ({ model, route }: RoutePartProps) => {
  const t = useT();
  const layouts = useStreamLayouts();
  const { options } = model.settings.routes[route.id];
  const save = (next: Record<string, OptionValue>) => model.changeRoute(route.id, { options: next });
  if (route.options.length === 0) return <Text variant="caption" tone="dim">{t('stream-views:options.none')}</Text>;

  return (
    <Stack gap="sm">
      <OptionGroup title={t('stream-views:options.title')}>
        {route.options.map((option) => {
          const value = options[option.key] ?? option.initial;
          const label = t(`stream-views:option.${option.key}` as MessageKey);
          return (
            <OptionRow
              key={option.key}
              label={label}
              description={option.key === 'scale' ? t('stream-views:option.scale.description') : undefined}
              changed={value !== option.initial}
              onReset={() => save({ ...options, [option.key]: option.initial })}
              control={<OptionControl option={option} label={label} value={value} layouts={layouts} onChange={(next) => save({ ...options, [option.key]: next })} />}
            />
          );
        })}
      </OptionGroup>
      <Box><Button variant="secondary" size="sm" onClick={() => save({})}>{t('stream-views:options.reset')}</Button></Box>
    </Stack>
  );
};

export { RouteOptions };
