export const revivalDurations = [60, 180, 300] as const;

export function requestedRevivalDuration(search: string) {
  const seconds = Number(new URLSearchParams(search).get('duration')) * 60;
  return revivalDurations.find(duration => duration === seconds);
}
