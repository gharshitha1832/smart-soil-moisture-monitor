export const NAV_ITEMS = [
  { id: 'virtual-lab', label: 'Virtual Lab', shortLabel: 'Lab', category: 'Workspace' },
  { id: 'circuit-design', label: 'Circuit Design', shortLabel: 'Circuit', category: 'Workspace' },
  { id: 'soil-monitor', label: 'Soil Monitor', shortLabel: 'Soil', category: 'Telemetry' },
  { id: 'plant-health', label: 'Plant Health', shortLabel: 'Plant', category: 'Telemetry' },
  { id: 'irrigation-control', label: 'Irrigation Control', shortLabel: 'Irrigation', category: 'Control' },
  { id: 'cloud-dashboard', label: 'Cloud Dashboard', shortLabel: 'Cloud', category: 'Cloud' },
  { id: 'live-graphs', label: 'Live Graphs', shortLabel: 'Graphs', category: 'Telemetry' },
  { id: 'serial-monitor', label: 'Serial Monitor', shortLabel: 'Serial', category: 'Debug' },
  { id: 'experiment-guide', label: 'Experiment Guide', shortLabel: 'Guide', category: 'Academics' },
  { id: 'learn', label: 'Learn', shortLabel: 'Learn', category: 'Academics' },
  { id: 'report', label: 'Report', shortLabel: 'Report', category: 'Academics' },
  { id: 'settings', label: 'Settings', shortLabel: 'Settings', category: 'System' },
];

