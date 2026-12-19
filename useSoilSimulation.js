import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getSoilCondition, moistureToSensorMetrics } from '../data/labData';

export function useSoilSimulation({ initialBaseline = 42 } = {}) {
  const [baselineMoisture, setBaselineMoisture] = useState(initialBaseline);
  const [moisture, setMoisture] = useState(initialBaseline);
  const [simulationJitter, setSimulationJitter] = useState(true);
  const [lastReadingTime, setLastReadingTime] = useState(null);
  const [history, setHistory] = useState([]);
  const [tankLevel, setTankLevel] = useState(88);

  const baselineRef = useRef(baselineMoisture);
  baselineRef.current = baselineMoisture;

  const moistureRef = useRef(moisture);
  moistureRef.current = moisture;

  const jitterRef = useRef(simulationJitter);
  jitterRef.current = simulationJitter;

  const sensorMetrics = useMemo(() => moistureToSensorMetrics(moisture), [moisture]);
  const soilCondition = useMemo(() => getSoilCondition(moisture), [moisture]);

  const setManualBaseline = useCallback((nextVal) => {
    const clamped = Math.max(0, Math.min(100, Math.round(Number(nextVal) || 0)));
    setBaselineMoisture(clamped);
    setMoisture(clamped);
    setLastReadingTime(new Date().toLocaleTimeString());
  }, []);

  const recordSample = useCallback((currentMoisture, pumpRunning) => {
    const rounded = Number(Math.max(0, Math.min(100, currentMoisture)).toFixed(1));
    const { rawAdc, voltage } = moistureToSensorMetrics(rounded);
    const cond = getSoilCondition(rounded);
    const nowLabel = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });

    setLastReadingTime(nowLabel);
    setHistory((prev) => {
      const next = [
        ...prev,
        {
          time: nowLabel,
          moisture: rounded,
          pumpStatus: pumpRunning ? 1 : 0,
          rawAdc,
          voltage,
          condition: cond.key,
        },
      ];
      return next.length > 50 ? next.slice(-50) : next;
    });
  }, []);

  const stepSimulation = useCallback(
    (pumpRunning) => {
      let nextMoisture = moistureRef.current;

      if (pumpRunning) {
        // Gradual water absorption while pump delivers water
        nextMoisture = Math.min(100, Number((nextMoisture + 3.8).toFixed(1)));
        // Keep baseline synced during active watering so sensor doesn't snap back to dry
        setBaselineMoisture(Math.round(nextMoisture));
        setTankLevel((prev) => Math.max(5, Number((prev - 1.4).toFixed(1))));
      } else if (jitterRef.current) {
        // Small realistic sensor fluctuation around user baseline
        const delta = (Math.random() - 0.5) * 2.2;
        const candidate = baselineRef.current + delta;
        nextMoisture = Math.max(0, Math.min(100, Number(candidate.toFixed(1))));
      } else {
        nextMoisture = baselineRef.current;
      }

      setMoisture(nextMoisture);
      recordSample(nextMoisture, pumpRunning);
      return nextMoisture;
    },
    [recordSample]
  );

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const refillTank = useCallback(() => {
    setTankLevel(100);
  }, []);

  const resetSimulation = useCallback((defaultBaseline = 42) => {
    setBaselineMoisture(defaultBaseline);
    setMoisture(defaultBaseline);
    setLastReadingTime(null);
    setHistory([]);
    setTankLevel(88);
  }, []);

  const stats = useMemo(() => {
    if (history.length === 0) {
      return {
        latest: moisture,
        min: moisture,
        max: moisture,
        avg: moisture,
        samples: 0,
      };
    }
    let min = 100;
    let max = 0;
    let sum = 0;
    for (const pt of history) {
      if (pt.moisture < min) min = pt.moisture;
      if (pt.moisture > max) max = pt.moisture;
      sum += pt.moisture;
    }
    return {
      latest: history[history.length - 1].moisture,
      min: Number(min.toFixed(1)),
      max: Number(max.toFixed(1)),
      avg: Number((sum / history.length).toFixed(1)),
      samples: history.length,
    };
  }, [history, moisture]);

  // Ensure refs stay synchronized if moisture changes externally
  useEffect(() => {
    moistureRef.current = moisture;
  }, [moisture]);

  return {
    baselineMoisture,
    setManualBaseline,
    moisture,
    simulationJitter,
    setSimulationJitter,
    sensorMetrics,
    soilCondition,
    lastReadingTime,
    history,
    stats,
    tankLevel,
    refillTank,
    stepSimulation,
    recordSample,
    clearHistory,
    resetSimulation,
  };
}
