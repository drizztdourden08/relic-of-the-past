/* @layer shared-hud @kind logic */
import { createI18n } from '@drizztdourden08/brock-core/i18n';
import { issueEnglishHolder } from './issue-english-holder';

const setIssueMessages = (english: Readonly<Record<string, string>>): void => {
  issueEnglishHolder.resolve = createI18n({
    base: 'en', layers: [{ locale: 'en', namespace: 'hud', messages: english }],
  }).text;
};

export { setIssueMessages };
