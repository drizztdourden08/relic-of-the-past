/* @layer renderer-components @kind component */
import { Box, Field, SegmentedControl } from '@drizztdourden08/tessera/primitives';
import { HUD_TABLES } from '@rotp/hud';
import { withoutUnset } from '@app/hud-layout-editing/field-values';
import { ExpressionInput } from './ExpressionInput';
import { ReferenceField } from './ReferenceField';
import { SchemaFields } from './SchemaFields';
import { ValueField } from './ValueField';
import { typeName } from '@app/hud-layout-editing/new-node';
import { nodeArtOf } from '@app/hud-layout-editing/node-art';
import { builtInNodeName } from '@app/hud-layout-editing/node-name';
import { COUNT_STEP } from '../HudLayoutEditor.constants';
import { REPEAT_COUNT, REPEAT_LIST } from './RepeatContent.constants';
import type { RepeatContentProps } from './RepeatContent.type';
import { useT } from '@drizztdourden08/brock-react';

const RepeatContent = (props: RepeatContentProps) => {
  const t = useT();
  const { spec, onChange, scope, insideRepeat, glyphPacks, onSelectNode } = props;
  const child = nodeArtOf(spec.child, glyphPacks, t);
  const childName = builtInNodeName(spec.child.id, t) ?? child.name;
  const { list } = spec;

  return (
    <Box className="hud-inspect__group">
      <Field size="sm" label={t('hud-editor:repeat-content.label.by')} hint={t('hud-editor:repeat-content.hint.by')}>
        <SegmentedControl
          size="sm"
          aria-label={t('hud-editor:repeat-content.label.by')}
          value={list ? 'list' : 'count'}
          options={[
            { value: 'count', label: t('hud-editor:repeat-content.by.count') },
            { value: 'list', label: t('hud-editor:repeat-content.by.list') },
          ]}
          onChange={(by) => onChange(by === 'list'
            ? { list: REPEAT_LIST, count: undefined, item: undefined }
            : { list: undefined, count: REPEAT_COUNT })}
        />
      </Field>
      {list ? (
        <SchemaFields
          fields={HUD_TABLES.list}
          value={list}
          onPatch={(patch) => onChange({ list: withoutUnset({ ...list, ...patch }) })}
          scope={scope}
          insideRepeat
        />
      ) : (
        <>
          <ValueField
            label={t('hud-editor:repeat-content.label.count')} value={spec.count ?? REPEAT_COUNT}
            onChange={(count) => onChange({ count })} scope={scope} insideRepeat={insideRepeat}
            min={0} step={COUNT_STEP}
          />
          <Field size="sm" label={t('hud-editor:repeat-content.label.item')}>
            <ExpressionInput
              value={spec.item ?? 'index'}
              onChange={(item) => onChange({ item: item === 'index' ? undefined : item })}
              scope={scope} insideRepeat
              aria-label={t('hud-editor:repeat-content.aria.repeat-item-expression')}
            />
          </Field>
        </>
      )}
      <ReferenceField
        label={t('hud-editor:repeat-content.label.child')}
        action="go"
        src={child.src}
        placeholder={child.icon}
        name={childName}
        kind={typeName(t, child.kind)}
        onOpen={() => onSelectNode(spec.child.id)}
        aria-label={t('hud-editor:repeat-content.go', { name: childName })}
      />
    </Box>
  );
};

export { RepeatContent };
