import React from 'react';
import { Download, FileText, Printer } from 'lucide-react';
import { CIRCUIT_CONNECTIONS } from '../data/labData';

export default function ReportSection({
  moisture,
  soilCondition,
  stats,
  history,
  events,
  irrigationCycles,
  lowThreshold,
  targetMoisture,
  mode,
  wifiSsid,
  cloudMode,
  cloudStats,
}) {
  const sampleReadings =
    history.length > 0
      ? history.slice(-10)
      : [
          { time: 'Sample 1', moisture: 22.0, rawAdc: 3469, voltage: 2.8, condition: 'DRY', pumpStatus: 1 },
          { time: 'Sample 2', moisture: 34.5, rawAdc: 3114, voltage: 2.51, condition: 'MODERATE', pumpStatus: 1 },
          { time: 'Sample 3', moisture: 48.0, rawAdc: 2729, voltage: 2.2, condition: 'MODERATE', pumpStatus: 1 },
          { time: 'Sample 4', moisture: 61.5, rawAdc: 2345, voltage: 1.89, condition: 'WET', pumpStatus: 0 },
        ];

  const downloadReport = () => {
    const lines = [
      '========================================================================',
      'ACADEMIC EXPERIMENT REPORT - VIRTUAL SMART AGRICULTURE IoT LABORATORY',
      '========================================================================',
      `Generated: ${new Date().toLocaleString()}`,
      '',
      '1. EXPERIMENT TITLE',
      'IoT-Based Smart Soil Moisture Monitoring and Automatic Irrigation System Using ESP32, Soil Moisture Sensor and Cloud Monitoring.',
      '',
      '2. AIM',
      'To design, simulate, and validate an ESP32-based IoT soil moisture monitoring and closed-loop automatic irrigation system with ThingSpeak cloud telemetry.',
      '',
      '3. INTRODUCTION',
      'Traditional irrigation wastes water due to manual scheduling. This IoT laboratory monitors real-time soil moisture via an analog probe connected to an ESP32 microcontroller, activates a relay-isolated DC pump when soil becomes dry, and streams live telemetry to the cloud.',
      '',
      '4. COMPONENTS REQUIRED',
      '- ESP32 DevKit V1 (30-Pin Wi-Fi Microcontroller)',
      '- Soil Moisture Sensor Module (Fork Probe + LM393 Comparator)',
      '- 830-Point Solderless Breadboard & Jumper Wires',
      '- 5V Single-Channel Optocoupler Relay Module',
      '- Miniature Submersible DC Water Pump (5V-12V) + External PSU',
      '- Water Reservoir Tank, Silicone Irrigation Pipe & Plant Soil Pot',
      '',
      '5. CIRCUIT CONNECTIONS',
      ...CIRCUIT_CONNECTIONS.map((c) => `- ${c.from} -> ${c.to} (${c.colorName}, ${c.signalType})`),
      '',
      '6. LIVE SESSION TELEMETRY SUMMARY',
      `- Operating Mode: ${mode}`,
      `- Start Pump Threshold: < ${lowThreshold}% | Target Stop Threshold: >= ${targetMoisture}%`,
      `- Current Moisture: ${moisture.toFixed(1)}% (${soilCondition.label})`,
      `- Min / Avg / Max Moisture: ${stats.min}% / ${stats.avg}% / ${stats.max}%`,
      `- Total Irrigation Cycles Observed: ${irrigationCycles}`,
      `- Wi-Fi SSID: ${wifiSsid} | Cloud Mode: ${cloudMode} | Successful Uploads: ${cloudStats.successCount}`,
      '',
      '7. SOIL MOISTURE OBSERVATION TABLE',
      'Time | Moisture (%) | Raw ADC | Voltage (V) | Condition | Pump',
      ...sampleReadings.map(
        (r) =>
          `${r.time} | ${r.moisture}% | ${r.rawAdc} | ${r.voltage}V | ${r.condition} | ${
            r.pumpStatus ? 'ON' : 'OFF'
          }`
      ),
      '',
      '8. RESULT & CONCLUSION',
      'The virtual ESP32 soil moisture and automatic irrigation system accurately detects DRY (0-30%), MODERATE (31-60%), and WET (61-100%) soil states, actuates the relay-controlled DC pump automatically without GPIO overload, and uploads telemetry to ThingSpeak.',
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SmartAgro-IoT-Experiment-Report-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="lab-panel">
        <div className="panel-header">
          <div>
            <div className="panel-title">
              <FileText size={18} color="#00d8ff" />
              Complete B.Tech / Engineering Experiment Report
            </div>
            <div className="panel-subtitle">
              Automatically populated with live readings, pump logs, and cloud statistics from your session
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="button" className="btn btn-cyan" onClick={downloadReport}>
              <Download size={14} /> Download Report (.txt)
            </button>
            <button type="button" className="btn" onClick={() => window.print()}>
              <Printer size={14} /> Print / PDF
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem', fontSize: '0.85rem', lineHeight: 1.65, color: 'var(--text-secondary)' }}>
          <section>
            <h3 style={{ color: '#67e8f9', marginBottom: '0.25rem' }}>1. Experiment Title</h3>
            <p>
              IoT-Based Smart Soil Moisture Monitoring and Automatic Irrigation System Using ESP32,
              Soil Moisture Sensor and Cloud Monitoring.
            </p>
          </section>

          <section>
            <h3 style={{ color: '#67e8f9', marginBottom: '0.25rem' }}>2. Aim &amp; 3. Introduction</h3>
            <p>
              <strong>Aim:</strong> To monitor soil moisture continuously using an ESP32 and analog
              soil moisture sensor, automate drip irrigation via a relay-switched DC pump, and stream
              live telemetry to ThingSpeak Cloud.
            </p>
            <p style={{ marginTop: '0.35rem' }}>
              <strong>Introduction:</strong> Water scarcity and manual over-watering severely affect
              crop yield. Precision smart agriculture leverages embedded sensors and closed-loop
              control so crops receive water strictly when root-zone moisture falls below optimal
              thresholds.
            </p>
          </section>

          <section className="grid-2">
            <div className="stat-box">
              <h3 style={{ color: '#67e8f9', fontSize: '0.9rem', marginBottom: '0.4rem' }}>
                4. Components Required &amp; 5. Hardware Description
              </h3>
              <ul style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <li>ESP32 DevKit V1 (30-pin dual-core MCU with 12-bit ADC &amp; Wi-Fi)</li>
                <li>Soil Moisture Sensor (Conductive fork probe + LM393 comparator)</li>
                <li>5V Single-Channel Optocoupler Relay Module</li>
                <li>Miniature DC Submersible Water Pump (5V–12V external PSU)</li>
                <li>830-Point Breadboard, Jumper Wires, Reservoir Tank &amp; Silicone Pipe</li>
              </ul>
            </div>

            <div className="stat-box">
              <h3 style={{ color: '#67e8f9', fontSize: '0.9rem', marginBottom: '0.4rem' }}>
                6. Software Requirements &amp; 7. Theory
              </h3>
              <ul style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <li>Frontend Lab: React 18, Vite, Recharts, Lucide Icons</li>
                <li>Backend Proxy: Node.js + Express + ThingSpeak REST API</li>
                <li>Firmware Logic: Arduino/ESP32 12-bit ADC sampling on GPIO 34</li>
                <li>Theory: Moisture lowers soil resistance, shifting AO voltage (0–3.3V)</li>
                <li>Hysteresis Control: Start &lt;{lowThreshold}% and Stop ≥{targetMoisture}%</li>
              </ul>
            </div>
          </section>

          <section>
            <h3 style={{ color: '#67e8f9', marginBottom: '0.4rem' }}>
              8. Circuit Connections &amp; 9. Block Diagram / 10. System Architecture
            </h3>
            <div
              style={{
                padding: '0.8rem',
                borderRadius: '10px',
                background: 'rgba(0, 216, 255, 0.06)',
                border: '1px solid rgba(0, 216, 255, 0.2)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: '#e0f2fe',
                marginBottom: '0.7rem',
              }}
            >
              [Soil Moisture Sensor] ➔ (AO → GPIO 34) ➔ [ESP32 Dual-Core MCU] ➔ (GPIO 26) ➔ [5V Relay] ➔ [DC Water Pump]
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;↳ (2.4 GHz Wi-Fi) ➔ [Backend Proxy] ➔ [ThingSpeak Cloud &amp; Live Graphs]
            </div>
          </section>

          <section className="grid-2">
            <div className="stat-box">
              <h3 style={{ color: '#67e8f9', fontSize: '0.9rem', marginBottom: '0.4rem' }}>
                11. Working Principle &amp; 12. Procedure
              </h3>
              <p>
                ESP32 samples GPIO 34 periodically, maps ADC values (4095–1250) to 0–100%, classifies
                soil as DRY / MODERATE / WET, drives GPIO 26 HIGH when dry to run the isolated pump,
                stops at target moisture, and logs telemetry to the cloud.
              </p>
            </div>
            <div className="stat-box">
              <h3 style={{ color: '#67e8f9', fontSize: '0.9rem', marginBottom: '0.4rem' }}>
                13. Algorithm
              </h3>
              <pre className="font-mono" style={{ fontSize: '0.74rem', color: '#a7f3d0', whiteSpace: 'pre-wrap' }}>
{`1. Initialize ESP32, GPIO 34 (Input), GPIO 26 (Output), Wi-Fi.
2. Read rawAdc = analogRead(34); moisture = map(rawAdc, 4095, 1250, 0, 100).
3. If mode == AUTOMATIC:
     If moisture < ${lowThreshold}% -> digitalWrite(26, HIGH) [Pump ON]
     If moisture >= ${targetMoisture}% -> digitalWrite(26, LOW) [Pump OFF]
4. Transmit {field1: moisture, field2: pumpState} to ThingSpeak.
5. Repeat every sampling interval.`}
              </pre>
            </div>
          </section>

          <section>
            <h3 style={{ color: '#67e8f9', marginBottom: '0.4rem' }}>
              14. Sample Observations &amp; 15. Soil Moisture Readings Table
            </h3>
            <div className="lab-table-wrap">
              <table className="lab-table">
                <thead>
                  <tr>
                    <th>Timestamp</th>
                    <th>Moisture (%)</th>
                    <th>Raw ADC</th>
                    <th>Analog Voltage</th>
                    <th>Soil Condition</th>
                    <th>Pump State</th>
                  </tr>
                </thead>
                <tbody>
                  {sampleReadings.map((r, i) => (
                    <tr key={`${r.time}-${i}`}>
                      <td className="font-mono">{r.time}</td>
                      <td className="font-mono">{r.moisture}%</td>
                      <td className="font-mono">{r.rawAdc}</td>
                      <td className="font-mono">{r.voltage} V</td>
                      <td>{r.condition}</td>
                      <td>{r.pumpStatus ? 'ON' : 'OFF'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h3 style={{ color: '#67e8f9', marginBottom: '0.35rem' }}>
              16. Pump Observations &amp; 17. Live Virtual Lab State Summary
            </h3>
            <p>
              Recorded Cycles: <strong>{irrigationCycles}</strong> · Logged Pump Events:{' '}
              <strong>{events.length}</strong> · Session Moisture Range:{' '}
              <strong>
                {stats.min}% – {stats.max}% (Avg {stats.avg}%)
              </strong>{' '}
              · Cloud Uploads: <strong>{cloudStats.successCount} succeeded</strong> ({cloudMode} Mode).
            </p>
          </section>

          <section className="grid-3">
            <div className="stat-box">
              <h3 style={{ color: '#34d399', fontSize: '0.88rem', marginBottom: '0.35rem' }}>
                18. Applications
              </h3>
              <p style={{ fontSize: '0.78rem' }}>
                Smart greenhouses, automated terrace gardens, precision drip farming, nursery
                hydration monitoring, and golf-course turf management.
              </p>
            </div>
            <div className="stat-box">
              <h3 style={{ color: '#00d8ff', fontSize: '0.88rem', marginBottom: '0.35rem' }}>
                19. Advantages
              </h3>
              <p style={{ fontSize: '0.78rem' }}>
                Reduces water wastage, eliminates manual intervention, protects pumps via hysteresis,
                and enables remote cloud visibility.
              </p>
            </div>
            <div className="stat-box">
              <h3 style={{ color: '#fbbf24', fontSize: '0.88rem', marginBottom: '0.35rem' }}>
                20. Limitations
              </h3>
              <p style={{ fontSize: '0.78rem' }}>
                Resistive probes corrode over long deployments (capacitive probes recommended);
                depends on Wi-Fi availability for live cloud uploads.
              </p>
            </div>
          </section>

          <section>
            <h3 style={{ color: '#67e8f9', marginBottom: '0.25rem' }}>
              21. Result &amp; 22. Conclusion
            </h3>
            <p>
              <strong>Result:</strong> The Virtual Smart Agriculture IoT Laboratory successfully
              simulated ESP32 soil moisture sensing, relay-controlled automatic/manual irrigation,
              plant health feedback, and ThingSpeak cloud logging.
            </p>
            <p style={{ marginTop: '0.3rem' }}>
              <strong>Conclusion:</strong> Combining ESP32 edge automation with cloud analytics
              delivers a reliable, scalable, and water-efficient smart irrigation architecture.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
