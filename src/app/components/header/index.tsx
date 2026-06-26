import type { MouseEvent } from 'react';
import { NavLink } from 'react-router-dom';

import { RoutePath } from '../../../lib/enums/route.enum';
import { useAppSelector } from '../../hooks';
import { selectRaceActive } from '../../screens/race/slice';

function AppHeader() {
  const raceActive = useAppSelector(selectRaceActive);

  const blockNavigation = (event: MouseEvent<HTMLAnchorElement>) => {
    if (raceActive) {
      event.preventDefault();
    }
  };

  return (
    <>
      <header className="topbar">
        <div>
          <p className="eyebrow">Async Race</p>
          <h1>Remote garage command center</h1>
        </div>
        <nav className="navigation" aria-label="Main navigation">
          <NavLink
            to={RoutePath.Garage}
            onClick={blockNavigation}
            aria-disabled={raceActive}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Garage
          </NavLink>
          <NavLink
            to={RoutePath.Winners}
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
    </>
  );
}

export default AppHeader;
