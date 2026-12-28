/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { typeName } from '@app/hud-layout-editing/new-node';
import { nodeArtOf } from '@app/hud-layout-editing/node-art';
import { builtInNodeName } from '@app/hud-layout-editing/node-name';
import { ReferenceField } from './ReferenceField';
import type { LookReferenceProps } from './LookReference.type';

const LookReference = (props: LookReferenceProps) => {
  const { label, look, glyphPacks, onSelectNode } = props;
  const t = useT();
  const art = nodeArtOf(look, glyphPacks, t);
  const name = builtInNodeName(look.id, t) ?? art.name;

  return (
    <ReferenceField
      label={label}
      action="go"
      src={art.src}
      placeholder={art.icon}
      name={name}
      kind={typeName(t, art.kind)}
      onOpen={() => onSelectNode(look.id)}
      aria-label={t('hud-editor:repeat-content.go', { name })}
    />
  );
};

export { LookReference };
