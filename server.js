import express from 'express';
import cors from 'cors';
import adbkit from 'adbkit';

const app = express();
app.use(cors());
app.use(express.json());

const client = adbkit.createClient();

// Get the connected device ID
async function getDevice() {
  const devices = await client.listDevices();
  if (devices.length === 0) {
    throw new Error('No device connected');
  }
  // If multiple, just use the first for now
  return devices[0].id;
}

// Global state holding cache (to avoid DDoSing ADB)
let deviceData = {
  connected: false,
  id: '',
  model: 'Searching...',
  osVersion: '',
  battery: {
    level: 0,
    health: 'Unknown',
    temp: 0,
    voltage: 0,
    acStatus: false
  },
  memory: {
    total: 8,
    used: 4
  }
};

async function updateDeviceData() {
  try {
    const deviceId = await getDevice();
    deviceData.connected = true;
    deviceData.id = deviceId;
    
    // Get Device Model
    const modelBuf = await client.shell(deviceId, 'getprop ro.product.model');
    const modelOutput = await adbkit.util.readAll(modelBuf);
    deviceData.model = modelOutput.toString().trim();

    // Get Battery Stats
    const batteryBuf = await client.shell(deviceId, 'dumpsys battery');
    const batteryOutput = await adbkit.util.readAll(batteryBuf);
    const batteryRaw = batteryOutput.toString();
    
    const levelMatch = batteryRaw.match(/level:\s*(\d+)/i);
    if(levelMatch) deviceData.battery.level = parseInt(levelMatch[1]);
    
    const tempMatch = batteryRaw.match(/temperature:\s*(\d+)/i);
    if(tempMatch) deviceData.battery.temp = parseInt(tempMatch[1]) / 10; // ADB returns 300 for 30.0C

    const voltMatch = batteryRaw.match(/voltage:\s*(\d+)/i);
    if(voltMatch) deviceData.battery.voltage = parseInt(voltMatch[1]);

    const acMatch = batteryRaw.match(/AC\s*powered:\s*(true|false)/i);
    if(acMatch) deviceData.battery.acStatus = acMatch[1].toLowerCase() === 'true';
    
    // Simulate some memory data until we parse dumpsys meminfo perfectly
    deviceData.memory.total = 8;
    deviceData.memory.used = (Math.random() * 2 + 4).toFixed(1);

  } catch (err) {
    console.log("ADB Update Error: ", err.message);
    deviceData.connected = false;
    deviceData.model = 'Disconnected';
  }
}

// Poll device every 5 seconds
setInterval(updateDeviceData, 5000);
// Initial fetch
updateDeviceData();

// --- API ROUTES ---

app.get('/api/status', (req, res) => {
  res.json(deviceData);
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`NexusAI ADB Bridge running on port ${PORT}`);
});
