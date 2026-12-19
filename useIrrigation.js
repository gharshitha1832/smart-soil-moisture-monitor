import { useCallback, useState } from 'react';

export function useIrrigation({ defaultLow = 30, defaultTarget = 60 } = {}) {
  const [mode, setMode] = useState('AUTOMATIC'); // 'AUTOMATIC' | 'MANUAL'
  const [lowThreshold, setLowThreshold] = useState(defaultLow);
  const [targetMoisture, setTargetMoisture] = useState(defaultTarget);
  const [pumpOn, setPumpOn] = useState(false);
  const [irrigationCycles, setIrrigationCycles] = useState(0);
  const [events, setEvents] = useState([]);

  const logPumpEvent = useCallback((action, currentMoisture, activeMode, reason) => {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toLocaleTimeString(),
      action,
      moisture: Number(currentMoisture.toFixed(1)),
      mode: activeMode,
      reason,
    };
    setEvents((prev) => [entry, ...prev].slice(0, 40));
  }, []);

  const switchMode = useCallback(
    (nextMode, currentMoisture) => {
      if (nextMode !== 'AUTOMATIC' && nextMode !== 'MANUAL') return;
      setMode(nextMode);
      // Prevent conflicting states when switching modes
      if (pumpOn) {
        setPumpOn(false);
        logPumpEvent('STOPPED', currentMoisture, nextMode, `Mode switched to ${nextMode}`);
      }
    },
    [pumpOn, logPumpEvent]
  );

  const startManualPump = useCallback(
    (currentMoisture) => {
      if (mode !== 'MANUAL' || pumpOn) return false;
      setPumpOn(true);
      setIrrigationCycles((c) => c + 1);
      logPumpEvent('STARTED', currentMoisture, 'MANUAL', 'Manual operator pump start (Demo Mode)');
      return true;
    },
    [mode, pumpOn, logPumpEvent]
  );

  const stopManualPump = useCallback(
    (currentMoisture) => {
      if (mode !== 'MANUAL' || !pumpOn) return false;
      setPumpOn(false);
      logPumpEvent('STOPPED', currentMoisture, 'MANUAL', 'Manual operator pump stop (Demo Mode)');
      return true;
    },
    [mode, pumpOn, logPumpEvent]
  );

  const evaluateAutoIrrigation = useCallback(
    (currentMoisture, isExperimentRunning) => {
      if (!isExperimentRunning || mode !== 'AUTOMATIC') {
        return { changed: false, nextPumpState: pumpOn };
      }

      if (!pumpOn && currentMoisture < lowThreshold) {
        setPumpOn(true);
        setIrrigationCycles((c) => c + 1);
        logPumpEvent(
          'STARTED',
          currentMoisture,
          'AUTOMATIC',
          `Soil moisture (${currentMoisture}%) < start threshold (${lowThreshold}%)`
        );
        return { changed: true, nextPumpState: true, reason: 'LOW_MOISTURE' };
      }

      if (pumpOn && currentMoisture >= targetMoisture) {
        setPumpOn(false);
        logPumpEvent(
          'STOPPED',
          currentMoisture,
          'AUTOMATIC',
          `Target moisture (${targetMoisture}%) reached`
        );
        return { changed: true, nextPumpState: false, reason: 'TARGET_REACHED' };
      }

      return { changed: false, nextPumpState: pumpOn };
    },
    [mode, pumpOn, lowThreshold, targetMoisture, logPumpEvent]
  );

  const forceStopPump = useCallback(
    (currentMoisture, reason = 'Experiment stopped') => {
      if (pumpOn) {
        setPumpOn(false);
        logPumpEvent('STOPPED', currentMoisture, mode, reason);
      }
    },
    [pumpOn, mode, logPumpEvent]
  );

  const clearEvents = useCallback(() => {
    setEvents([]);
    setIrrigationCycles(0);
  }, []);

  const resetIrrigation = useCallback(
    (low = 30, target = 60) => {
      setMode('AUTOMATIC');
      setLowThreshold(low);
      setTargetMoisture(target);
      setPumpOn(false);
      setIrrigationCycles(0);
      setEvents([]);
    },
    []
  );

  return {
    mode,
    switchMode,
    lowThreshold,
    setLowThreshold,
    targetMoisture,
    setTargetMoisture,
    pumpOn,
    irrigationCycles,
    events,
    startManualPump,
    stopManualPump,
    evaluateAutoIrrigation,
    forceStopPump,
    clearEvents,
    resetIrrigation,
  };
}
