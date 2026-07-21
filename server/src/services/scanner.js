import { exec } from 'child_process';
import { promisify } from 'util';
import { parseNetshOutput, parseLinuxOutput, parseMacOutput } from './parser.js';
import { generateSyntheticNetworks } from './synthetic.js';

const execAsync = promisify(exec);

export async function scanWiFi() {
  try {
    const platform = process.platform;
    let command;

    if (platform === 'win32') {
      command = 'netsh wlan show networks mode=bssid';
    } else if (platform === 'linux') {
      command = 'nmcli -t -f SSID,BSSID,SIGNAL,SECURITY dev wifi list';
    } else if (platform === 'darwin') {
      command = '/System/Library/PrivateFrameworks/Apple80211.framework/Versions/Current/Resources/airport -s';
    } else {
      throw new Error('Unsupported platform');
    }

    const { stdout, stderr } = await execAsync(command, { timeout: 10000 });

    if (stderr && stderr.length > 0) {
      console.log('Scanner warning:', stderr);
    }

    let networks;
    if (platform === 'win32') {
      networks = parseNetshOutput(stdout);
    } else if (platform === 'linux') {
      networks = parseLinuxOutput(stdout);
    } else {
      networks = parseMacOutput(stdout);
    }

    if (networks.length === 0) {
      console.log('No networks found, using synthetic data');
      return generateSyntheticNetworks();
    }

    return networks;
  } catch (error) {
    console.log('Scan failed, using synthetic data:', error.message);
    return generateSyntheticNetworks();
  }
}
