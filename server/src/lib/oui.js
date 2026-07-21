export const OUI_TABLE = {
  '00:1B:54': 'Cisco',
  '00:0C:41': 'Cisco',
  'F0:9E:63': 'Cisco',
  '00:1E:58': 'D-Link',
  'C8:D3:A3': 'D-Link',
  '50:C7:BF': 'TP-Link',
  'EC:08:6B': 'TP-Link',
  'C4:E9:84': 'TP-Link',
  '20:E5:2A': 'Netgear',
  'A0:04:60': 'Netgear',
  '44:94:FC': 'Netgear',
  '48:F8:B3': 'Linksys',
  '58:6D:8F': 'Linksys',
  '04:D9:F5': 'Asus',
  'AC:9E:17': 'Asus',
  '24:A4:3C': 'Ubiquiti',
  '04:18:D6': 'Ubiquiti',
  'DC:9F:DB': 'Ubiquiti',
  '00:E0:FC': 'Huawei',
  '4C:54:99': 'Huawei',
  '34:CE:00': 'Xiaomi',
  '64:09:80': 'Xiaomi',
  'F0:18:98': 'Apple',
  'A4:5E:60': 'Apple',
  '5C:0A:5B': 'Samsung',
  '00:12:47': 'Samsung',
  '4C:5E:0C': 'MikroTik',
  '6C:3B:6B': 'MikroTik',
  '00:24:6C': 'Ruckus',
  '2C:C5:D3': 'Ruckus',
  '00:0B:86': 'Aruba (HPE)',
  '94:B4:0F': 'Aruba (HPE)',
  '00:1A:1E': 'Belkin',
  '94:44:52': 'Belkin',
};

export function lookupVendor(bssid) {
  if (!bssid || typeof bssid !== 'string') return 'Unknown';
  const prefix = bssid.trim().toUpperCase().split(':').slice(0, 3).join(':');
  return OUI_TABLE[prefix] || 'Unknown';
}

export function randomKnownPrefix() {
  const prefixes = Object.keys(OUI_TABLE);
  return prefixes[Math.floor(Math.random() * prefixes.length)];
}
