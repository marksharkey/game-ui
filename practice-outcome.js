const React = require('react');
const PracticeContext = React.createContext(null);

// Practice results belong to this browser history entry. Opening Practice from the Hub starts at the picker.
function usePracticeResult() {
  const [result, setResult] = React.useState(() => window.history.state?.ppPracticeResult || null);
  const finish = React.useCallback(value => {
    window.history.replaceState({ ...window.history.state, ppPracticeResult: value }, '');
    setResult(value);
  }, []);
  return [result, finish];
}

function PracticeOutcome(props) {
  const finish = React.useContext(PracticeContext);
  React.useEffect(() => { if (finish) finish(props); }, [finish, props]);
  return null;
}
module.exports = { PracticeOutcome, PracticeContext, usePracticeResult };
