/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Callout, Flex, Stack, Text } from '@drizztdourden08/tessera/primitives';
import type { PackageClashesProps } from './PackageClashes.type';

const PackageClashes = ({ clashes, nameOf, packNameOf, onKeep }: PackageClashesProps) => {
  const t = useT();

  return (
    <Stack gap="sm">
      {clashes.map((clash) => (
        <Callout
          key={clash.target}
          tone="warning"
          title={t('views-sprite-studio:package.clash', { name: nameOf(clash.target), count: clash.packIds.length })}
        >
          <Stack gap="sm">
            <Text variant="caption">{t('views-sprite-studio:package.clashAsk')}</Text>
            <Flex gap="sm" wrap>
              {clash.packIds.map((packId) => (
                <Button key={packId} size="sm" variant="secondary" onClick={() => onKeep(clash.target, packId)}>
                  {t('views-sprite-studio:package.keep', { pack: packNameOf(packId) })}
                </Button>
              ))}
            </Flex>
          </Stack>
        </Callout>
      ))}
    </Stack>
  );
};

export { PackageClashes };
