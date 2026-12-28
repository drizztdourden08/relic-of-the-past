/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { CopyValue } from '@drizztdourden08/tessera/composites';
import { Stack, Text } from '@drizztdourden08/tessera/primitives';
import type { RouteAddressesProps } from '../StreamViews.type';
import { useRouteSize } from '../behavior/useRouteSize';

const RouteAddresses = ({ route, links }: RouteAddressesProps) => {
  const t = useT();
  const { width, height } = useRouteSize(route);
  if (links.local === null) return <Text variant="caption" tone="dim">{t('stream-views:address.none')}</Text>;

  return (
    <Stack gap="sm">
      <Stack gap="2xs">
        <Text variant="label">{t('stream-views:address.label')}</Text>
        <CopyValue label={t('stream-views:address.copy')} value={links.local} mono truncate="middle" />
      </Stack>
      {links.network.map((link) => (
        <Stack key={link.text} gap="2xs">
          <Text variant="label">{t('stream-views:address.other')}</Text>
          <CopyValue label={t('stream-views:address.other-copy')} value={link.shown} text={link.text} mono truncate="middle" />
          {link.refused && <Text variant="caption" tone="danger">{t('stream-views:address.refused')}</Text>}
        </Stack>
      ))}
      <Stack gap="2xs">
        <Text variant="label">{t('stream-views:size.label')}</Text>
        <CopyValue label={t('stream-views:size.copy')} value={t('stream-views:size.value', { width, height })} text={`${width} x ${height}`} />
      </Stack>
      <Text variant="caption" tone="dim">{t('stream-views:help')}</Text>
    </Stack>
  );
};

export { RouteAddresses };
