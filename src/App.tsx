/**
 * Main App Component
 * NetEnergy Calculator - 5-Step Journey
 */

import { Provider } from 'react-redux';
import { store } from './store/store';
import { Calculator } from './components/Calculator';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <Calculator />
      </div>
    </Provider>
  );
}

export default App;
