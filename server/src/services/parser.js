import { lookupVendor } from '../lib/oui.js';

export function parseNetshOutput(output) {
  const networks = [];
  try {
    const ssidMatches = output.match(/SSID \d+ : (.+)/g);
    const bssidMatches = output.match(/BSSID \d+\s+: ([0-9a-f:]+)/gi);
    const signalMatches = output.match(/Signal\s+: (\d+)%/gi);
    const encryptionMatches = output.match(/Encryption\s+: (\w+)/gi);
    const channelMatches = output.match(/Channel\s+: (\d+)/gi);

    if (!ssidMatches || !bssidMatches) return networks;

    const count = Math.min(ssidMatches.length, bssidMatches.length);
    for (let i = 0; i < count; i++) {
      const ssid = ssidMatches[i].split(':')[1].trim();
      const bssid = bssidMatches[i].match(/[0-9A-Fa-f:]{17}/)?.[0] || 'Unknown';
      const signalPercent = signalMatches ? parseInt(signalMatches[i].match(/\d+/)[0]) : 50;
      const signal = Math.round(-100 + signalPercent * 0.6);
      const encryption = encryptionMatches ? encryptionMatches[i].split(':')[1].trim() : 'Unknown';
      const channel = channelMatches ? parseInt(channelMatches[i].match(/\d+/)[0]) : 1;

      networks.push({
        ssid,
        bssid,
        signal,
        encryption,
        channel,
        frequency: channel > 14 ? '5GHz' : '2.4GHz',
        vendor: lookupVendor(bssid),
        lastSeen: new Date().toISOString(),
        synthetic: false,
      });
    }
  } catch (err) {
    console.log('netsh parse error:', err.message);
  }
  return networks;
}

export function parseLinuxOutput(output) {
  const networks = [];
  try {
    const lines = output.split('\n').filter(l => l.trim());
    for (const line of lines) {
      const parts = line.split(':');
      if (parts.length >= 4) {
        const bssid = parts[1] || 'Unknown';
        networks.push({
          ssid: parts[0] || 'Hidden',
          bssid,
          signal: parseInt(parts[2]) || -70,
          encryption: parts[3] || 'Unknown',
          channel: 1,
          frequency: '2.4GHz',
          vendor: lookupVendor(bssid),
          lastSeen: new Date().toISOString(),
          synthetic: false,
        });
      }
    }
  } catch (err) {
    console.log('Linux parse error:', err.message);
  }
  return networks;
}

export function parseMacOutput(output) {
  const networks = [];
  try {
    const lines = output.split('\n').slice(1).filter(l => l.trim());
    for (const line of lines) {
      const parts = line.trim().split(/\s+/);
      if (parts.length >= 6) {
        const bssid = parts[1];
        networks.push({
          ssid: parts[0],
          bssid,
          signal: parseInt(parts[2]) || -70,
          encryption: parts[6] || 'Unknown',
          channel: parseInt(parts[3]) || 1,
          frequency: '2.4GHz',
          vendor: lookupVendor(bssid),
          lastSeen: new Date().toISOString(),
          synthetic: false,
        });
      }
    }
  } catch (err) {
    console.log('macOS parse error:', err.message);
  }
  return networks;
}
