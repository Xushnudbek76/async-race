import { useEffect, useRef, useState } from 'react';
import { Flag, Pencil, Plus, RotateCcw, Shuffle } from 'lucide-react';

import Button from '../../components/common/Button';
import Pagination from '../../components/common/Pagination';
import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  clearWinnerBanner,
  selectRaceActive,
  selectRaceStatuses,
  setRaceActive,
  setWinnerBanner,
} from '../race/slice';
import {
  createCarThunk,
  deleteCarThunk,
  generateCarsThunk,
  loadGarage,
  setCreateColor,
  setCreateName,
  setEditColor,
  setEditName,
  setGaragePage,
  setSelectedCar,
  updateCarThunk,
} from './slice';
import { selectGarage } from './selector';
import { upsertWinner } from '../winnersPage/slice';
import CarRow from './components/CarRow';
import { GARAGE_PAGE_SIZE, MAX_CAR_NAME_LENGTH, RANDOM_CARS_COUNT } from '../../../lib/config';
import { RaceStatus } from '../../../lib/enums/race.enum';
import type { RaceStatusValue } from '../../../lib/enums/race.enum';
import type { Car } from '../../../lib/types/race';
import { formatSeconds } from '../../../lib/utils/format';
import { getCarNameError } from '../../../lib/utils/validation';
import '../../../css/garage.css';

