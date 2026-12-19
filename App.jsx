import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Bell, CheckCircle2, AlertTriangle, Info } from 'lucide-react';
import { TopToolbar, SideNavigation } from './components/Navbar';
import LabWorkspace from './components/LabWorkspace';
import CircuitView from './components/CircuitView';
import SoilMonitor from './components/SoilMonitor';
import PlantHealth from './components/PlantHealth';
import IrrigationControl from './components/IrrigationControl';
import CloudDashboard from './components/CloudDashboard';
import LiveGraphs from './components/LiveGraphs';
import SerialMonitor from './components/SerialMonitor';
import ExperimentGuide from './components/ExperimentGuide';
import LearnSection from './components/LearnSection';
import ReportSection from './components/ReportSection';
import SettingsSection from './components/SettingsSection';
import { useSoilSimulation } from './hooks/useSoilSimulation';
import { useIrrigation } from './hooks/useIrrigation';
import { EXPERIMENT_STEPS, getSoilCondition, moistureToSensorMetrics } from './data/labData';

const INITIAL_PLACED = {
  esp32: true,
  soilSensor: true,
  breadboard: true,
  relay: true,
  pump: true,
  waterSystem: true,
  plantPot: true,
};

export default function App() {
  const [activeSection, setActiveSection] = useState('virtual-lab');
  const [isRunning, setIsRunning] = useState(false);

  // Workbench hardware placement & wiring state
  const [placedComponents, setPlacedComponents] = useState(INITIAL_PLACED);
  const [isWired, setIsWired] = useState(true);
  const [circuitVerified, setCircuitVerified] = useState(false);
  const [selectedComponentId, setSelectedComponentId] = useState('esp32');

  // Hooks
  const soil = useSoilSimulation({ initialBaseline: 42 });
  const irrigation = useIrrigation({ defaultLow: 30, defaultTarget: 60 });

  // Wi-Fi & Cloud state
  const [wifiSsid, setWifiSsid] = useState('SmartAgro-Lab-WiFi');
  const [wifiStatus, setWifiStatus] = useState('CONNECTED'); // DISCONNECTED | CONNECTING | CONNECTED
  const [wifiSignal, setWifiSignal] = useState(-54);

  const [cloudMode, setCloudMode] = useState('SIMULATION'); // SIMULATION | REAL
  const [channelIdInput, setChannelIdInput] = useState('2489102');
  const [writeKeyInput, setWriteKeyInput] = useState('');
  const [backendConfiguredInfo, setBackendConfiguredInfo] = useState(null);
  const [cloudStats, setCloudStats] = useState({
    successCount: 0,
    failCount: 0,
    lastUploadTime: null,
    lastError: null,
  });
  const [uploadHistory, setUploadHistory] = useState([]);

  // Serial Logs & Toasts
  const [serialLogs, setSerialLogs] = useState([
    {
      id: 'boot-1',
      timestamp: new Date().toLocaleTimeString(),
      level: 'INFO',
      message: 'SmartAgro Virtual ESP32 Lab ready. Place/verify components and press Start Experiment.',
    },
  ]);
  const [toasts, setToasts] = useState([]);

  // Guide step manual overrides / achievements
  const [achievedSteps, setAchievedSteps] = useState({
    8: true,
    9: true,
  });

  // Refs for clean interval execution without stale closures or duplicate timers
  const tickCountRef = useRef(0);
  const wifiTimerRef = useRef(null);

  const addToast = useCallback((text, tone = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, text, tone }].slice(-4));
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const appendSerial = useCallback((message, level = 'INFO') => {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toLocaleTimeString(),
      level,
      message,
    };
    setSerialLogs((prev) => [...prev.slice(-180), entry]);
  }, []);

  // Fetch initial backend cloud config status (masked)
  useEffect(() => {
    fetch('/api/cloud/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.ok) {
          setBackendConfiguredInfo(data);
          if (data.channelId) setChannelIdInput(data.channelId);
        }
      })
      .catch(() => {
        // Backend optional in pure frontend preview; simulation works standalone
      });
  }, []);

  // Track section visits for guide
  useEffect(() => {
    if (activeSection === 'live-graphs') {
      setAchievedSteps((prev) => ({ ...prev, 15: true }));
    }
  }, [activeSection]);

  // Upload telemetry packet (Simulated or Real ThingSpeak Proxy)
  const transmitTelemetry = useCallback(
    async (moistureVal, pumpStateVal) => {
      if (wifiStatus !== 'CONNECTED') {
        setCloudStats((prev) => ({
          ...prev,
          failCount: prev.failCount + 1,
          lastError: 'Wi-Fi disconnected',
        }));
        appendSerial('Cloud upload skipped: ESP32 Wi-Fi is disconnected.', 'ERROR');
        return;
      }

      const { rawAdc, voltage } = moistureToSensorMetrics(moistureVal);
      const cond = getSoilCondition(moistureVal);
      appendSerial('Uploading data to cloud...', 'CLOUD');

      let uploadOk = true;
      let entryId = null;
      let errorMsg = null;

      if (cloudMode === 'REAL') {
        try {
          const resp = await fetch('/api/cloud/upload', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              moisture: moistureVal,
              pumpStatus: pumpStateVal,
              rawAdc,
              soilCondition: cond.key,
            }),
          });
          const data = await resp.json();
          if (!resp.ok || !data.ok) {
            uploadOk = false;
            errorMsg = data.error || `HTTP ${resp.status}`;
          } else {
            entryId = data.entryId;
          }
        } catch (err) {
          uploadOk = false;
          errorMsg = err.message || 'Backend unreachable';
        }
      } else {
        // Simulated ThingSpeak upload + optional backend session telemetry log
        entryId = 1000 + Math.floor(Math.random() * 9000);
        fetch('/api/sensor/telemetry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            moisture: moistureVal,
            rawAdc,
            voltage,
            soilCondition: cond.key,
            pumpStatus: pumpStateVal,
            mode: irrigation.mode,
            source: 'SIMULATED',
          }),
        }).catch(() => {});
      }

      const nowStr = new Date().toLocaleTimeString();

      setUploadHistory((prev) =>
        [
          {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            timestamp: nowStr,
            mode: cloudMode,
            moisture: Number(moistureVal.toFixed(1)),
            pumpStatus: pumpStateVal,
            rawAdc,
            ok: uploadOk,
            entryId,
            error: errorMsg,
          },
          ...prev,
        ].slice(0, 40)
      );

      if (uploadOk) {
        setCloudStats((prev) => ({
          ...prev,
          successCount: prev.successCount + 1,
          lastUploadTime: nowStr,
          lastError: null,
        }));
        setAchievedSteps((prev) => ({ ...prev, 14: true }));
        appendSerial(
          `Data uploaded successfully (${cloudMode === 'REAL' ? 'ThingSpeak' : 'Simulated Cloud'} #${entryId}).`,
          'CLOUD'
        );
      } else {
        setCloudStats((prev) => ({
          ...prev,
          failCount: prev.failCount + 1,
          lastError: errorMsg,
        }));
        appendSerial(`Cloud upload failed: ${errorMsg}`, 'ERROR');
      }
    },
    [wifiStatus, cloudMode, irrigation.mode, appendSerial]
  );

  // Latest state ref for stable single-timer simulation loop
  const simContextRef = useRef({});
  simContextRef.current = {
    pumpOn: irrigation.pumpOn,
    stepSimulation: soil.stepSimulation,
    evaluateAutoIrrigation: irrigation.evaluateAutoIrrigation,
    transmitTelemetry,
    appendSerial,
    addToast,
  };

  // Single simulation interval when isRunning === true
  useEffect(() => {
    if (!isRunning) return undefined;

    const intervalId = setInterval(() => {
      const ctx = simContextRef.current;
      tickCountRef.current += 1;

      const nextMoisture = ctx.stepSimulation(ctx.pumpOn);
      const cond = getSoilCondition(nextMoisture);

      ctx.appendSerial(`Reading analog sensor values... Soil moisture: ${nextMoisture.toFixed(1)}%`);
      ctx.appendSerial(
        `Soil condition: ${cond.key}`,
        cond.key === 'DRY' ? 'WARN' : cond.key === 'WET' ? 'SUCCESS' : 'INFO'
      );
      setAchievedSteps((prev) => ({ ...prev, 11: true }));

      const autoResult = ctx.evaluateAutoIrrigation(nextMoisture, true);
      if (autoResult.changed) {
        if (autoResult.nextPumpState) {
          ctx.appendSerial('Automatic irrigation activated.', 'WARN');
          ctx.appendSerial('Relay status: ON (GPIO 26 HIGH)', 'SUCCESS');
          ctx.appendSerial('Water pump started (Simulated Demo Mode).', 'SUCCESS');
          ctx.addToast(`Dry soil (${nextMoisture.toFixed(1)}%) — Automatic pump started!`, 'warn');
          setAchievedSteps((prev) => ({ ...prev, 12: true, 13: true }));
        } else {
          ctx.appendSerial('Target moisture reached.', 'SUCCESS');
          ctx.appendSerial('Relay status: OFF (GPIO 26 LOW)', 'INFO');
          ctx.appendSerial('Water pump stopped.', 'INFO');
          ctx.addToast(`Target moisture reached (${nextMoisture.toFixed(1)}%) — Pump stopped.`, 'success');
          setAchievedSteps((prev) => ({ ...prev, 12: true, 13: true }));
        }
      }

      // Upload telemetry every 2 ticks (~4 seconds)
      if (tickCountRef.current % 2 === 0) {
        ctx.transmitTelemetry(nextMoisture, autoResult.nextPumpState);
      }
    }, 2000);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  // Experiment Controls
  const handleStartExperiment = () => {
    if (!placedComponents.esp32 || !placedComponents.soilSensor) {
      addToast('Place ESP32 and Soil Moisture Sensor before starting!', 'warn');
      appendSerial('Startup blocked: missing ESP32 or Soil Moisture Sensor on workbench.', 'ERROR');
      return;
    }
    setIsRunning(true);
    setAchievedSteps((prev) => ({ ...prev, 10: true }));
    appendSerial('Initializing ESP32...', 'INFO');
    appendSerial('Initializing soil moisture sensor on GPIO 34...', 'INFO');
    appendSerial('Soil moisture sensor connected.', 'SUCCESS');
    appendSerial(`Irrigation controller active in ${irrigation.mode} mode.`, 'INFO');
    addToast('Experiment started — Live telemetry & irrigation loop active.', 'success');

    // Immediate initial sample
    soil.recordSample(soil.moisture, irrigation.pumpOn);
  };

  const handleStopExperiment = () => {
    setIsRunning(false);
    irrigation.forceStopPump(soil.moisture, 'Experiment stopped by user');
    appendSerial('Experiment stopped. Timers & automatic irrigation halted.', 'WARN');
    addToast('Experiment paused.', 'info');
  };

  const handleResetExperiment = () => {
    setIsRunning(false);
    tickCountRef.current = 0;
    soil.resetSimulation(42);
    irrigation.resetIrrigation(30, 60);
    setCloudStats({
      successCount: 0,
      failCount: 0,
      lastUploadTime: null,
      lastError: null,
    });
    setUploadHistory([]);
    setSerialLogs([
      {
        id: `reset-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        level: 'INFO',
        message: 'Laboratory reset to default baseline (42%). Ready for new experiment.',
      },
    ]);
    addToast('Laboratory reset to default state.', 'info');
  };

  // Workbench Handlers
  const handleToggleComponent = (compId) => {
    setPlacedComponents((prev) => {
      const next = { ...prev, [compId]: !prev[compId] };
      return next;
    });
    setCircuitVerified(false);
  };

  const handlePlaceAll = () => {
    setPlacedComponents(INITIAL_PLACED);
    addToast('All 7 hardware modules placed on the workbench.', 'success');
  };

  const handleAutoWire = () => {
    setPlacedComponents(INITIAL_PLACED);
    setIsWired(true);
    setAchievedSteps((prev) => ({ ...prev, 5: true }));
    appendSerial('Jumper wires routed: Sensor(AO->GPIO34), Relay(IN->GPIO26), Pump Loop.', 'INFO');
    addToast('All color-coded jumper cables connected.', 'success');
  };

  const handleVerifyCircuit = () => {
    const allPlaced = Object.values(placedComponents).every(Boolean);
    if (!allPlaced || !isWired) {
      setCircuitVerified(false);
      addToast('Place all components and wire jumpers before verification.', 'warn');
      appendSerial('Circuit check failed: incomplete hardware or wiring.', 'ERROR');
      return;
    }
    setCircuitVerified(true);
    setAchievedSteps((prev) => ({ ...prev, 5: true, 6: true }));
    appendSerial('Circuit diagnostics passed: 3V3, GND, GPIO 34, GPIO 26, and Relay PSU verified.', 'SUCCESS');
    addToast('Circuit verified! All connections match ESP32 pinout.', 'success');
  };

  // Manual Pump Controls
  const handleStartManualPump = () => {
    const started = irrigation.startManualPump(soil.moisture);
    if (started) {
      setAchievedSteps((prev) => ({ ...prev, 12: true, 13: true }));
      appendSerial('Manual override: Relay ON (GPIO 26 HIGH). Water pump started (Demo Mode).', 'SUCCESS');
      addToast('Manual water pump started (Simulated Demo Mode).', 'info');
    }
  };

  const handleStopManualPump = () => {
    const stopped = irrigation.stopManualPump(soil.moisture);
    if (stopped) {
      appendSerial('Manual override: Relay OFF (GPIO 26 LOW). Water pump stopped.', 'INFO');
      addToast('Manual water pump stopped.', 'info');
    }
  };

  // Wi-Fi handlers (never log passwords)
  const handleConnectWifi = () => {
    if (!wifiSsid.trim()) {
      addToast('Please enter a simulated Wi-Fi SSID first.', 'warn');
      return;
    }
    if (wifiTimerRef.current) clearTimeout(wifiTimerRef.current);
    setWifiStatus('CONNECTING');
    appendSerial(`Connecting ESP32 Wi-Fi to SSID "${wifiSsid}"...`, 'INFO');
    wifiTimerRef.current = setTimeout(() => {
      setWifiStatus('CONNECTED');
      setWifiSignal(-50 - Math.floor(Math.random() * 12));
      setAchievedSteps((prev) => ({ ...prev, 7: true }));
      appendSerial(`Wi-Fi connected to "${wifiSsid}" (IP: 192.168.1.142).`, 'SUCCESS');
      addToast(`Connected to Wi-Fi "${wifiSsid}"`, 'success');
    }, 900);
  };

  const handleDisconnectWifi = () => {
    if (wifiTimerRef.current) clearTimeout(wifiTimerRef.current);
    setWifiStatus('DISCONNECTED');
    appendSerial('ESP32 Wi-Fi disconnected.', 'WARN');
    addToast('Wi-Fi disconnected.', 'warn');
  };

  useEffect(() => {
    return () => {
      if (wifiTimerRef.current) clearTimeout(wifiTimerRef.current);
    };
  }, []);

  // Backend Cloud Config Save
  const handleSaveBackendCloudConfig = async () => {
    try {
      const resp = await fetch('/api/cloud/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channelId: channelIdInput,
          writeApiKey: writeKeyInput,
        }),
      });
      const data = await resp.json();
      if (data.ok) {
        setBackendConfiguredInfo(data);
        setWriteKeyInput(''); // clear raw input from frontend state once saved on backend
        appendSerial('ThingSpeak credentials saved securely on backend proxy.', 'CLOUD');
        addToast('Cloud credentials stored securely on backend.', 'success');
      }
    } catch {
      appendSerial('Failed to reach backend proxy to save credentials.', 'ERROR');
      addToast('Backend server unavailable on port 5000.', 'warn');
    }
  };

  const handleResetAllSettings = () => {
    handleResetExperiment();
    soil.setSimulationJitter(true);
    setWifiSsid('SmartAgro-Lab-WiFi');
    setWifiStatus('CONNECTED');
    setCloudMode('SIMULATION');
    setChannelIdInput('2489102');
    setWriteKeyInput('');
    fetch('/api/cloud/reset', { method: 'POST' }).catch(() => {});
    addToast('All laboratory settings restored to defaults.', 'info');
  };

  // Compute Experiment Guide completed step map dynamically
  const completedStepsMap = useMemo(() => {
    return {
      1: Boolean(placedComponents.esp32),
      2: Boolean(placedComponents.soilSensor),
      3: Boolean(placedComponents.relay),
      4: Boolean(placedComponents.pump && placedComponents.waterSystem),
      5: Boolean(isWired || achievedSteps[5]),
      6: Boolean(circuitVerified || achievedSteps[6]),
      7: Boolean(wifiStatus === 'CONNECTED' || achievedSteps[7]),
      8: Boolean(achievedSteps[8]),
      9: Boolean(achievedSteps[9]),
      10: Boolean(isRunning || achievedSteps[10]),
      11: Boolean(soil.history.length > 0 || achievedSteps[11]),
      12: Boolean(irrigation.irrigationCycles > 0 || achievedSteps[12]),
      13: Boolean(irrigation.events.length > 0 || achievedSteps[13]),
      14: Boolean(cloudStats.successCount > 0 || achievedSteps[14]),
      15: Boolean(achievedSteps[15]),
    };
  }, [
    placedComponents,
    isWired,
    circuitVerified,
    wifiStatus,
    isRunning,
    soil.history.length,
    irrigation.irrigationCycles,
    irrigation.events.length,
    cloudStats.successCount,
    achievedSteps,
  ]);

  const completedStepsCount = EXPERIMENT_STEPS.filter((s) => completedStepsMap[s.id]).length;

  return (
    <div className="lab-shell">
      <TopToolbar
        isRunning={isRunning}
        onStart={handleStartExperiment}
        onStop={handleStopExperiment}
        onReset={handleResetExperiment}
        moisture={soil.moisture}
        soilCondition={soil.soilCondition}
        pumpOn={irrigation.pumpOn}
        wifiStatus={wifiStatus}
        cloudMode={cloudMode}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      <div className="app-body">
        <SideNavigation
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          completedStepsCount={completedStepsCount}
          totalSteps={EXPERIMENT_STEPS.length}
        />

        <main className="main-stage">
          {activeSection === 'virtual-lab' && (
            <LabWorkspace
              placedComponents={placedComponents}
              onToggleComponent={handleToggleComponent}
              onPlaceAll={handlePlaceAll}
              isWired={isWired}
              onAutoWire={handleAutoWire}
              circuitVerified={circuitVerified}
              onVerifyCircuit={handleVerifyCircuit}
              selectedComponentId={selectedComponentId}
              onSelectComponent={setSelectedComponentId}
              isRunning={isRunning}
              moisture={soil.moisture}
              baselineMoisture={soil.baselineMoisture}
              onChangeMoisture={soil.setManualBaseline}
              sensorMetrics={soil.sensorMetrics}
              soilCondition={soil.soilCondition}
              pumpOn={irrigation.pumpOn}
              mode={irrigation.mode}
              onSwitchMode={(m) => irrigation.switchMode(m, soil.moisture)}
              onStartManualPump={handleStartManualPump}
              onStopManualPump={handleStopManualPump}
              wifiStatus={wifiStatus}
              tankLevel={soil.tankLevel}
              lowThreshold={irrigation.lowThreshold}
              targetMoisture={irrigation.targetMoisture}
            />
          )}

          {activeSection === 'circuit-design' && (
            <CircuitView
              isWired={isWired}
              onAutoWire={handleAutoWire}
              circuitVerified={circuitVerified}
              onVerifyCircuit={handleVerifyCircuit}
            />
          )}

          {activeSection === 'soil-monitor' && (
            <SoilMonitor
              moisture={soil.moisture}
              baselineMoisture={soil.baselineMoisture}
              onChangeMoisture={soil.setManualBaseline}
              sensorMetrics={soil.sensorMetrics}
              soilCondition={soil.soilCondition}
              lastReadingTime={soil.lastReadingTime}
              isRunning={isRunning}
              simulationJitter={soil.simulationJitter}
              onToggleJitter={soil.setSimulationJitter}
            />
          )}

          {activeSection === 'plant-health' && (
            <PlantHealth
              moisture={soil.moisture}
              soilCondition={soil.soilCondition}
              pumpOn={irrigation.pumpOn}
              onChangeMoisture={soil.setManualBaseline}
            />
          )}

          {activeSection === 'irrigation-control' && (
            <IrrigationControl
              mode={irrigation.mode}
              onSwitchMode={(m) => irrigation.switchMode(m, soil.moisture)}
              lowThreshold={irrigation.lowThreshold}
              onChangeLowThreshold={irrigation.setLowThreshold}
              targetMoisture={irrigation.targetMoisture}
              onChangeTargetMoisture={irrigation.setTargetMoisture}
              pumpOn={irrigation.pumpOn}
              onStartManualPump={handleStartManualPump}
              onStopManualPump={handleStopManualPump}
              moisture={soil.moisture}
              soilCondition={soil.soilCondition}
              tankLevel={soil.tankLevel}
              onRefillTank={soil.refillTank}
              irrigationCycles={irrigation.irrigationCycles}
              events={irrigation.events}
              isRunning={isRunning}
            />
          )}

          {activeSection === 'cloud-dashboard' && (
            <CloudDashboard
              wifiSsid={wifiSsid}
              onChangeWifiSsid={setWifiSsid}
              wifiStatus={wifiStatus}
              wifiSignal={wifiSignal}
              onConnectWifi={handleConnectWifi}
              onDisconnectWifi={handleDisconnectWifi}
              cloudMode={cloudMode}
              onChangeCloudMode={setCloudMode}
              cloudStatus={wifiStatus === 'CONNECTED' ? 'CONNECTED' : 'OFFLINE'}
              cloudStats={cloudStats}
              uploadHistory={uploadHistory}
              onManualUpload={() => transmitTelemetry(soil.moisture, irrigation.pumpOn)}
              channelIdInput={channelIdInput}
              onChangeChannelId={setChannelIdInput}
              writeKeyInput={writeKeyInput}
              onChangeWriteKey={setWriteKeyInput}
              onSaveBackendCloudConfig={handleSaveBackendCloudConfig}
              backendConfiguredInfo={backendConfiguredInfo}
            />
          )}

          {activeSection === 'live-graphs' && (
            <LiveGraphs
              history={soil.history}
              stats={soil.stats}
              irrigationCycles={irrigation.irrigationCycles}
              events={irrigation.events}
              onClearGraphData={() => {
                soil.clearHistory();
                irrigation.clearEvents();
                addToast('Live graph data cleared.', 'info');
              }}
            />
          )}

          {activeSection === 'serial-monitor' && (
            <SerialMonitor
              logs={serialLogs}
              onClearLogs={() => setSerialLogs([])}
              isRunning={isRunning}
            />
          )}

          {activeSection === 'experiment-guide' && (
            <ExperimentGuide
              completedStepsMap={completedStepsMap}
              onToggleStepManual={(id) =>
                setAchievedSteps((prev) => ({ ...prev, [id]: !prev[id] }))
              }
              onNavigate={setActiveSection}
            />
          )}

          {activeSection === 'learn' && <LearnSection />}

          {activeSection === 'report' && (
            <ReportSection
              moisture={soil.moisture}
              soilCondition={soil.soilCondition}
              stats={soil.stats}
              history={soil.history}
              events={irrigation.events}
              irrigationCycles={irrigation.irrigationCycles}
              lowThreshold={irrigation.lowThreshold}
              targetMoisture={irrigation.targetMoisture}
              mode={irrigation.mode}
              wifiSsid={wifiSsid}
              cloudMode={cloudMode}
              cloudStats={cloudStats}
            />
          )}

          {activeSection === 'settings' && (
            <SettingsSection
              simulationJitter={soil.simulationJitter}
              onToggleJitter={soil.setSimulationJitter}
              baselineMoisture={soil.baselineMoisture}
              onChangeMoisture={soil.setManualBaseline}
              lowThreshold={irrigation.lowThreshold}
              onChangeLowThreshold={irrigation.setLowThreshold}
              targetMoisture={irrigation.targetMoisture}
              onChangeTargetMoisture={irrigation.setTargetMoisture}
              mode={irrigation.mode}
              onSwitchMode={(m) => irrigation.switchMode(m, soil.moisture)}
              wifiSsid={wifiSsid}
              onChangeWifiSsid={setWifiSsid}
              cloudMode={cloudMode}
              onChangeCloudMode={setCloudMode}
              channelIdInput={channelIdInput}
              onChangeChannelId={setChannelIdInput}
              writeKeyInput={writeKeyInput}
              onChangeWriteKey={setWriteKeyInput}
              onSaveBackendCloudConfig={handleSaveBackendCloudConfig}
              onResetAllSettings={handleResetAllSettings}
            />
          )}
        </main>
      </div>

      {/* Live Toast Notifications */}
      <div className="toast-stack" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="toast-item">
            {t.tone === 'success' ? (
              <CheckCircle2 size={16} color="#22c55e" />
            ) : t.tone === 'warn' ? (
              <AlertTriangle size={16} color="#f59e0b" />
            ) : (
              <Info size={16} color="#00d8ff" />
            )}
            <span>{t.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
