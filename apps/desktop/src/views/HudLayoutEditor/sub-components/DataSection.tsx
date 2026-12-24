/* @layer renderer-components @kind component */
import { resolveValue } from '@rotp/hud';
import { Box, EmptyState, Field, Flex, Icon, Text } from '@drizztdourden08/tessera/primitives';
import { collectBoundValues } from '@app/hud-layout-editing/bound-values';
import { shortNumber } from '@app/hud-layout-editing/short-number';
import { DataVariables } from './DataVariables';
import type { DataSectionProps } from './DataSection.type';
import { useT } from '@drizztdourden08/brock-react';

const DataSection = (props: DataSectionProps) => {
  const t = useT();
  const { node, scope } = props;
  const bound = collectBoundValues(node);

  return (
    <Box className="hud-inspect__group">
      {bound.length === 0 && <EmptyState size="sm" message={t('hud-editor:data-section.message.nothing-on-this-node-is')} />}
      {bound.map(({ path, expr }) => (
        <Field key={path} size="sm" label={path} className="hud-data-row">
          <Flex direction="column" gap="2xs">
            <Text className="hud-data-row__expr">{expr}</Text>
            <Text className="hud-expr__live">
              <Icon name="arrow-right" size={12} aria-hidden /> {shortNumber(resolveValue({ from: 'data', expr }, scope))}
            </Text>
          </Flex>
        </Field>
      ))}
      <DataVariables scope={scope} />
    </Box>
  );
};

export { DataSection };