export const HARDWARE_COMPONENTS = {
  esp32: {
    id: 'esp32',
    name: 'ESP32 DevKit V1 (30-Pin)',
    shortName: 'ESP32 DevKit',
    category: 'Microcontroller & Wi-Fi SoC',
    badge: 'MCU + Wi-Fi',
    color: '#00d8ff',
    description:
      'Dual-core 32-bit Xtensa LX6 microcontroller running at up to 240 MHz with integrated 2.4 GHz Wi-Fi (802.11 b/g/n), Bluetooth, and 12-bit SAR ADC channels.',
    purpose:
      'Reads the analog voltage from the soil moisture sensor on GPIO 34, evaluates irrigation thresholds, switches the relay module via GPIO 26, and transmits telemetry to ThingSpeak cloud over Wi-Fi.',
    pins: [
      { pin: '3V3', role: 'Regulated 3.3V DC Power Output', connectedTo: 'Soil Moisture Sensor VCC' },
      { pin: 'VIN / 5V', role: '5V USB/External Power Rail', connectedTo: 'Relay Module VCC' },
      { pin: 'GND', role: 'Common System Ground', connectedTo: 'Breadboard Ground Rail' },
      { pin: 'GPIO 34 (ADC1_CH6)', role: 'Input-only 12-bit Analog Input (0–4095)', connectedTo: 'Soil Sensor AO' },
      { pin: 'GPIO 26', role: 'Digital Output Pin (3.3V Logic)', connectedTo: 'Relay Module IN' },
    ],
    technicalSpecs: {
      Architecture: 'Dual-Core Xtensa 32-bit LX6 @ 240 MHz',
      OperatingVoltage: '3.3V Logic (5V via Micro-USB VIN)',
      ADCResolution: '12-bit (0 – 4095 levels)',
      WiFi: 'IEEE 802.11 b/g/n 2.4 GHz',
      Memory: '520 KB SRAM, 4 MB Flash',
    },
  },
  soilSensor: {
    id: 'soilSensor',
    name: 'Soil Moisture Sensor Module (Probe + LM393)',
    shortName: 'Soil Sensor',
    category: 'Analog Environmental Sensor',
    badge: 'ADC Sensor',
    color: '#10b981',
    description:
      'Measures volumetric water content in soil by sensing electrical resistance/capacitance between two conductive probe electrodes, conditioned by an onboard LM393 comparator.',
    purpose:
      'Continuously converts physical soil dampness into an analog voltage (AO) fed to ESP32 GPIO 34 so the system knows when soil is Dry, Moderate, or Wet.',
    pins: [
      { pin: 'VCC', role: 'Sensor Power Supply (3.3V – 5V)', connectedTo: 'ESP32 3V3' },
      { pin: 'GND', role: 'Ground Reference', connectedTo: 'ESP32 GND' },
      { pin: 'AO', role: 'Analog Output Signal (0 – 3.3V)', connectedTo: 'ESP32 GPIO 34' },
      { pin: 'DO', role: 'Threshold Digital Output (Optional)', connectedTo: 'Unconnected (Using AO)' },
    ],
    technicalSpecs: {
      OperatingVoltage: '3.3V – 5.0V DC',
      OutputType: 'Analog Voltage (AO) + Digital (DO)',
      ADCMapDry: '~3600–4095 (High resistance / Dry)',
      ADCMapWet: '~1250–1900 (Low resistance / Wet)',
      ProbeType: 'Nickel-plated / Capacitive Fork Probe',
    },
  },
  breadboard: {
    id: 'breadboard',
    name: '830-Point Solderless Breadboard',
    shortName: 'Breadboard',
    category: 'Prototyping Distribution',
    badge: 'Power Bus',
    color: '#94a3b8',
    description:
      'Solderless prototyping board with internal spring-clip terminal strips and dual horizontal power rails (+ and −) for clean, solder-free wiring.',
    purpose:
      'Distributes the common GND ground reference and 3.3V/5V power rails between the ESP32, soil moisture sensor, and relay module.',
    pins: [
      { pin: 'Top + Rail', role: '3.3V Sensor Power Bus', connectedTo: 'ESP32 3V3 & Sensor VCC' },
      { pin: 'Top − Rail', role: 'Common Ground Bus', connectedTo: 'ESP32 GND, Sensor GND, Relay GND' },
      { pin: 'Rows A–J', role: '5-pin interconnected signal columns', connectedTo: 'Jumper Wire Routing' },
    ],
    technicalSpecs: {
      TiePoints: '830 Points (630 IC-area + 200 power rails)',
      Pitch: '2.54 mm (0.1 inch standard)',
      WireGauge: '22–29 AWG solid-core jumpers',
      MaxCurrent: '1.5A @ 5V DC',
    },
  },
  relay: {
    id: 'relay',
    name: '5V Single-Channel Optocoupler Relay Module',
    shortName: 'Relay Module',
    category: 'Electromechanical Switching',
    badge: 'Isolation Switch',
    color: '#f59e0b',
    description:
      'An electrically isolated electromagnetic switch driven by a transistor/optocoupler stage that allows low-power 3.3V ESP32 GPIO signals to switch higher-current pump loads safely.',
    purpose:
      'Acts as a protective digital valve between ESP32 GPIO 26 and the DC water pump power circuit.',
    pins: [
      { pin: 'VCC', role: '5V Relay Coil Supply', connectedTo: 'ESP32 5V / VIN' },
      { pin: 'GND', role: 'Control Circuit Ground', connectedTo: 'ESP32 GND' },
      { pin: 'IN', role: 'Control Trigger Input', connectedTo: 'ESP32 GPIO 26' },
      { pin: 'COM', role: 'Common High-Current Terminal', connectedTo: 'External Pump PSU (+)' },
      { pin: 'NO', role: 'Normally Open Contact', connectedTo: 'Water Pump (+)' },
    ],
    technicalSpecs: {
      TriggerVoltage: '3.3V / 5V Compatible Logic',
      CoilVoltage: '5V DC (~70 mA)',
      ContactRating: '10A @ 250V AC / 10A @ 30V DC',
      Isolation: 'Optocoupler PC817 Protection',
    },
  },
  pump: {
    id: 'pump',
    name: 'Miniature Submersible DC Water Pump (5V–12V)',
    shortName: 'Water Pump',
    category: 'Irrigation Actuator',
    badge: 'Actuator',
    color: '#38bdf8',
    description:
      'Brushless centrifugal submersible micro-pump powered by a dedicated external DC supply and switched through the relay NO/COM contacts.',
    purpose:
      'Delivers water from the reservoir tank through the silicone irrigation pipe into the plant soil pot whenever irrigation is active.',
    pins: [
      { pin: 'VCC (+)', role: 'Positive DC Supply Input', connectedTo: 'Relay NO Terminal' },
      { pin: 'GND (−)', role: 'Negative Return Line', connectedTo: 'External Pump PSU (−)' },
    ],
    technicalSpecs: {
      OperatingVoltage: '5V – 12V DC (Separate Power Supply)',
      FlowRate: '80 – 120 Liters / Hour',
      CurrentDraw: '130 – 220 mA',
      LiftHead: '40 – 110 cm',
    },
  },
  plantPot: {
    id: 'plantPot',
    name: 'Plant & Soil Moisture Test Pot',
    shortName: 'Plant & Soil',
    category: 'Agricultural Environment',
    badge: 'Target Plant',
    color: '#22c55e',
    description:
      'Controlled smart-agriculture root-zone pot containing loamy soil, embedded sensor probe, and a botanical specimen whose turgor responds to moisture.',
    purpose:
      'Demonstrates the real-world physical impact of soil dehydration and automated drip irrigation on crop health.',
    pins: [
      { pin: 'Probe Slot', role: 'Soil Sensing Zone', connectedTo: 'Soil Moisture Sensor Probe' },
      { pin: 'Drip Nozzle', role: 'Irrigation Inlet', connectedTo: 'Silicone Water Pipe' },
    ],
    technicalSpecs: {
      DryThreshold: '0% – 30% (Wilting / Stress)',
      ModerateBand: '31% – 60% (Nominal Growth)',
      WetBand: '61% – 100% (Saturated / Optimal)',
    },
  },
  waterSystem: {
    id: 'waterSystem',
    name: 'Water Reservoir & Irrigation Pipe',
    shortName: 'Tank & Pipe',
    category: 'Hydraulic Delivery',
    badge: 'Hydraulics',
    color: '#0ea5e9',
    description:
      'Calibrated freshwater reservoir paired with a transparent 6mm delivery tube that channels pumped water directly into the root zone.',
    purpose:
      'Supplies continuous water for simulated automatic or manual irrigation cycles while visualizing flow rate and tank level.',
    pins: [
      { pin: 'Tank Outlet', role: 'Pump Intake Feed', connectedTo: 'Submersible Pump Inlet' },
      { pin: 'Pipe Outlet', role: 'Soil Drip Delivery', connectedTo: 'Plant Soil Pot' },
    ],
    technicalSpecs: {
      Capacity: '1000 mL Simulated Reservoir',
      TubingID: '6 mm Clear Silicone',
      FlowIndicator: 'Animated Pulsed Flow Visualization',
    },
  },
};

