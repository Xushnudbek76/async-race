import { NavLink, Route, Routes } from 'react-router-dom';

import { useAppSelector } from './app/hooks';
import { selectRaceActive } from './features/race/raceSlice';
import GarageView from './features/garage/GarageView';
import WinnersView from './features/winners/WinnersView';
import { ROUTES } from './utils/constants';

function App() {
  const raceActive = useAppSelector(selectRaceActive);

  const blockNavigation = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (raceActive) {
      event.preventDefault();
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Async Race</p>
          <h1>Remote garage command center</h1>
        </div>
        <nav className="navigation" aria-label="Main navigation">
          <NavLink
            to={ROUTES.garage}
            onClick={blockNavigation}
            aria-disabled={raceActive}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Garage
          </NavLink>
          <NavLink
            to={ROUTES.winners}
            onClick={blockNavigation}
            aria-disabled={raceActive}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Winners
          </NavLink>
        </nav>
      </header>
      {raceActive ? (
        <p className="race-lock">Race in progress. Finish or reset to navigate.</p>
      ) : null}
      <main>
        <Routes>
          <Route path={ROUTES.garage} element={<GarageView />} />
          <Route path={ROUTES.winners} element={<WinnersView />} />
          <Route path="*" element={<GarageView />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
