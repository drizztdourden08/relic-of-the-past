/* @layer renderer-components @kind component */
import { AboutPanel, useAboutInfo, useBrock, useT, useText } from '@drizztdourden08/brock-react';
import { CopyValue, InfoScreen } from '@drizztdourden08/tessera/composites';
import { buildStateText, useBuildInfo } from '@app/build-code';
import { LEGAL_TEXT } from '@app/legal.constants';
import type { AboutScreenProps } from './AboutScreen.type';

const AboutScreen = ({ onClose }: AboutScreenProps) => {
  const t = useT();
  const text = useText();
  const { product } = useBrock();
  const { rows, copyText } = useAboutInfo();
  const info = useBuildInfo();
  const { name, icons } = product;
  const { code = null, hash = null } = info ?? {};
  const buildRows = info === null ? [] : [{ label: t('build-code:build'), value: buildStateText(info, t) }];
  const codeRows = code === null || hash === null
    ? []
    : [{ label: t('build-code:code'), value: <CopyValue value={code} text={hash} copyLabel={t('build-code:copy')} mono /> }];

  return (
    <InfoScreen title={t('brock-app:screens.about')} onClose={onClose} footer={text(LEGAL_TEXT)}>
      <AboutPanel
        title={name}
        brand="rotp"
        rim={icons.rim}
        wordmark={icons.wordmark?.src}
        wordmarkRendering={icons.wordmark?.rendering}
        rows={[...rows, ...buildRows, ...codeRows]}
        copyText={copyText}
        legal={codeRows.length > 0 ? t('build-code:note') : undefined}
      />
    </InfoScreen>
  );
};

export { AboutScreen };