function GarageView() {
  const dispatch = useAppDispatch();
  const garage = useAppSelector(selectGarage);
  const raceActive = useAppSelector(selectRaceActive);
  const raceStatuses = useAppSelector(selectRaceStatuses);
  const [startSignal, setStartSignal] = useState(0);
  const [resetSignal, setResetSignal] = useState(0);
  const [formError, setFormError] = useState('');
  const winnerLockedRef = useRef(false);

  useEffect(() => {
    void dispatch(loadGarage(garage.page));
  }, [dispatch, garage.page]);

  useEffect(() => {
    const pageStatuses = garage.cars.map((car) => raceStatuses[car.id] ?? 'idle');
    const hasStarted = pageStatuses.some((status) => status !== 'idle');
    const terminalStatuses: RaceStatusValue[] = [
      RaceStatus.Idle,
      RaceStatus.Finished,
      RaceStatus.Broken,
    ];
    const allTerminal = pageStatuses.every((status) => terminalStatuses.includes(status));

    if (raceActive && hasStarted && allTerminal) {
      dispatch(setRaceActive(false));
    }
  }, [dispatch, garage.cars, raceActive, raceStatuses]);

  const selectedCar = garage.cars.find((car) => car.id === garage.selectedCarId) ?? null;
  const hasCars = garage.cars.length > 0;
  const isBusy = garage.status === 'loading' || garage.isGenerating;
  const controlsDisabled = raceActive || isBusy;
  const hasNonIdleCars = garage.cars.some((car) => (raceStatuses[car.id] ?? 'idle') !== 'idle');

  const createCar = async () => {
    const error = getCarNameError(garage.createName);
    setFormError(error);
    if (error) return;
    await dispatch(createCarThunk({ name: garage.createName.trim(), color: garage.createColor }));
    dispatch(setCreateName(''));
    void dispatch(loadGarage(garage.page));
  };

  const updateSelectedCar = async () => {
    const error = getCarNameError(garage.editName);
    setFormError(error);
    if (error || !selectedCar) return;
    await dispatch(
      updateCarThunk({
        id: selectedCar.id,
        payload: { name: garage.editName.trim(), color: garage.editColor },
      }),
    );
    dispatch(setSelectedCar(null));
    void dispatch(loadGarage(garage.page));
  };

  const deleteSelectedCar = async (car: Car) => {
    await dispatch(deleteCarThunk(car.id)).unwrap();
    if (garage.selectedCarId === car.id) dispatch(setSelectedCar(null));
    if (garage.cars.length === 1 && garage.page > 1) {
      dispatch(setGaragePage(garage.page - 1));
    } else {
      void dispatch(loadGarage(garage.page));
    }
  };

  const generateCars = async () => {
    await dispatch(generateCarsThunk()).unwrap();
    void dispatch(loadGarage(garage.page));
  };

  const startRace = () => {
    winnerLockedRef.current = false;
    dispatch(clearWinnerBanner());
    dispatch(setRaceActive(true));
    setStartSignal((value) => value + 1);
  };

  const resetRace = () => {
    winnerLockedRef.current = false;
    dispatch(clearWinnerBanner());
    dispatch(setRaceActive(false));
    setResetSignal((value) => value + 1);
  };

  const saveWinner = (car: Car, time: number) => {
    if (winnerLockedRef.current) return;
    winnerLockedRef.current = true;
    dispatch(clearWinnerBanner());
    dispatch(setWinnerBanner({ name: car.name, time }));
    void dispatch(upsertWinner({ id: car.id, time }));
  };

  return (
    <section className="view">
      <div className="view-header">
        <div>
          <p className="eyebrow">Garage</p>
          <h2>Garage ({garage.total})</h2>
        </div>
        <div className="race-controls">
          <Button
            disabled={!hasCars || raceActive || hasNonIdleCars}
            icon={<Flag size={16} />}
            onClick={startRace}
            variant="primary"
          >
            Race
          </Button>
          <Button
            disabled={!hasCars || (!raceActive && !hasNonIdleCars)}
            icon={<RotateCcw size={16} />}
            onClick={resetRace}
          >
            Reset
          </Button>
          <Button
            disabled={controlsDisabled}
            icon={<Shuffle size={16} />}
            onClick={generateCars}
            variant="secondary"
          >
            Generate {RANDOM_CARS_COUNT}
          </Button>
        </div>
      </div>

      <div className="control-grid">
        <form className="control-panel" onSubmit={(event) => event.preventDefault()}>
          <h3>Create car</h3>
          <label htmlFor="create-name">
            <span>Name</span>
            <input
              disabled={controlsDisabled}
              id="create-name"
              maxLength={MAX_CAR_NAME_LENGTH}
              onChange={(event) => dispatch(setCreateName(event.target.value))}
              placeholder="Ford Mustang"
              value={garage.createName}
            />
          </label>
          <label htmlFor="create-color">
            <span>Color</span>
            <input
              disabled={controlsDisabled}
              id="create-color"
              onChange={(event) => dispatch(setCreateColor(event.target.value))}
              type="color"
              value={garage.createColor}
            />
          </label>
          <Button
            disabled={controlsDisabled}
            icon={<Plus size={16} />}
            onClick={createCar}
            variant="primary"
          >
            Create
          </Button>
        </form>

        <form className="control-panel" onSubmit={(event) => event.preventDefault()}>
          <h3>Edit car</h3>
          <label htmlFor="edit-name">
            <span>Name</span>
            <input
              disabled={controlsDisabled || !selectedCar}
              id="edit-name"
              maxLength={MAX_CAR_NAME_LENGTH}
              onChange={(event) => dispatch(setEditName(event.target.value))}
              placeholder="Select a car"
              value={garage.editName}
            />
          </label>
          <label htmlFor="edit-color">
            <span>Color</span>
            <input
              disabled={controlsDisabled || !selectedCar}
              id="edit-color"
              onChange={(event) => dispatch(setEditColor(event.target.value))}
              type="color"
              value={garage.editColor}
            />
          </label>
          <Button
            disabled={controlsDisabled || !selectedCar}
            icon={<Pencil size={16} />}
            onClick={updateSelectedCar}
            variant="primary"
          >
            Update
          </Button>
        </form>
      </div>

      {formError ? <p className="form-error">{formError}</p> : null}
      {garage.error ? <p className="form-error">{garage.error}</p> : null}
      <WinnerMessage />

      <div className="garage-list" aria-busy={garage.status === 'loading'}>
        {!hasCars && garage.status !== 'loading' ? (
          <p className="empty-state">No cars in the garage.</p>
        ) : null}
        {garage.cars.map((car) => (
          <CarRow
            car={car}
            isSelected={garage.selectedCarId === car.id}
            key={car.id}
            locked={raceActive}
            onDelete={() => void deleteSelectedCar(car)}
            onSelect={() => dispatch(setSelectedCar(car))}
            onWinner={saveWinner}
            resetSignal={resetSignal}
            startSignal={startSignal}
          />
        ))}
      </div>

      <Pagination
        disabled={raceActive}
        onChange={(page) => dispatch(setGaragePage(page))}
        page={garage.page}
        pageSize={GARAGE_PAGE_SIZE}
        total={garage.total}
      />
    </section>
  );
}

function WinnerMessage() {
  const banner = useAppSelector((state) => state.race.banner);

  if (!banner) return null;

  return (
    <p className="winner-banner">
      {banner.name} won in {formatSeconds(banner.time)}s
    </p>
  );
}

export default GarageView;
