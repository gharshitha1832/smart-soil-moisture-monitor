// ThingSpeak Cloud Proxy Service (keeps API keys strictly on the backend)

const runtimeConfig = {
  channelId: process.env.THINGSPEAK_CHANNEL_ID || '',
  writeApiKey: process.env.THINGSPEAK_WRITE_API_KEY || '',
};

const stats = {
  totalUploads: 0,
  failedUploads: 0,
  lastUploadAt: null,
  lastEntryId: null,
  lastError: null,
};

export function maskApiKey(key) {
  if (!key || typeof key !== 'string') return '';
  if (key.length <= 4) return '****';
  return `${'*'.repeat(Math.max(4, key.length - 4))}${key.slice(-4)}`;
}

export function setThingSpeakConfig({ channelId, writeApiKey }) {
  if (typeof channelId === 'string') {
    runtimeConfig.channelId = channelId.trim();
  }
  if (typeof writeApiKey === 'string') {
    runtimeConfig.writeApiKey = writeApiKey.trim();
  }
  return getThingSpeakStatus();
}

export function resetThingSpeakConfig() {
  runtimeConfig.channelId = process.env.THINGSPEAK_CHANNEL_ID || '';
  runtimeConfig.writeApiKey = process.env.THINGSPEAK_WRITE_API_KEY || '';
  stats.totalUploads = 0;
  stats.failedUploads = 0;
  stats.lastUploadAt = null;
  stats.lastEntryId = null;
  stats.lastError = null;
  return getThingSpeakStatus();
}

export function getThingSpeakStatus() {
  return {
    channelId: runtimeConfig.channelId || '',
    hasWriteApiKey: Boolean(runtimeConfig.writeApiKey),
    maskedWriteApiKey: maskApiKey(runtimeConfig.writeApiKey),
    stats: { ...stats },
  };
}

export async function uploadToThingSpeak({ moisture, pumpStatus, rawAdc, soilCondition }) {
  const apiKey = runtimeConfig.writeApiKey;
  if (!apiKey) {
    stats.failedUploads += 1;
    stats.lastError = 'ThingSpeak Write API Key is not configured on the backend.';
    return {
      ok: false,
      error: stats.lastError,
      code: 'MISSING_API_KEY',
    };
  }

  const params = new URLSearchParams({
    api_key: apiKey,
    field1: String(Number(moisture).toFixed(1)),
    field2: String(pumpStatus ? 1 : 0),
    field3: String(Math.round(rawAdc ?? 0)),
    field4: String(soilCondition || 'UNKNOWN'),
  });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch('https://api.thingspeak.com/update.json', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`ThingSpeak HTTP ${response.status}`);
    }

    const data = await response.json();
    // ThingSpeak returns 0 or null when rate-limited (<15s) or invalid key
    if (!data || data === 0 || data.entry_id === 0) {
      throw new Error('ThingSpeak rejected update (invalid API key or <15s rate limit).');
    }

    stats.totalUploads += 1;
    stats.lastUploadAt = new Date().toISOString();
    stats.lastEntryId = data.entry_id ?? null;
    stats.lastError = null;

    return {
      ok: true,
      entryId: data.entry_id,
      channelId: data.channel_id || runtimeConfig.channelId,
      uploadedAt: stats.lastUploadAt,
    };
  } catch (err) {
    stats.failedUploads += 1;
    stats.lastError = err.name === 'AbortError' ? 'ThingSpeak request timed out' : err.message;
    return {
      ok: false,
      error: stats.lastError,
      code: 'UPLOAD_FAILED',
    };
  } finally {
    clearTimeout(timeout);
  }
}
