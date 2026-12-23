/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { elementKindOf } from '@rotp/hud';
import { useText } from '@drizztdourden08/brock-react';
import { withoutUnset } from '@app/hud-layout-editing/field-values';
import { ReadOnlyContent } from './ReadOnlyContent';
import { SchemaFields } from './SchemaFields';
import { ELEMENT_CONTENT, SHOWN_BY_HAND } from './ContentSection.constants';
import type { ContentSectionProps, ElementContent, ElementContentProps } from './ContentSection.type';

const ContentSection = (props: ContentSectionProps) => {
  const text = useText();
  const { node, onPatch, ...surroundings } = props;
  const { element } = node;
  const { scope, insideRepeat } = surroundings;
  const kind = elementKindOf(element.type);
  const byHand = SHOWN_BY_HAND[element.type] ?? [];
  const fields = (kind?.fields ?? []).filter((field) => field.type !== 'custom' && !byHand.includes(field.name));
  const setElement: ElementContentProps['onChange'] = (patch) =>
    onPatch({ element: withoutUnset({ ...element, ...patch }) });
  const Content = ELEMENT_CONTENT[element.type] as ElementContent | undefined;

  if (!Content && !kind) return <ReadOnlyContent spec={element} />;
  return (
    <Box className="hud-inspect__group">
      {kind?.note && <Text className="hud-editor__hint">{text(kind.note)}</Text>}
      {Content && <Content spec={element} onChange={setElement} {...surroundings} />}
      {fields.length > 0 && (
        <SchemaFields
          fields={fields}
          value={element}
          onPatch={(patch) => onPatch({ element: withoutUnset({ ...element, ...patch }) })}
          scope={scope}
          insideRepeat={insideRepeat}
        />
      )}
    </Box>
  );
};

export { ContentSection };
