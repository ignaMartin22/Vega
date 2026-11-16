import type { HashedMeasurement } from '@vega/shared';
import type { WetlandFeature } from './source';
export interface EvolutionFrame {
  frameId: string; wetlandId: number; capturedAt: string; imageUrl: string;
  bbox: number[]; attribution: string; measurementHashes: string[];
  sceneIds: string[]; coverageFraction: number;
}
export interface EvolutionResult {
  period: { from: string; to: string };
  areas: Array<{ feature: WetlandFeature }>;
  measurements: HashedMeasurement[];
  frames: EvolutionFrame[];
  salarFrames?: EvolutionFrame[];
  provenance: Array<{ dataHash: string; validFraction: number; totalPixels: number; geometryHash: string }>;
  issues: Array<{ wetlandId: number; window: number; code: string; message: string }>;
  publication: { status: string; reviewRequired: boolean };
  calculatedAt?: string;
  analysisId?: string;
}
export function monthlySeries<T extends { timestamp: number }>(rows: T[], period?: {from:string;to:string}) {
  if (period) {
    const start = new Date(period.from);
    const end = new Date(period.to);
    const boundaries = [end];
    for (let offset=-1; offset>=-36; offset--) {
      const boundary = new Date(end);
      const day = boundary.getUTCDate();
      boundary.setUTCDate(1);
      boundary.setUTCMonth(end.getUTCMonth()+offset);
      const last = new Date(Date.UTC(boundary.getUTCFullYear(),boundary.getUTCMonth()+1,0)).getUTCDate();
      boundary.setUTCDate(Math.min(day,last));
      if(boundary <= start) break;
      boundaries.push(boundary);
    }
    boundaries.push(start); boundaries.reverse();
    const slots: Array<{ month: string; measurement: T | null }> = [];
    for (let n=0; n<boundaries.length-1; n++) {
      const from=boundaries[n], to=boundaries[n+1];
      // Match the backend's end-anchored [from,to) windows, including leap days.
      slots.push({month:from.toISOString().slice(0,10), measurement:rows.find(row => row.timestamp*1000 >= from.getTime() && row.timestamp*1000 < to.getTime()) ?? null});
    }
    return slots;
  }
  if (!rows.length) return [];
  const sorted = [...rows].sort((a,b) => a.timestamp - b.timestamp);
  const byMonth = new Map(sorted.map(row => [new Date(row.timestamp * 1000).toISOString().slice(0,7), row]));
  const cursor = new Date(sorted[0].timestamp * 1000); cursor.setUTCDate(1);
  const end = new Date(sorted.at(-1)!.timestamp * 1000).toISOString().slice(0,7);
  const slots: Array<{ month: string; measurement: T | null }> = [];
  while (cursor.toISOString().slice(0,7) <= end) {
    const month = cursor.toISOString().slice(0,7);
    slots.push({month, measurement: byMonth.get(month) ?? null});
    cursor.setUTCMonth(cursor.getUTCMonth()+1);
  }
  return slots;
}
export function frameForMeasurement(frames: EvolutionFrame[], hash: string) {
  return frames.find(frame => frame.measurementHashes.includes(hash));
}
