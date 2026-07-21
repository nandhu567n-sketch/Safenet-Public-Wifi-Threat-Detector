import { getAttckInfo } from '../lib/attck.js';

export function ruleBasedThreatScore(network) {
  let score = 0;
  const issues = [];

  const encryption = (network.encryption || '').toUpperCase();
  if (encryption.includes('OPEN') || encryption === 'NONE') {
    score += 40;
    issues.push('Open network (no encryption)');
  } else if (encryption.includes('WEP')) {
    score += 35;
    issues.push('WEP encryption (easily cracked)');
  } else if (encryption.includes('WPA2')) {
    score += 10;
  } else if (encryption.includes('WPA3')) {
    score += 5;
  }

  if (!network.ssid || network.ssid === '' || network.ssid === 'Hidden') {
    score += 15;
    issues.push('Hidden SSID (suspicious)');
  }

  const publicNames = ['free', 'guest', 'public', 'wifi', 'starbucks', 'airport', 'hotel'];
  if (network.ssid && publicNames.some(name => network.ssid.toLowerCase().includes(name))) {
    score += 20;
    issues.push('Public/Guest network');
  }

  if (network.signal > -40) {
    score += 10;
    issues.push('Very strong signal (possible rogue AP nearby)');
  }

  let riskType;
  if (score >= 70) riskType = 'Critical';
  else if (score >= 50) riskType = 'EvilTwin';
  else if (score >= 30) riskType = 'MITM';
  else if (score >= 20) riskType = 'RogueAP';
  else riskType = 'Safe';

  const explanation = issues.length > 0
    ? `Detected issues: ${issues.join(', ')}. Risk level: ${riskType}.`
    : 'Network appears secure with strong encryption.';

  const attck = getAttckInfo(riskType);

  return {
    risk_score: Math.min(score, 100),
    risk_type: riskType,
    explanation,
    attck_technique_id: attck.technique_id,
    attck_technique_name: attck.technique_name,
    attck_tactic: attck.tactic,
  };
}