export const CIRCUIT_CONNECTIONS = [
  {
    id: 'wire-sensor-vcc',
    group: 'Soil Moisture Sensor',
    from: 'Soil Sensor VCC',
    to: 'ESP32 3V3',
    wireColor: '#ef4444',
    colorName: 'Red',
    signalType: 'Power (+3.3V)',
    description: 'Powers the soil moisture sensor bridge & LM393 comparator from the ESP32 regulated 3.3V pin.',
  },
  {
    id: 'wire-sensor-gnd',
    group: 'Soil Moisture Sensor',
    from: 'Soil Sensor GND',
    to: 'ESP32 GND (via Breadboard)',
    wireColor: '#475569',
    colorName: 'Charcoal / Black',
    signalType: 'Ground (0V)',
    description: 'Establishes shared reference ground between sensor and ESP32 ADC.',
  },
  {
    id: 'wire-sensor-ao',
    group: 'Soil Moisture Sensor',
    from: 'Soil Sensor AO',
    to: 'ESP32 GPIO 34',
    wireColor: '#22c55e',
    colorName: 'Emerald Green',
    signalType: 'Analog ADC Signal',
    description: 'Feeds continuous analog voltage (0–3.3V) into ESP32 ADC1 Channel 6 (GPIO 34).',
  },
  {
    id: 'wire-relay-vcc',
    group: 'Relay Module',
    from: 'Relay VCC',
    to: 'ESP32 5V / VIN',
    wireColor: '#f97316',
    colorName: 'Orange',
    signalType: 'Relay Coil Power (+5V)',
    description: 'Provides 5V coil excitation power to energize the relay electromagnet.',
  },
  {
    id: 'wire-relay-gnd',
    group: 'Relay Module',
    from: 'Relay GND',
    to: 'ESP32 GND (via Breadboard)',
    wireColor: '#64748b',
    colorName: 'Slate / Black',
    signalType: 'Ground (0V)',
    description: 'Completes the relay trigger and coil return path to common ground.',
  },
  {
    id: 'wire-relay-in',
    group: 'Relay Module',
    from: 'Relay IN',
    to: 'ESP32 GPIO 26',
    wireColor: '#00d8ff',
    colorName: 'Cyan',
    signalType: 'Digital Control (3.3V)',
    description: 'Carries HIGH/LOW switching signal from ESP32 GPIO 26 to activate or deactivate irrigation.',
  },
  {
    id: 'wire-pump-psu-com',
    group: 'Water Pump Power Loop',
    from: 'External 9V/12V PSU (+)',
    to: 'Relay COM Terminal',
    wireColor: '#eab308',
    colorName: 'Amber Yellow',
    signalType: 'Isolated Pump Supply (+)',
    description: 'Supplies dedicated external power for the DC water pump, isolating motor current spikes from the ESP32.',
  },
  {
    id: 'wire-pump-no-pos',
    group: 'Water Pump Power Loop',
    from: 'Relay NO Terminal',
    to: 'Water Pump (+)',
    wireColor: '#38bdf8',
    colorName: 'Electric Blue',
    signalType: 'Switched Motor Power',
    description: 'Closes when the relay energizes, delivering power to spin the DC water pump.',
  },
  {
    id: 'wire-pump-gnd',
    group: 'Water Pump Power Loop',
    from: 'Water Pump (−)',
    to: 'External PSU (−)',
    wireColor: '#334155',
    colorName: 'Dark Ground',
    signalType: 'Isolated Return (−)',
    description: 'Returns pump current directly to the external pump power supply.',
  },
];

