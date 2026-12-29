/* @layer renderer-app @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ScreenMeta } from '@drizztdourden08/brock-react';
import { isRaceProfile } from '@app/shell/show-rules';
import { RaceLobby } from '@app/views/RaceLobby';
import { RaceMenuPage } from '@app/views/RaceMenuPage';
import { RaceRoom } from '@app/views/RaceRoom';

const meta: ScreenMeta = { title: msg('race:title'), icon: 'flag', when: isRaceProfile, keywords: ['race', 'clock', 'forfeit', 'rules', 'race code'] };

const RaceCard = () => <RaceMenuPage players={<><RaceLobby /><RaceRoom /></>} />;

export default RaceCard;
export { meta };
