/* @layer renderer-components @kind component */
import { useCallback, useMemo, useRef } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Button, Field, FileInput, Flex, Icon, Select } from '@drizztdourden08/tessera/primitives';
import { useModsStore } from '@app/stores/mods-store';
import type { PackSourceProps } from '../ModPack.type';

const PackSource = (props: PackSourceProps) => {
  const { chosen, onMod, onFolder } = props;
  const t = useT();
  const found = useModsStore((state) => state.found);
  const input = useRef<HTMLInputElement | null>(null);
  const options = useMemo(() => found.map((one) => ({ value: one.id, label: one.ok ? one.mod.manifest.name : one.id })), [found]);

  const asFolder = useCallback((element: HTMLInputElement | null) => {
    element?.setAttribute('webkitdirectory', '');
    input.current = element;
  }, []);

  return (
    <Flex gap="md" align="end" wrap>
      <Field label={t('mods-pack:source')} width="md">
        <Select options={options} value={options.some(({ value }) => value === chosen) ? chosen : ''} placeholder={chosen === '' ? t('mods-pack:source.none') : chosen} onChange={onMod} />
      </Field>
      <Button variant="secondary" icon={<Icon name="folder-open" />} onClick={() => input.current?.click()}>{t('mods-pack:folder')}</Button>
      <FileInput ref={asFolder} multiple onFiles={onFolder} />
    </Flex>
  );
};

export { PackSource };
