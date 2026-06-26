import { useCallback, useEffect, useRef, useState } from 'react';
import { Pencil, Play, Square, Trash2 } from 'lucide-react';

import { driveEngine, startEngine, stopEngine } from '../../../api/engine';
import { ApiError } from '../../../api/client';
import Button from '../../../components/Button';
import CarIcon from '../../../components/CarIcon';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { selectRaceStatus, setCarStatus } from '../../race/raceSlice';
import { HTTP_STATUS, TRACK_PADDING } from '../../../utils/constants';
import { getRaceTime } from '../../../utils/format';
import type { Car } from '../../../types/api';

type RunData = {
  duration: number;
  distance: number;
  startedAt: number;
  token: number;
};

type CarRowProps = {
  car: Car;
  isSelected: boolean;
  locked: boolean;
  startSignal: number;
  resetSignal: number;
  onSelect: () => void;
  onDelete: () => void;
  onWinner: (car: Car, time: number) => void;
};

function CarRow({
  car,
  isSelected,
  locked,
  onDelete,
  onSelect,
  onWinner,
  resetSignal,
  startSignal,
}: CarRowProps) {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => selectRaceStatus(state, car.id));
  const [offset, setOffset] = useState(0);
  const [transitionMs, setTransitionMs] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const carRef = useRef<HTMLDivElement | null>(null);
  const runRef = useRef<RunData | null>(null);
  const statusRef = useRef(status);
  const lastStartSignal = useRef(0);
  const lastResetSignal = useRef(0);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  const getFinishDistance = useCallback(() => {
    const trackWidth = trackRef.current?.clientWidth ?? 0;
    const carWidth = carRef.current?.clientWidth ?? 0;
    return Math.max(0, trackWidth - carWidth - TRACK_PADDING);
  }, []);

  const failCar = useCallback(
    (token: number) => {
      const run = runRef.current;
      if (!run || run.token !== token) return;
      const elapsed = performance.now() - run.startedAt;
      const ratio = Math.min(1, elapsed / run.duration);
      setTransitionMs(0);
      setOffset(Math.round(run.distance * ratio));
      dispatch(setCarStatus({ id: car.id, status: 'broken' }));
    },
    [car.id, dispatch],
  );

  const startCar = useCallback(
    async (massRace: boolean) => {
      if (statusRef.current !== 'idle') return;
      const token = Date.now() + car.id;
      dispatch(setCarStatus({ id: car.id, status: 'starting' }));

      try {
        const engine = await startEngine(car.id);
        const duration = Math.round(engine.distance / engine.velocity);
        const distance = getFinishDistance();
        runRef.current = { distance, duration, startedAt: performance.now(), token };
        setTransitionMs(duration);
        setOffset(distance);
        dispatch(setCarStatus({ id: car.id, status: 'driving' }));
        await driveEngine(car.id);
        if (runRef.current?.token !== token) return;
        dispatch(setCarStatus({ id: car.id, status: 'finished' }));
        if (massRace) onWinner(car, getRaceTime(engine.distance, engine.velocity));
      } catch (error) {
        if (error instanceof ApiError && error.status === HTTP_STATUS.serverError) {
          failCar(token);
        } else {
          dispatch(setCarStatus({ id: car.id, status: 'broken' }));
        }
      }
    },
    [car, dispatch, failCar, getFinishDistance, onWinner],
  );

  const stopCar = useCallback(async () => {
    const currentStatus = statusRef.current;
    runRef.current = null;
    setTransitionMs(0);

    if (currentStatus !== 'idle') {
      dispatch(setCarStatus({ id: car.id, status: 'stopping' }));
      try {
        await stopEngine(car.id);
      } catch {
        // The mock can reject repeated rapid stops; UI still resets predictably.
      }
    }

    setOffset(0);
    dispatch(setCarStatus({ id: car.id, status: 'idle' }));
  }, [car.id, dispatch]);

  useEffect(() => {
    if (startSignal > 0 && lastStartSignal.current !== startSignal) {
      lastStartSignal.current = startSignal;
      void startCar(true);
    }
  }, [startCar, startSignal]);

  useEffect(() => {
    if (resetSignal > 0 && lastResetSignal.current !== resetSignal) {
      lastResetSignal.current = resetSignal;
      void stopCar();
    }
  }, [resetSignal, stopCar]);

  const startDisabled = locked || status !== 'idle';
  const stopDisabled = status === 'idle' || status === 'starting' || status === 'stopping';
  const editDisabled = locked;

  return (
    <article className={isSelected ? 'car-row selected' : 'car-row'}>
      <div className="car-panel">
        <div className="row-actions">
          <Button
            aria-label={`Start ${car.name}`}
            disabled={startDisabled}
            icon={<Play size={15} />}
            onClick={() => void startCar(false)}
            variant="primary"
          >
            Start
          </Button>
          <Button
            aria-label={`Stop ${car.name}`}
            disabled={stopDisabled}
            icon={<Square size={15} />}
            onClick={() => void stopCar()}
          >
            Stop
          </Button>
          <Button
            disabled={editDisabled}
            icon={<Pencil size={15} />}
            onClick={onSelect}
            variant="ghost"
          >
            Select
          </Button>
          <Button
            disabled={editDisabled}
            icon={<Trash2 size={15} />}
            onClick={onDelete}
            variant="danger"
          >
            Delete
          </Button>
        </div>
        <strong>{car.name}</strong>
        <span className={`status-pill ${status}`}>{status}</span>
      </div>
      <div className="race-track" ref={trackRef}>
        <div
          className="race-car"
          ref={carRef}
          style={{
            transform: `translateX(${offset}px)`,
            transitionDuration: `${transitionMs}ms`,
          }}
        >
          <CarIcon color={car.color} />
        </div>
        <span className="finish-line" aria-hidden="true" />
      </div>
    </article>
  );
}

export default CarRow;
