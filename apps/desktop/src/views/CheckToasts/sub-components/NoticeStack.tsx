/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { HudNotice } from '@app/compounds/HudNotice';
import { HudNoticeStack } from '@app/primitives/HudNoticeStack';
import { PlayAreaNotice } from './PlayAreaNotice';
import type { NoticeStackProps } from './NoticeStack.type';
import type { PlayAreaNoticeItem } from './PlayAreaNotice.type';

const NoticeStack = ({ skin, notices, stay, onDismiss }: NoticeStackProps) => {
  const { design, streamer, scale, spritesBase, words } = skin;
  const items: PlayAreaNoticeItem[] = useMemo(() => notices.slice(0, design.place.max).map(({ id, values }) => ({
    id,
    label: values.title,
    content: (
      <HudNotice
        design={design} values={values} timing={design.timing}
        scale={scale} spritesBase={spritesBase} streamer={streamer} words={words}
      />
    ),
  })), [notices, design, streamer, scale, spritesBase, words]);
  if (!items.length) return null;

  return (
    <HudNoticeStack place={design.place} scale={scale}>
      {items.map((item) => (
        <PlayAreaNotice key={item.id} item={item} bare duration={stay} onDismiss={onDismiss} />
      ))}
    </HudNoticeStack>
  );
};

export { NoticeStack };
