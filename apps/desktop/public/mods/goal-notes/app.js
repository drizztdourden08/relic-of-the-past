/* @layer renderer-app @kind logic */
const PAGES = ['goals', 'window'];

const start = async (app) => {
  let goals = (await app.store.get('goals')) ?? [];

  const show = () => PAGES.forEach((page) => app.pages.send(page, { goals, showDone: app.settings.get('showDone') }));

  const keep = async (next) => {
    goals = next;
    show();
    await app.store.set('goals', goals);
  };

  const changes = {
    add: ({ text }) => keep([...goals, { text, done: false }]),
    tick: ({ at }) => keep(goals.map((goal, index) => (index === at ? { ...goal, done: !goal.done } : goal))),
    remove: ({ at }) => keep(goals.filter((_, index) => index !== at)),
  };

  PAGES.forEach((page) => app.pages.on(page, (change) => changes[change.kind](change)));
  app.settings.on('showDone', show);
  show();
};

export default start;
