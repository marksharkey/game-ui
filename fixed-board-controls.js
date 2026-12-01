const React = require('react');

// Keep the footer reachable below a keyboard or card pinned to the viewport.
function FixedBoardControls(props) {
  const ref = React.useRef(null);
  React.useLayoutEffect(() => {
    const element = ref.current;
    const style = document.documentElement.style;
    const update = () => style.setProperty('--pp-board-controls-height', element.getBoundingClientRect().height + 'px');
    update();
    const observer = window.ResizeObserver && new window.ResizeObserver(update);
    if (observer) observer.observe(element);
    else window.addEventListener('resize', update);
    return () => {
      if (observer) observer.disconnect();
      else window.removeEventListener('resize', update);
      style.removeProperty('--pp-board-controls-height');
    };
  }, []);
  return React.createElement('div', { ...props, ref });
}
module.exports = FixedBoardControls;
