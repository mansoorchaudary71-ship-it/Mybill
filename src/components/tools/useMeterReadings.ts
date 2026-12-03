/**
 * Shared meter-readings log state, used by the home tracker section
 * and the Meter Reading Tracker tool page. Loads (and, once, migrates
 * the old tool pair into) `mybill_meter_readings_v1` after mount so
 * the server HTML and the first client render match.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import {
  addMeterReading,
  loadMeterReadingsWithMigration,
  saveMeterReadings,
} from "../../utils/meterReadings";
import type { MeterReading } from "../../utils/meterForecast";

export interface MeterLog {
  readings: MeterReading[];
  loaded: boolean;
  migrated: boolean;
  addReading: (date: string, reading: number) => string | null;
  deleteReading: (date: string) => void;
  clearAll: () => void;
}

export function useMeterReadings(): MeterLog {
  const [readings, setReadings] = useState<MeterReading[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [migrated, setMigrated] = useState(false);
  const readingsRef = useRef<MeterReading[]>([]);
  useEffect(() => {
    readingsRef.current = readings;
  }, [readings]);

  useEffect(() => {
    const { readings: initial, migrated: didMigrate } =
      loadMeterReadingsWithMigration();
    readingsRef.current = initial;
    setReadings(initial);
    setMigrated(didMigrate);
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) saveMeterReadings(readings);
  }, [readings, loaded]);

  const addReading = useCallback((date: string, reading: number) => {
    const out = addMeterReading(readingsRef.current, date, reading);
    if (!out.error) {
      readingsRef.current = out.readings;
      setReadings(out.readings);
    }
    return out.error;
  }, []);

  const deleteReading = useCallback((date: string) => {
    setReadings((prev) => prev.filter((r) => r.date !== date));
  }, []);

  const clearAll = useCallback(() => {
    setReadings([]);
  }, []);

  return { readings, loaded, migrated, addReading, deleteReading, clearAll };
}
