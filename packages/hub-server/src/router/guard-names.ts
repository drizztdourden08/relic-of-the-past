/* @layer hub-core @kind logic */
import type { Response } from '@google-cloud/functions-framework';
import { withPublicNames } from '../names';

const guardNames = (res: Response): void => {
  const send = res.json.bind(res);
  Object.assign(res, { json: (body: unknown) => send(withPublicNames(body)) });
};

export { guardNames };
