const React = require('react');

// Keep the footer reachable below a keyboard or card pinned to the viewport.
function FixedBoardControls(props) {
  const ref = React.useRef(null);
  React.useLayoutEffect(() => {
    const element = ref.current;
    const style = document.documentElement.style;
    const update = () => style.setProperty('--pp-board-controls-height', element.getBoundingClientRect().height + 'px');
    const observer = new ResizeObserver(update);
    update();
    observer.observe(element);
    return () => {
      observer.disconnect();
      style.removeProperty('--pp-board-controls-height');
    };
  }, []);
  return React.createElement('div', { ...props, ref });
}
module.exports = FixedBoardControls;
