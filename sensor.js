import { Router } from 'express';

const router = Router();
const MAX_RECORDS = 150;
let telemetryLog = [];

router.get('/telemetry', (_req, res) => {
  res.json({
    ok: true,
    count: telemetryLog.length,
    records: telemetryLog,
  });
});

router.post('/telemetry', (req, res) => {
  const { moisture, rawAdc, voltage, soilCondition, pumpStatus, mode, source } = req.body || {};
  if (typeof moisture !== 'number' || Number.isNaN(moisture)) {
    return res.status(400).json({ ok: false, error: 'Numeric moisture value is required.' });
  }

  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    moisture: Number(moisture.toFixed(1)),
    rawAdc: Math.round(Number(rawAdc) || 0),
    voltage: Number(Number(voltage || 0).toFixed(2)),
    soilCondition: String(soilCondition || 'MODERATE'),
    pumpStatus: Boolean(pumpStatus),
    mode: mode === 'MANUAL' ? 'MANUAL' : 'AUTOMATIC',
    source: source === 'REAL_CLOUD' ? 'REAL_CLOUD' : 'SIMULATED',
  };

  telemetryLog.push(entry);
  if (telemetryLog.length > MAX_RECORDS) {
    telemetryLog = telemetryLog.slice(-MAX_RECORDS);
  }

  return res.json({ ok: true, entry });
});

router.delete('/telemetry', (_req, res) => {
  telemetryLog = [];
  res.json({ ok: true, cleared: true });
});

export default router;
