/* @layer renderer-app @kind logic */
const draw = (page) => {
  const sheet = page.root.ownerDocument;

  const element = (tag, fields = {}, children = []) => {
    const { style = '', ...rest } = fields;
    const node = Object.assign(sheet.createElement(tag), rest);
    node.style.cssText = style;
    node.append(...children);
    return node;
  };

  const list = element('ul', { style: 'list-style:none;padding:0;margin:var(--space-md) 0;display:grid;gap:var(--space-sm)' });
  const input = element('input', { placeholder: page.text('placeholder'), ariaLabel: page.text('placeholder'), style: 'flex:1;min-width:0' });
  const add = element('button', { className: 'primary', textContent: page.text('add') });
  const line = element('div', { style: 'display:flex;gap:var(--space-sm)' }, [input, add]);

  const send = () => {
    const text = input.value.trim();
    if (text === '') return;
    input.value = '';
    page.send({ kind: 'add', text });
  };
  add.addEventListener('click', send);
  input.addEventListener('keydown', (event) => { if (event.key === 'Enter') send(); });

  const row = ({ text, done }, at) => {
    const box = element('input', { type: 'checkbox', checked: done, onchange: () => page.send({ kind: 'tick', at }) });
    const name = element('label', { style: `flex:1;${done ? 'text-decoration:line-through;color:var(--c-text-dim)' : ''}` }, [box, ` ${text}`]);
    const remove = element('button', { textContent: page.text('remove'), onclick: () => page.send({ kind: 'remove', at }) });
    return element('li', { style: 'display:flex;gap:var(--space-sm);align-items:center' }, [name, remove]);
  };

  page.root.append(line, list);
  page.on(({ goals, showDone }) => {
    const rows = goals.map(row).filter((_, at) => showDone || !goals[at].done);
    list.replaceChildren(...(rows.length === 0 ? [element('li', { textContent: page.text('empty') })] : rows));
  });
};

export { draw };
