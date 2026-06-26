import { Route, Routes } from 'react-router-dom';

import AppHeader from './components/header';
import GaragePage from './screens/garagePage';
import WinnersPage from './screens/winnersPage';
import { RoutePath } from '../lib/enums/route.enum';
import '../css/app.css';

function App() {
  return (
    <div className="app-shell">
      <AppHeader />
      <main>
        <Routes>
          <Route path={RoutePath.Garage} element={<GaragePage />} />
          <Route path={RoutePath.Winners} element={<WinnersPage />} />
          <Route path="*" element={<GaragePage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
