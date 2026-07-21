import mongoose from 'mongoose';

const networkSchema = new mongoose.Schema({
  ssid: String,
  bssid: String,
  signal: Number,
  encryption: String,
  channel: Number,
  frequency: String,
  vendor: String,
  risk_score: Number,
  risk_type: String,
  explanation: String,
  attck_technique_id: String,
  attck_technique_name: String,
  attck_tactic: String,
  synthetic: Boolean,
});

const scanSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  networks: [networkSchema],
  stats: {
    total: Number,
    critical: Number,
    high: Number,
    medium: Number,
    low: Number,
    openNetworks: Number,
  },
});

export default mongoose.model('Scan', scanSchema);
