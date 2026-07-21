export const ATTCK_MAP = {
  EvilTwin: {
    technique_id: 'T1557',
    technique_name: 'Adversary-in-the-Middle',
    tactic: 'Credential Access / Collection',
  },
  MITM: {
    technique_id: 'T1557',
    technique_name: 'Adversary-in-the-Middle',
    tactic: 'Credential Access / Collection',
  },
  RogueAP: {
    technique_id: 'T1200',
    technique_name: 'Hardware Additions',
    tactic: 'Initial Access',
  },
  Critical: {
    technique_id: 'T1557 / T1040',
    technique_name: 'Adversary-in-the-Middle / Network Sniffing',
    tactic: 'Credential Access / Collection',
  },
  Safe: {
    technique_id: null,
    technique_name: null,
    tactic: null,
  },
};

export function getAttckInfo(riskType) {
  return ATTCK_MAP[riskType] || ATTCK_MAP.Safe;
}
