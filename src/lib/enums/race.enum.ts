export const RaceStatus = {
  Idle: 'idle',
  Starting: 'starting',
  Driving: 'driving',
  Finished: 'finished',
  Broken: 'broken',
  Stopping: 'stopping',
} as const;

export type RaceStatusValue = (typeof RaceStatus)[keyof typeof RaceStatus];
