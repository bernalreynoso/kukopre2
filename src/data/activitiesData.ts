import { Activity } from '../types/kuko';
import { ACTIVITIES_WEEKS_1_TO_4 } from './activitiesWeeks1To4';
import { ACTIVITIES_WEEKS_5_TO_8 } from './activitiesWeeks5To8';
import { ACTIVITIES_WEEKS_9_TO_12 } from './activitiesWeeks9To12';

export const ACTIVITIES: Activity[] = [
  ...ACTIVITIES_WEEKS_1_TO_4,
  ...ACTIVITIES_WEEKS_5_TO_8,
  ...ACTIVITIES_WEEKS_9_TO_12,
];

export function getActivityById(id: string): Activity | undefined {
  return ACTIVITIES.find((a) => a.id === id);
}

export function getActivitiesByWeek(week: number): Activity[] {
  return ACTIVITIES.filter((a) => a.week === week).sort(
    (a, b) => a.dayIndex - b.dayIndex
  );
}

export function getNextActivity(currentId: string): Activity | undefined {
  const idx = ACTIVITIES.findIndex((a) => a.id === currentId);
  if (idx === -1 || idx >= ACTIVITIES.length - 1) return undefined;
  return ACTIVITIES[idx + 1];
}

export function getPreviousActivity(currentId: string): Activity | undefined {
  const idx = ACTIVITIES.findIndex((a) => a.id === currentId);
  if (idx <= 0) return undefined;
  return ACTIVITIES[idx - 1];
}
