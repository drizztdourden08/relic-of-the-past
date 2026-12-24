/* @layer renderer-hud @kind component */
import { useMemo } from 'react';
import type { HudNoticeValues } from '@rotp/hud';
import { HudNotice } from '../../../compounds/HudNotice';
import { HudNoticeStack } from '../../../primitives/HudNoticeStack';
import type { LayoutBannersProps } from '../LocationNotification.type';

const LayoutBanners = ({ skin, entries }: LayoutBannersProps) => {
  const { design, streamer, scale, spritesBase, words } = skin;
  const { place, timing } = design.banner;
  const drawn = useMemo(() => entries.map(({ id, title, subtitle }) => {
    const values: HudNoticeValues = { kind: 'place', tone: 'plain', title, ...(subtitle ? { detail: subtitle } : {}) };
    return { id, values };
  }).slice(0, place.max), [entries, place.max]);
  if (!drawn.length) return null;

  return (
    <HudNoticeStack place={place} scale={scale}>
      {drawn.map(({ id, values }) => (
        <HudNotice
          key={id} design={design} values={values} timing={timing}
          scale={scale} spritesBase={spritesBase} streamer={streamer} words={words}
        />
      ))}
    </HudNoticeStack>
  );
};

export { LayoutBanners };
