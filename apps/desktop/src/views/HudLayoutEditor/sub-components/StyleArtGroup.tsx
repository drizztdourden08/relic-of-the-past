/* @layer renderer-components @kind component */
import { HUD_TABLES } from '@rotp/hud';
import { useT } from '@drizztdourden08/brock-react';
import { withoutUnset } from '@app/hud-layout-editing/field-values';
import { spriteLabel } from '@app/hud-layout-editing/node-art';
import { SchemaFields } from './SchemaFields';
import { STYLE_ART } from './StyleArtGroup.constants';
import { SubsectionGroup } from './SubsectionGroup';
import type { StyleArtGroupProps } from './StyleGroup.type';

const StyleArtGroup = (props: StyleArtGroupProps) => {
  const t = useT();
  const { part, style, setStyle, open, onToggle, onEnable, scope, insideRepeat } = props;
  const { table, title, first } = STYLE_ART[part];
  const look = style[part];

  return (
    <SubsectionGroup
      title={t(title)}
      summary={look ? spriteLabel(look.file) : t('hud-editing:summary.off')}
      open={open}
      onToggle={onToggle}
      enabled={look !== undefined}
      onEnabledChange={(on) => onEnable(on, { [part]: on ? first : undefined })}
    >
      {look && (
        <SchemaFields
          fields={HUD_TABLES[table]}
          value={look}
          onPatch={(patch) => setStyle({ [part]: withoutUnset({ ...look, ...patch }) })}
          scope={scope}
          insideRepeat={insideRepeat}
        />
      )}
    </SubsectionGroup>
  );
};

export { StyleArtGroup };
