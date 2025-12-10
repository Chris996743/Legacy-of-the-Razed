import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import { GlobalProvider } from './store';

import Dashboard from './components/Dashboard';
import CreatorWizard from './components/CharacterCreator/CreatorWizard';
import { GameHUD } from './components/GameHUD';

// Placeholder Dashboard for verification
// ...

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/create" element={<CreatorWizard />} />
      <Route path="/game" element={<GameHUD />} />
    </Routes>
  );
}

function App() {
  return (
    <GlobalProvider>
      <Router>
        <AppRoutes />
      </Router>
    </GlobalProvider>
  );
}

export default App;
