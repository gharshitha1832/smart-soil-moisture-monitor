# SmartAgro IoT Virtual Laboratory

**IoT-Based Smart Soil Moisture Monitoring and Automatic Irrigation System Using ESP32, Soil Moisture Sensor, Relay Module, DC Water Pump, and Cloud Monitoring.**

An interactive, beginner-friendly engineering laboratory built with **React, Vite, Recharts, Lucide React, and a Node.js/Express ThingSpeak Proxy**. Students and engineers can build the virtual circuit, simulate soil moisture (0–100%), test automatic hysteresis irrigation and manual pump overrides, inspect Arduino-style ESP32 serial telemetry, analyze live charts, study 15 foundational IoT lessons, and export an academic experiment report without physical hardware.

---

## Features

1. **Interactive Virtual Lab Workbench (`Virtual Lab`)**:
   - Interactive SVG hardware bench with **ESP32 DevKit V1**, **Soil Moisture Sensor (Probe + LM393)**, **830-Point Breadboard**, **5V Single-Channel Relay Module**, **Submersible DC Water Pump + External 9V/12V PSU**, **Water Reservoir Tank**, **Animated Silicone Water Pipe**, and **Plant & Soil Pot**.
   - Click any component to inspect its description, system purpose, pin configuration, and technical specifications.
   - Toggle components, auto-wire color-coded jumper cables, and run circuit verification diagnostics.
2. **Circuit Design & Pinout Verification (`Circuit Design`)**:
   - Soil Moisture Sensor: `VCC -> ESP32 3V3`, `GND -> ESP32 GND`, `AO -> ESP32 GPIO 34`.
   - Relay Module: `VCC -> ESP32 5V/VIN`, `GND -> ESP32 GND`, `IN -> ESP32 GPIO 26`.
   - Water Pump Loop: External DC PSU -> Relay `COM` / `NO` -> Water Pump -> External PSU Return.
3. **Soil Moisture Sensor Simulation (`Soil Monitor`)**:
   - 0–100% baseline slider with realistic 12-bit ESP32 ADC mapping (`4095` dry to `1250` wet), analog voltage (`0–3.3V`), and live visual soil cross-section.
   - Automatic condition classification: `0–30% DRY SOIL`, `31–60% MODERATE MOISTURE`, `61–100% WET SOIL`.
4. **Plant Health Visualization (`Plant Health`)**:
   - Botanical pot illustration transitions smoothly between **DROOPED (Dry)**, **NORMAL (Moderate)**, and **HEALTHY (Well-Hydrated)** states with animated water droplets during irrigation.
5. **Automatic & Manual Irrigation (`Irrigation Control`)**:
   - **Automatic Mode** with configurable hysteresis thresholds (default: start below `30%`, stop at `60%`).
   - **Manual Mode** (`START PUMP` / `STOP PUMP` in Demo Mode) with mode-switching protection so automatic and manual states never conflict.
6. **Wi-Fi & ThingSpeak Cloud Dashboard (`Cloud Dashboard`)**:
   - Interactive simulated Wi-Fi SSID configuration (`DISCONNECTED`, `CONNECTING`, `CONNECTED`, RSSI signal).
   - **Simulation Mode** works completely offline by default; optional **Real Cloud Mode** proxies updates to ThingSpeak securely through the Express backend (`/api/cloud/upload`) without exposing API keys in frontend code.
7. **Live Graphs (`Live Graphs`)**, **Serial Monitor (`Serial Monitor`)**, **15-Step Guided Procedure (`Experiment Guide`)**, **15 Educational Topics (`Learn`)**, **Downloadable Report (`Report`)**, and **Settings (`Settings`)**.

---

## Project Structure

```text
smart soil moisture/
├── backend/
│   ├── routes/
│   │   ├── cloud.js          # ThingSpeak status, config, upload proxy routes
│   │   └── sensor.js         # Session telemetry buffer API
│   ├── services/
│   │   └── thingspeak.js     # Secure ThingSpeak HTTP update service
│   └── server.js             # Express server (port 5000)
├── src/
│   ├── components/           # All 12 navigation views + hardware SVG boards
│   ├── data/labData.js       # Hardware specs, wiring table, guide & lessons
│   ├── hooks/                # useSoilSimulation.js & useIrrigation.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── package.json
└── vite.config.js
```

---

## Installation & Execution

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Backend Proxy Server (Terminal 1)
```bash
npm run server
```
The Express backend runs on `http://localhost:5000`.

### 3. Run the Frontend Virtual Lab (Terminal 2)
```bash
npm run dev
```
Open `http://localhost:5173` in your browser. Vite automatically proxies `/api/*` requests to `http://localhost:5000`.

### 4. Production Build
```bash
npm run build
npm start
```

---

## Optional Real Hardware & ThingSpeak Cloud Setup

To connect a physical ESP32 or enable **Real ThingSpeak Mode**:
1. Create a channel on [ThingSpeak](https://thingspeak.com/) with:
   - **Field 1**: Soil Moisture (%)
   - **Field 2**: Pump Status (`0` or `1`)
   - **Field 3**: Raw ESP32 ADC Value (`0–4095`)
   - **Field 4**: Soil Condition (`DRY` / `MODERATE` / `WET`)
2. Copy `.env.example` to `.env` and fill in `THINGSPEAK_CHANNEL_ID` and `THINGSPEAK_WRITE_API_KEY`, **or** enter them inside the **Cloud Dashboard / Settings** panel (sent only to the backend `/api/cloud/config`).
3. Note that ThingSpeak's free tier enforces a minimum **15-second** interval between updates.

---

## Verification Workflow

1. Navigate to **Virtual Lab** → verify all 7 components and jumper wires.
2. Click **Start Experiment** in the top toolbar.
3. Slide Soil Moisture below **30%** (e.g., `18%`) → observe `DRY SOIL` alert, drooped plant, Serial Monitor `Relay status: ON`, animated water flow in the pipe, and gradual moisture recovery up to **60%**, where the pump automatically stops.
4. Check **Live Graphs**, **Cloud Dashboard**, **Experiment Guide**, and **Report** to download your experiment summary.
