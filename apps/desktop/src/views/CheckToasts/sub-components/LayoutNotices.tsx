/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import type { HudNoticeValues } from '@rotp/hud';
import { HudNotice } from '@app/compounds/HudNotice';
import { HudNoticeStack } from '@app/primitives/HudNoticeStack';
import { checkNoticeValues } from '../behavior/check-notice-values';
import { onlineNoticeValues } from '../behavior/online-notice-values';
import { PlayAreaNotice } from './PlayAreaNotice';
import type { LayoutNoticesProps } from './LayoutNotices.type';
import type { PlayAreaNoticeItem } from './PlayAreaNotice.type';

const LayoutNotices = ({ skin, checks, notices, run, onDismiss }: LayoutNoticesProps) => {
  const { design, streamer, scale, spritesBase, words } = skin;
  const items: PlayAreaNoticeItem[] = useMemo(() => {
    const drawn = (id: string, values: HudNoticeValues): PlayAreaNoticeItem => ({
      id,
      label: values.title,
      content: (
        <HudNotice
          design={design} values={values} timing={design.timing}
          scale={scale} spritesBase={spritesBase} streamer={streamer} words={words}
        />
      ),
    });
    const found = checks.filter(({ check }) => !check.statusOnly);
    return [
      ...found.map((entry) => drawn(entry.id, checkNoticeValues(entry, run))),
      ...notices.map(({ id, notice }) => drawn(id, onlineNoticeValues(notice))),
    ].slice(0, design.place.max);
  }, [checks, notices, run, design, streamer, scale, spritesBase, words]);
  if (!items.length) return null;

  return (
    <HudNoticeStack place={design.place} scale={scale}>
      {items.map((item) => (
        <PlayAreaNotice key={item.id} item={item} bare duration={design.timing.stay} onDismiss={onDismiss} />
      ))}
    </HudNoticeStack>
  );
};

export { LayoutNotices };
