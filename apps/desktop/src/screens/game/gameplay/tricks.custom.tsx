/* @layer renderer-app @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useSettings } from '@drizztdourden08/brock-react';
import type { ScreenMeta, SearchEntrySeed } from '@drizztdourden08/brock-react';
import type { AppSettings } from '@app/settings.type';
import { TricksSettings } from '@app/views/ProfileHub/sub-components/tricks-settings';

const meta: ScreenMeta = { title: msg('tricks:title'), icon: 'sparkles', showHeader: true, order: 6, keywords: ['tricks', 'glitch', 'glitches', 'speedrun', 'japanese'] };

const searchEntries: SearchEntrySeed[] = [
  { label: msg('tricks:hover.name'), keywords: ['trick', 'glitch', 'hover'], anchor: 'trick-hover', description: msg('tricks:hover.how') },
  { label: msg('tricks:bomb-jump.name'), keywords: ['trick', 'glitch', 'bomb', 'jump'], anchor: 'trick-bomb-jump', description: msg('tricks:bomb-jump.how') },
  { label: msg('tricks:quick-hop.name'), keywords: ['trick', 'glitch', 'quick', 'hop'], anchor: 'trick-quick-hop', description: msg('tricks:quick-hop.how') },
  { label: msg('tricks:dash-buffer.name'), keywords: ['trick', 'glitch', 'dash', 'buffer'], anchor: 'trick-dash-buffer', description: msg('tricks:dash-buffer.how') },
  { label: msg('tricks:key-dash.name'), keywords: ['trick', 'glitch', 'key', 'dash'], anchor: 'trick-key-dash', description: msg('tricks:key-dash.how') },
  { label: msg('tricks:dash-turn.name'), keywords: ['trick', 'glitch', 'dash', 'turn'], anchor: 'trick-dash-turn', description: msg('tricks:dash-turn.how') },
  { label: msg('tricks:one-pixel.name'), keywords: ['trick', 'glitch', 'one', 'pixel'], anchor: 'trick-one-pixel', description: msg('tricks:one-pixel.how') },
  { label: msg('tricks:wall-pump.name'), keywords: ['trick', 'glitch', 'wall', 'pump'], anchor: 'trick-wall-pump', description: msg('tricks:wall-pump.how') },
  { label: msg('tricks:wobble.name'), keywords: ['trick', 'glitch', 'wobble'], anchor: 'trick-wobble', description: msg('tricks:wobble.how') },
  { label: msg('tricks:moonwalk.name'), keywords: ['trick', 'glitch', 'moonwalk'], anchor: 'trick-moonwalk', description: msg('tricks:moonwalk.how') },
  { label: msg('tricks:swim-stroke.name'), keywords: ['trick', 'glitch', 'swim', 'stroke'], anchor: 'trick-swim-stroke', description: msg('tricks:swim-stroke.how') },
  { label: msg('tricks:pot-speed.name'), keywords: ['trick', 'glitch', 'pot', 'speed'], anchor: 'trick-pot-speed', description: msg('tricks:pot-speed.how') },
  { label: msg('tricks:water-walk.name'), keywords: ['trick', 'glitch', 'water', 'walk'], anchor: 'trick-water-walk', description: msg('tricks:water-walk.how') },
  { label: msg('tricks:fake-flippers.name'), keywords: ['trick', 'glitch', 'fake', 'flippers'], anchor: 'trick-fake-flippers', description: msg('tricks:fake-flippers.how') },
  { label: msg('tricks:fairy-water.name'), keywords: ['trick', 'glitch', 'fairy', 'water'], anchor: 'trick-fairy-water', description: msg('tricks:fairy-water.how') },
  { label: msg('tricks:spinspeed.name'), keywords: ['trick', 'glitch', 'spinspeed'], anchor: 'trick-spinspeed', description: msg('tricks:spinspeed.how') },
  { label: msg('tricks:ow-boots-clip.name'), keywords: ['trick', 'glitch', 'ow', 'boots', 'clip'], anchor: 'trick-ow-boots-clip', description: msg('tricks:ow-boots-clip.how') },
  { label: msg('tricks:teleport.name'), keywords: ['trick', 'glitch', 'teleport'], anchor: 'trick-teleport', description: msg('tricks:teleport.how') },
  { label: msg('tricks:dmd.name'), keywords: ['trick', 'glitch', 'dmd'], anchor: 'trick-dmd', description: msg('tricks:dmd.how') },
  { label: msg('tricks:spectacle-clip.name'), keywords: ['trick', 'glitch', 'spectacle', 'clip'], anchor: 'trick-spectacle-clip', description: msg('tricks:spectacle-clip.how') },
  { label: msg('tricks:floating-clip.name'), keywords: ['trick', 'glitch', 'floating', 'clip'], anchor: 'trick-floating-clip', description: msg('tricks:floating-clip.how') },
  { label: msg('tricks:desert-clip.name'), keywords: ['trick', 'glitch', 'desert', 'clip'], anchor: 'trick-desert-clip', description: msg('tricks:desert-clip.how') },
  { label: msg('tricks:bumper-clip.name'), keywords: ['trick', 'glitch', 'bumper', 'clip'], anchor: 'trick-bumper-clip', description: msg('tricks:bumper-clip.how') },
  { label: msg('tricks:turtle-clip.name'), keywords: ['trick', 'glitch', 'turtle', 'clip'], anchor: 'trick-turtle-clip', description: msg('tricks:turtle-clip.how') },
  { label: msg('tricks:zip.name'), keywords: ['trick', 'glitch', 'zip'], anchor: 'trick-zip', description: msg('tricks:zip.how') },
  { label: msg('tricks:pixelport.name'), keywords: ['trick', 'glitch', 'pixelport'], anchor: 'trick-pixelport', description: msg('tricks:pixelport.how') },
  { label: msg('tricks:diagonal-stairs.name'), keywords: ['trick', 'glitch', 'diagonal', 'stairs'], anchor: 'trick-diagonal-stairs', description: msg('tricks:diagonal-stairs.how') },
  { label: msg('tricks:kikiskip.name'), keywords: ['trick', 'glitch', 'kikiskip'], anchor: 'trick-kikiskip', description: msg('tricks:kikiskip.how') },
  { label: msg('tricks:hera-clips.name'), keywords: ['trick', 'glitch', 'hera', 'clips'], anchor: 'trick-hera-clips', description: msg('tricks:hera-clips.how') },
  { label: msg('tricks:hera-swamp.name'), keywords: ['trick', 'glitch', 'hera', 'swamp'], anchor: 'trick-hera-swamp', description: msg('tricks:hera-swamp.how') },
  { label: msg('tricks:ice-breaker.name'), keywords: ['trick', 'glitch', 'ice', 'breaker'], anchor: 'trick-ice-breaker', description: msg('tricks:ice-breaker.how') },
  { label: msg('tricks:item-dash.name'), keywords: ['trick', 'glitch', 'item', 'dash'], anchor: 'trick-item-dash', description: msg('tricks:item-dash.how') },
  { label: msg('tricks:item-door.name'), keywords: ['trick', 'glitch', 'item', 'door'], anchor: 'trick-item-door', description: msg('tricks:item-door.how') },
  { label: msg('tricks:fake-powder.name'), keywords: ['trick', 'glitch', 'fake', 'powder'], anchor: 'trick-fake-powder', description: msg('tricks:fake-powder.how') },
  { label: msg('tricks:heart-dupe.name'), keywords: ['trick', 'glitch', 'heart', 'dupe'], anchor: 'trick-heart-dupe', description: msg('tricks:heart-dupe.how') },
  { label: msg('tricks:remote-boomerang.name'), keywords: ['trick', 'glitch', 'remote', 'boomerang'], anchor: 'trick-remote-boomerang', description: msg('tricks:remote-boomerang.how') },
  { label: msg('tricks:spin-magic.name'), keywords: ['trick', 'glitch', 'spin', 'magic'], anchor: 'trick-spin-magic', description: msg('tricks:spin-magic.how') },
  { label: msg('tricks:quickwarp.name'), keywords: ['trick', 'glitch', 'quickwarp'], anchor: 'trick-quickwarp', description: msg('tricks:quickwarp.how') },
  { label: msg('tricks:mirror-block-erase.name'), keywords: ['trick', 'glitch', 'mirror', 'block', 'erase'], anchor: 'trick-mirror-block-erase', description: msg('tricks:mirror-block-erase.how') },
  { label: msg('tricks:cape-grab.name'), keywords: ['trick', 'glitch', 'cape', 'grab'], anchor: 'trick-cape-grab', description: msg('tricks:cape-grab.how') },
  { label: msg('tricks:cape-underflow.name'), keywords: ['trick', 'glitch', 'cape', 'underflow'], anchor: 'trick-cape-underflow', description: msg('tricks:cape-underflow.how') },
  { label: msg('tricks:chest-turn.name'), keywords: ['trick', 'glitch', 'chest', 'turn'], anchor: 'trick-chest-turn', description: msg('tricks:chest-turn.how') },
  { label: msg('tricks:superbunny.name'), keywords: ['trick', 'glitch', 'superbunny'], anchor: 'trick-superbunny', description: msg('tricks:superbunny.how') },
  { label: msg('tricks:lonk.name'), keywords: ['trick', 'glitch', 'lonk'], anchor: 'trick-lonk', description: msg('tricks:lonk.how') },
  { label: msg('tricks:ow-superbunny.name'), keywords: ['trick', 'glitch', 'ow', 'superbunny'], anchor: 'trick-ow-superbunny', description: msg('tricks:ow-superbunny.how') },
  { label: msg('tricks:bunny-revival.name'), keywords: ['trick', 'glitch', 'bunny', 'revival'], anchor: 'trick-bunny-revival', description: msg('tricks:bunny-revival.how') },
  { label: msg('tricks:surfing-bunny.name'), keywords: ['trick', 'glitch', 'surfing', 'bunny'], anchor: 'trick-surfing-bunny', description: msg('tricks:surfing-bunny.how') },
  { label: msg('tricks:eg-arm.name'), keywords: ['trick', 'glitch', 'eg', 'arm'], anchor: 'trick-eg-arm', description: msg('tricks:eg-arm.how') },
  { label: msg('tricks:eg-save-quit.name'), keywords: ['trick', 'glitch', 'eg', 'save', 'quit'], anchor: 'trick-eg-save-quit', description: msg('tricks:eg-save-quit.how') },
  { label: msg('tricks:jingle.name'), keywords: ['trick', 'glitch', 'jingle'], anchor: 'trick-jingle', description: msg('tricks:jingle.how') },
  { label: msg('tricks:door-juke.name'), keywords: ['trick', 'glitch', 'door', 'juke'], anchor: 'trick-door-juke', description: msg('tricks:door-juke.how') },
  { label: msg('tricks:invisistairs.name'), keywords: ['trick', 'glitch', 'invisistairs'], anchor: 'trick-invisistairs', description: msg('tricks:invisistairs.how') },
  { label: msg('tricks:fall-touch.name'), keywords: ['trick', 'glitch', 'fall', 'touch'], anchor: 'trick-fall-touch', description: msg('tricks:fall-touch.how') },
  { label: msg('tricks:ghost-block.name'), keywords: ['trick', 'glitch', 'ghost', 'block'], anchor: 'trick-ghost-block', description: msg('tricks:ghost-block.how') },
  { label: msg('tricks:mirror-clip.name'), keywords: ['trick', 'glitch', 'mirror', 'clip'], anchor: 'trick-mirror-clip', description: msg('tricks:mirror-clip.how') },
  { label: msg('tricks:mirror-wrap.name'), keywords: ['trick', 'glitch', 'mirror', 'wrap'], anchor: 'trick-mirror-wrap', description: msg('tricks:mirror-wrap.how') },
  { label: msg('tricks:potion-camera.name'), keywords: ['trick', 'glitch', 'potion', 'camera'], anchor: 'trick-potion-camera', description: msg('tricks:potion-camera.how') },
  { label: msg('tricks:yba.name'), keywords: ['trick', 'glitch', 'yba'], anchor: 'trick-yba', description: msg('tricks:yba.how') },
  { label: msg('tricks:flute-map.name'), keywords: ['trick', 'glitch', 'flute', 'map'], anchor: 'trick-flute-map', description: msg('tricks:flute-map.how') },
  { label: msg('tricks:statue-mirror.name'), keywords: ['trick', 'glitch', 'statue', 'mirror'], anchor: 'trick-statue-mirror', description: msg('tricks:statue-mirror.how') },
  { label: msg('tricks:houlihan.name'), keywords: ['trick', 'glitch', 'houlihan'], anchor: 'trick-houlihan', description: msg('tricks:houlihan.how') },
];

const TricksPage = () => {
  const { settings } = useSettings<AppSettings>();
  return <TricksSettings settings={settings} />;
};

export default TricksPage;
export { meta, searchEntries };
