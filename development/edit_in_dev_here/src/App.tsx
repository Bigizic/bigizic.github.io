import { usePhase } from './hooks/usePhase';
import { Notebook } from './notebook/Notebook';

function App() {
  const phase = usePhase();
  return <Notebook phase={phase} />;
}

export default App;
