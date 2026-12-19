import { Router } from 'express';
import {
  getThingSpeakStatus,
  resetThingSpeakConfig,
  setThingSpeakConfig,
  uploadToThingSpeak,
} from '../services/thingspeak.js';

const router = Router();

router.get('/status', (_req, res) => {
  res.json({
    ok: true,
    ...getThingSpeakStatus(),
  });
});

router.post('/config', (req, res) => {
  const { channelId, writeApiKey } = req.body || {};
  const status = setThingSpeakConfig({ channelId, writeApiKey });
  res.json({
    ok: true,
    message: 'Cloud configuration updated securely on backend.',
    ...status,
  });
});

router.post('/reset', (_req, res) => {
  const status = resetThingSpeakConfig();
  res.json({
    ok: true,
    ...status,
  });
});

router.post('/upload', async (req, res) => {
  const { moisture, pumpStatus, rawAdc, soilCondition } = req.body || {};

  if (typeof moisture !== 'number' || Number.isNaN(moisture)) {
    return res.status(400).json({
      ok: false,
      error: 'Invalid moisture value provided.',
    });
  }

  const result = await uploadToThingSpeak({
    moisture,
    pumpStatus: Boolean(pumpStatus),
    rawAdc: Number(rawAdc) || 0,
    soilCondition: String(soilCondition || 'MODERATE'),
  });

  if (!result.ok) {
    const statusCode = result.code === 'MISSING_API_KEY' ? 400 : 502;
    return res.status(statusCode).json(result);
  }

  return res.json(result);
});

export default router;
