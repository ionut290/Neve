import {GpsPoint} from '../types/domain';

const EARTH_RADIUS_KM = 6371;

function toRadians(value: number) {
  return (value * Math.PI) / 180;
}

export function calculateKm(points: GpsPoint[]) {
  return points.slice(1).reduce((total, point, index) => {
    const previous = points[index];
    const deltaLat = toRadians(point.latitude - previous.latitude);
    const deltaLon = toRadians(point.longitude - previous.longitude);
    const lat1 = toRadians(previous.latitude);
    const lat2 = toRadians(point.latitude);
    const a =
      Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
      Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLon / 2) * Math.sin(deltaLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return total + EARTH_RADIUS_KM * c;
  }, 0);
}

export function calculateDurationSeconds(startedAt: Date, endedAt: Date) {
  return Math.max(0, Math.round((endedAt.getTime() - startedAt.getTime()) / 1000));
}