export const EXPERIMENT_STEPS = [
  { id: 1, title: 'Add ESP32 DevKit to the virtual workspace', componentKey: 'esp32', hint: 'Ensure ESP32 is placed and active in the Virtual Lab.' },
  { id: 2, title: 'Add Soil Moisture Sensor module', componentKey: 'soilSensor', hint: 'Place the soil probe inside the plant pot zone.' },
  { id: 3, title: 'Add 5V Relay Module', componentKey: 'relay', hint: 'Mount the relay switch between GPIO 26 and the pump loop.' },
  { id: 4, title: 'Add DC Water Pump & Reservoir', componentKey: 'pump', hint: 'Position pump connected to tank and silicone drip pipe.' },
  { id: 5, title: 'Connect Soil Sensor (VCC, GND, AO) to ESP32', actionKey: 'sensorWired', hint: 'Connect VCC→3V3, GND→GND, AO→GPIO 34.' },
  { id: 6, title: 'Verify all circuit & relay connections', actionKey: 'circuitVerified', hint: 'Run circuit verification in Virtual Lab or Circuit Design.' },
  { id: 7, title: 'Configure and connect simulated Wi-Fi', actionKey: 'wifiConnected', hint: 'Enter SSID and click Connect in the Wi-Fi panel.' },
  { id: 8, title: 'Set soil moisture irrigation thresholds', actionKey: 'thresholdConfigured', hint: 'Check Start (<30%) and Target (60%) moisture levels.' },
  { id: 9, title: 'Select Automatic or Manual irrigation mode', actionKey: 'modeSelected', hint: 'Choose AUTOMATIC MODE for threshold-driven control.' },
  { id: 10, title: 'Start the IoT experiment simulation', actionKey: 'experimentStarted', hint: 'Click START EXPERIMENT in the top lab toolbar.' },
  { id: 11, title: 'Observe live soil moisture & ADC readings', actionKey: 'readingsObserved', hint: 'Watch periodic ADC updates and sensor status.' },
  { id: 12, title: 'Observe automatic/manual pump operation', actionKey: 'pumpObserved', hint: 'Trigger dry soil (<30%) or manual pump to see actuation.' },
  { id: 13, title: 'Monitor water flow and plant recovery', actionKey: 'irrigationMonitored', hint: 'Watch animated water pipe flow and plant health transition.' },
  { id: 14, title: 'Upload telemetry packets to Cloud Dashboard', actionKey: 'cloudUploaded', hint: 'Confirm ThingSpeak simulated or real uploads succeed.' },
  { id: 15, title: 'Analyze Live Graphs & generate Experiment Report', actionKey: 'graphsViewed', hint: 'Inspect Moisture vs Time & Pump Status graphs and export Report.' },
];

