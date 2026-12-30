/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Stack, Text } from '@drizztdourden08/tessera/primitives';
import { PictureCards } from '@app/compounds/PictureCards';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { useJapaneseGraphicsStore } from '@app/stores/japanese-graphics-store';
import { FileSelectLookPicture } from './FileSelectLookPicture';
import { FILE_SELECT_LOOKS } from './file-select-looks.constants';
import { KeyedControlRow } from '../KeyedControlRow';
import type { ControlContext } from '../settings-controls.type';

const FileSelectLookRow = (props: ControlContext) => {
  const { settings, onChange, disabled } = props;
  const t = useT();
  const layout = useHudLayoutStore((s) => s.layout);
  const hasJapanese = useJapaneseGraphicsStore((s) => s.available);
  const { hudMode, hudStyle, fileSelectLook } = settings;
  const cards = useMemo(() => FILE_SELECT_LOOKS.map((look) => ({
    value: look,
    label: t(`settings-hud:option.file-select-looks.${look}.label`),
    picture: <FileSelectLookPicture look={look} layout={layout} hudMode={hudMode} hudStyle={hudStyle} />,
    disabled: look === 'original-ja' && !hasJapanese,
  })), [hasJapanese, hudMode, hudStyle, layout, t]);
  const name = t(`settings-hud:option.file-select-looks.${fileSelectLook}.label`);
  return (
    <Stack gap="sm">
      <KeyedControlRow settingKey="fileSelectLook" input={{ kind: 'custom', control: <Text as="span">{name}</Text>, text: name }} disabled={disabled} />
      <PictureCards
        label={t('settings-hud:file-select-look.label')} cards={cards} chosen={fileSelectLook} disabled={disabled}
        onPick={(look) => onChange({ fileSelectLook: look })}
      />
    </Stack>
  );
};

export { FileSelectLookRow };
