// Called by React boards and by the native Prodoku board. Removing the dialog
// without confirming (Escape, cancellation, or a round ending) is always safe.
function confirmAction(trigger, { game, question, detail, action, onConfirm }) {
  const dialog = document.createElement('dialog');
  dialog.className = 'pp-action-dialog';
  dialog.setAttribute('aria-labelledby', 'pp-confirm-title');
  dialog.setAttribute('aria-describedby', 'pp-confirm-detail');
  function add(parent, tag, text) {
    const node = document.createElement(tag);
    node.textContent = text;
    parent.append(node);
    return node;
  }
  add(dialog, 'p', game.name).className = 'pp-confirm-game';
  add(dialog, 'h2', question).id = 'pp-confirm-title';
  add(dialog, 'p', detail).id = 'pp-confirm-detail';
  const controls = add(dialog, 'div', '');
  const cancel = add(controls, 'button', 'Keep playing');
  const accept = add(controls, 'button', action);
  cancel.type = accept.type = 'button';
  cancel.autofocus = true;
  function dismiss() {
    if (!dialog.isConnected) return;
    if (dialog.close) dialog.close();
    dialog.remove();
    if (trigger.isConnected) trigger.focus({ preventScroll: true });
  }
  cancel.onclick = dismiss;
  accept.onclick = () => { dismiss(); if (trigger.isConnected && !trigger.disabled) onConfirm(); };
  dialog.oncancel = event => { event.preventDefault(); dismiss(); };
  dialog.onkeydown = event => { event.stopPropagation(); };
  document.body.append(dialog);
  if (dialog.showModal) dialog.showModal();
  else dialog.setAttribute('open', '');
  cancel.focus();
  return dismiss;
}

const React = require('react');
function ConfirmButton({ game, question, detail, action, onConfirm, children, ...button }) {
  const close = React.useRef(null);
  const latest = React.useRef(onConfirm);
  latest.current = onConfirm;
  React.useEffect(() => () => close.current?.(), []);
  return React.createElement('button', { type: 'button', ...button, onClick: event => {
    close.current?.();
    close.current = confirmAction(event.currentTarget, { game, question, detail, action, onConfirm: () => latest.current() });
  } }, children);
}
module.exports = { ConfirmButton, confirmAction };