export const EDUCATIONAL_TOPICS = [
  {
    id: 'iot',
    title: '1. What is IoT (Internet of Things)?',
    summary: 'Connecting physical sensors and actuators to the internet so they can monitor environments and act automatically.',
    explanation:
      'The Internet of Things (IoT) is a network of everyday physical devices embedded with sensors, microcontrollers, and internet connectivity. Instead of waiting for a human to inspect a field or flip a switch, IoT devices collect live measurements, make smart decisions locally or in the cloud, and trigger physical actions like turning on a water pump.',
    example: 'A greenhouse soil sensor detects dry earth, sends data over Wi-Fi to a dashboard, and opens an irrigation valve automatically.',
    diagram: ['Physical Sensor', 'Microcontroller (ESP32)', 'Wi-Fi Network', 'Cloud Platform', 'Live Dashboard & Alerts'],
  },
  {
    id: 'smart-agriculture',
    title: '2. What is Smart Agriculture?',
    summary: 'Using IoT telemetry and automated actuation to grow healthier crops while saving water and labor.',
    explanation:
      'Smart Agriculture (Precision Farming) replaces fixed watering schedules with data-driven irrigation. Plants receive the exact amount of water required by their root zone. This prevents both drought stress and overwatering, reduces water waste by up to 40–60%, and lowers electricity usage.',
    example: 'Instead of running sprinklers every morning regardless of rain, smart agriculture waters only when root moisture drops below 30%.',
    diagram: ['Root Moisture Probe', 'Threshold Check (<30%)', 'Precision Drip Pump', 'Optimal Crop Health'],
  },
  {
    id: 'esp32',
    title: '3. What is ESP32?',
    summary: 'A low-cost, dual-core Wi-Fi & Bluetooth microcontroller ideal for real-time IoT projects.',
    explanation:
      'The ESP32 (by Espressif Systems) is a powerful 32-bit microcontroller featuring dual CPU cores (up to 240 MHz), built-in 2.4 GHz Wi-Fi, Bluetooth, 12-bit Analog-to-Digital Converters (ADCs), and flexible GPIO pins. Because Wi-Fi is integrated directly onto the chip, no extra network shield is needed to push telemetry to the cloud.',
    example: 'In this lab, ESP32 GPIO 34 reads soil moisture while GPIO 26 switches the water pump relay and Wi-Fi streams updates to ThingSpeak.',
    diagram: ['GPIO 34 (ADC Input)', 'Dual-Core CPU Logic', 'GPIO 26 (Relay Control)', 'Built-in Wi-Fi Radio'],
  },
  {
    id: 'soil-sensor',
    title: '4. What is a Soil Moisture Sensor?',
    summary: 'A probe that measures how much water is present in soil using electrical conductivity or capacitance.',
    explanation:
      'Water conducts electricity much better than dry soil particles and air pockets. A soil moisture sensor inserts two conductive forks into the soil. When the soil is dry, electrical resistance is high; when moist, dissolved ions in water lower the resistance. An onboard amplifier/comparator converts this into a clean voltage for the ESP32.',
    example: '0% dry sand produces a high ADC count (~4095), whereas 80% damp potting soil yields a lower ADC count (~1600).',
    diagram: ['Soil + Water Ions', 'Probe Electrodes', 'LM393 Signal Module', 'AO Voltage to ESP32'],
  },
  {
    id: 'analog-output',
    title: '5. What is Analog Sensor Output (AO)?',
    summary: 'A smooth, continuous voltage level that varies proportionally with moisture rather than just ON/OFF.',
    explanation:
      'Unlike a digital output (DO) that only reports 0 or 1, an Analog Output (AO) provides a continuous voltage between 0V and 3.3V. The ESP32 uses a 12-bit Analog-to-Digital Converter (ADC) to quantize that voltage into an integer from 0 to 4095, allowing software to map exact moisture percentages from 0% to 100%.',
    example: '3.3V → ADC 4095 (Dry 0%), ~2.1V → ADC 2600 (Moderate 50%), ~1.0V → ADC 1250 (Wet 100%).',
    diagram: ['Continuous Voltage (0–3.3V)', '12-bit ESP32 ADC', 'Integer (0–4095)', 'Mapped Percentage (0–100%)'],
  },
  {
    id: 'gpio',
    title: '6. What is GPIO?',
    summary: 'General Purpose Input/Output pins that let a microcontroller read sensors and control hardware.',
    explanation:
      'GPIO pins are the programmable electrical legs on the ESP32 board. Configured as inputs, they sense voltages or buttons (e.g., GPIO 34 reading the soil sensor). Configured as outputs, they drive 3.3V HIGH or 0V LOW signals to LEDs, buzzers, or relay modules (e.g., GPIO 26 controlling irrigation).',
    example: 'digitalWrite(26, HIGH) energizes the relay module; analogRead(34) samples the soil sensor.',
    diagram: ['ESP32 Firmware', 'GPIO Pin Matrix', 'Input Mode (GPIO 34)', 'Output Mode (GPIO 26)'],
  },
  {
    id: 'relay',
    title: '7. What is a Relay Module?',
    summary: 'An electrically controlled safety switch that isolates the ESP32 from the high-current water pump.',
    explanation:
      'An ESP32 GPIO pin can safely supply only ~12–40 mA at 3.3V, which is far too weak to power a DC water pump motor. A relay module uses a tiny 3.3V signal to trigger an internal electromagnet (via a transistor and optocoupler), physically closing heavy-duty contacts (COM to NO) on a separate pump power supply.',
    example: 'GPIO 26 sends 3.3V → Optocoupler & Coil energize → COM connects to NO → 9V/12V pump runs safely.',
    diagram: ['ESP32 GPIO 26 (3.3V)', 'Optocoupler & Coil', 'Mechanical Switch (COM→NO)', 'Isolated Pump Circuit'],
  },
  {
    id: 'water-pump',
    title: '8. What is a Water Pump?',
    summary: 'A miniature DC centrifugal actuator that moves water from a reservoir to the plant roots.',
    explanation:
      'A submersible DC water pump contains a small electric motor spinning a sealed impeller inside a housing. Placed underwater in a storage tank, spinning the impeller creates centrifugal pressure that pushes water upward through tubing into the plant soil.',
    example: 'A 5V–12V micro pump delivers ~100 L/hour through a 6mm silicone tube directly to the pot.',
    diagram: ['External DC PSU', 'Relay Switch', 'Motor + Impeller', 'Pressurized Pipe Flow'],
  },
  {
    id: 'auto-irrigation',
    title: '9. What is Automatic Irrigation?',
    summary: 'Closed-loop feedback control that starts watering when dry and stops at target moisture.',
    explanation:
      'Automatic irrigation uses hysteresis (two thresholds) to avoid rapid pump chattering. When moisture falls below the Lower Threshold (e.g., 30%), the ESP32 turns the pump ON. The pump stays ON until moisture rises to the Target Level (e.g., 60%), then turns OFF cleanly.',
    example: 'Moisture drops to 26% (<30%) → Pump ON → Moisture climbs to 60% → Pump OFF.',
    diagram: ['Read Moisture', 'Below 30%?', 'Activate Pump', 'Reached 60%?', 'Stop Pump'],
  },
  {
    id: 'wifi',
    title: '10. What is Wi-Fi Connectivity in IoT?',
    summary: 'Wireless local networking that connects the ESP32 to your router and the internet.',
    explanation:
      'The ESP32 connects to a 2.4 GHz wireless router using an SSID (network name) and password. Once assigned an IP address via DHCP, it can open HTTP/HTTPS requests to cloud APIs without any Ethernet cable.',
    example: 'ESP32 joins "AgroLab-WiFi" with -54 dBm signal strength and sends HTTPS telemetry packets.',
    diagram: ['ESP32 Wi-Fi Station', '2.4 GHz Router (SSID)', 'DHCP IP Lease', 'Internet Gateway'],
  },
  {
    id: 'cloud-computing',
    title: '11. What is Cloud Computing?',
    summary: 'Remote internet servers that store, analyze, and visualize IoT sensor data from anywhere.',
    explanation:
      'Instead of saving sensor logs only on the tiny ESP32 memory, cloud computing sends telemetry to remote servers. Farmers and engineers can view real-time soil moisture charts, check pump status from a phone or laptop anywhere in the world, and store months of historical data.',
    example: 'Every 15 seconds, the ESP32 sends JSON/HTTP readings to a cloud database for global access.',
    diagram: ['Edge Device (ESP32)', 'HTTPS REST API', 'Cloud Database', 'Web Analytics Dashboard'],
  },
  {
    id: 'thingspeak',
    title: '12. What is ThingSpeak?',
    summary: 'An IoT analytics cloud platform built for storing sensor channels and plotting live charts.',
    explanation:
      'ThingSpeak (by MathWorks) organizes IoT streams into Channels with up to 8 data fields. Each channel has a Channel ID and a secret Write API Key. Devices update fields via an HTTP request (`api.thingspeak.com/update`), and ThingSpeak instantly renders time-series charts.',
    example: 'Field 1 = Soil Moisture (%), Field 2 = Pump Status (0/1), Field 3 = Raw ADC Value.',
    diagram: ['Channel ID + Write API Key', 'POST /update.json', 'Field 1..4 Storage', 'Live ThingSpeak Graphs'],
  },
  {
    id: 'how-monitoring-works',
    title: '13. How Does Soil Moisture Monitoring Work?',
    summary: 'End-to-end signal chain from soil conductivity to calibrated percentage.',
    explanation:
      '1) The probe senses soil conductivity. 2) The LM393 module outputs analog voltage on AO. 3) ESP32 GPIO 34 samples the voltage via its 12-bit ADC (0–4095). 4) Firmware applies calibration mapping (`map(adc, 4095, 1250, 0, 100)`) and classifies soil as DRY (0–30%), MODERATE (31–60%), or WET (61–100%).',
    example: 'ADC 3365 maps to 26%, triggering a "DRY SOIL" status alert.',
    diagram: ['Soil Probe', 'AO Voltage', 'ADC 0–4095', 'Calibrated %', 'Condition Badge'],
  },
  {
    id: 'how-irrigation-works',
    title: '14. How Does Automatic Irrigation Work?',
    summary: 'Decision logic linking sensor readings to relay switching and hydraulic water delivery.',
    explanation:
      'In Automatic Mode, the ESP32 loop evaluates moisture against Start Threshold (30%) and Target Moisture (60%). If dry, GPIO 26 goes HIGH, energizing the relay, closing the external pump power circuit, and pumping water into the pot until soil moisture hits 60%, preventing over-irrigation.',
    example: 'Hysteresis band (30%–60%) keeps pump motor healthy by preventing rapid on/off cycling.',
    diagram: ['Moisture < 30%', 'GPIO 26 = HIGH', 'Relay Energized', 'Pump ON → +Moisture', 'Moisture ≥ 60% → OFF'],
  },
  {
    id: 'data-journey',
    title: '15. How Does Data Travel from ESP32 to the Cloud?',
    summary: 'Complete telemetry pipeline from hardware pins to live web visualization.',
    explanation:
      'Sensor analog signals are digitized inside the ESP32, formatted into HTTP query/JSON payloads, encrypted/transmitted over Wi-Fi through the router, validated on a secure backend proxy or ThingSpeak API using the Write API Key, stored in cloud fields, and plotted on live charts.',
    example: 'GPIO 34 → ESP32 RAM → Wi-Fi Packet → Express Proxy → ThingSpeak Channel → Live Recharts Graph.',
    diagram: ['Soil Sensor', 'ESP32 ADC', 'Wi-Fi Packet', 'Backend Proxy', 'ThingSpeak Cloud', 'Live Graphs'],
  },
];

