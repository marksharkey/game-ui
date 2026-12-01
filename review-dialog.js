const React = require('react');
const h = React.createElement;

function ReviewDialog({ title, onClose, children, label = title }) {
  const ref = React.useRef(null);
  React.useLayoutEffect(() => {
    const previous = document.activeElement;
    const dialog = ref.current;
    if (dialog.showModal) dialog.showModal();
    else dialog.setAttribute('open', '');
    return () => {
      if (dialog.open && dialog.close) dialog.close();
      if (previous?.isConnected) previous.focus({ preventScroll: true });
    };
  }, []);
  return h('dialog', { ref, className: 'pp-review-dialog', 'aria-label': label,
    onCancel: event => { event.preventDefault(); onClose(); },
    onClick: event => {
      if (event.target !== ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose();
    } },
    h('header', null, h('h2', null, title), h('button', { type: 'button', onClick: onClose }, 'Close')),
    children);
}
module.exports = ReviewDialog;
