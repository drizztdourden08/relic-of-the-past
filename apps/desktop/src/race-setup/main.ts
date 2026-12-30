/* @layer renderer-app @kind entry */
import { answerSetupJob } from './answer-setup-job';
import { PAGE_READY } from './race-setup.constants';

window.addEventListener('message', ({ source, ports: [port] }) => {
  if (source !== window.parent || port === undefined) return;
  answerSetupJob(port);
});

window.parent.postMessage(PAGE_READY, '*');