export function getSoilCondition(moisture) {
  if (moisture <= 30) {
    return {
      key: 'DRY',
      label: 'DRY SOIL',
      plantState: 'DROOPED',
      plantLabel: 'Wilted / Needs Water',
      severity: 'critical',
      badgeClass: 'status-dry',
      color: '#ef4444',
      accent: '#f97316',
    };
  }
  if (moisture <= 60) {
    return {
      key: 'MODERATE',
      label: 'MODERATE MOISTURE',
      plantState: 'NORMAL',
      plantLabel: 'Normal / Stable',
      severity: 'moderate',
      badgeClass: 'status-moderate',
      color: '#f59e0b',
      accent: '#00d8ff',
    };
  }
  return {
    key: 'WET',
    label: 'WET SOIL',
    plantState: 'HEALTHY',
    plantLabel: 'Healthy / Thriving',
    severity: 'healthy',
    badgeClass: 'status-wet',
    color: '#10b981',
    accent: '#22c55e',
  };
}

// Converts moisture (0..100%) into realistic 12-bit ESP32 ADC count and AO voltage
export function moistureToSensorMetrics(moisture) {
  const clamped = Math.max(0, Math.min(100, Number(moisture) || 0));
  const dryAdc = 4095;
  const wetAdc = 1250;
  const rawAdc = Math.round(dryAdc - (clamped / 100) * (dryAdc - wetAdc));
  const voltage = Number(((rawAdc / 4095) * 3.3).toFixed(2));
  return { rawAdc, voltage };
}
