import { lookupVendor, randomKnownPrefix } from '../lib/oui.js';

const TEMPLATES = [
  { ssid: 'CoffeeShop_WiFi', encryption: 'Open' },
  { ssid: 'Hotel_Guest', encryption: 'WPA2' },
  { ssid: 'Airport_Free', encryption: 'Open' },
  { ssid: 'Starbucks', encryption: 'WPA2' },
  { ssid: 'xfinitywifi', encryption: 'Open' },
  { ssid: 'TP-LINK_HOME', encryption: 'WPA2' },
  { ssid: 'NETGEAR_5G', encryption: 'WPA3' },
  { ssid: 'Cafe_Lounge', encryption: 'Open' },
  { ssid: 'Hidden_Network', encryption: 'WPA2' },
  { ssid: 'FreeWiFi', encryption: 'WEP' },
  { ssid: 'Public_Access', encryption: 'Open' },
  { ssid: 'HOME-5G-2F', encryption: 'WPA3' },
];

function generateBSSID(used) {
  let bssid;
  do {
    const prefix = randomKnownPrefix();
    const suffix = Array.from({ length: 3 }, () =>
      Math.floor(Math.random() * 256).toString(16).padStart(2, '0')
    ).join(':');
    bssid = `${prefix}:${suffix}`;
  } while (used.has(bssid));
  used.add(bssid);
  return bssid;
}

export function generateSyntheticNetworks() {
  const networks = [];
  const used = new Set();
  const count = Math.floor(Math.random() * 6) + 10;

  for (let i = 0; i < count; i++) {
    const template = TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)];
    const bssid = generateBSSID(used);
    const signal = Math.floor(Math.random() * 60) - 90;
    const channel = Math.floor(Math.random() * 11) + 1;

    networks.push({
      ssid: template.ssid === 'Hidden_Network' ? '' : template.ssid,
      bssid,
      signal,
      encryption: template.encryption,
      channel,
      frequency: Math.random() > 0.5 ? '2.4GHz' : '5GHz',
      vendor: lookupVendor(bssid),
      lastSeen: new Date().toISOString(),
      synthetic: true,
    });
  }
  return networks;
}
