import { Router } from 'express';
import Scan from '../models/Scan.js';
import { scanWiFi } from '../services/scanner.js';
import { ruleBasedThreatScore } from '../services/scorer.js';

const router = Router();

router.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'SafeNet API',
    timestamp: new Date().toISOString(),
  });
});

router.get('/scan', async (req, res) => {
  try {
    const networks = await scanWiFi();
    res.json({
      success: true,
      count: networks.length,
      networks,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({ error: err.message, success: false });
  }
});

router.get('/realtime', async (req, res) => {
  try {
    const networks = await scanWiFi();
    const sorted = [...networks].sort((a, b) => b.signal - a.signal);

    const allNetworks = sorted.map(network => ({
      ...network,
      ...ruleBasedThreatScore(network),
    }));

    const stats = {
      total: allNetworks.length,
      critical: allNetworks.filter(n => n.risk_score >= 70).length,
      high: allNetworks.filter(n => n.risk_score >= 50 && n.risk_score < 70).length,
      medium: allNetworks.filter(n => n.risk_score >= 30 && n.risk_score < 50).length,
      low: allNetworks.filter(n => n.risk_score < 30).length,
      openNetworks: allNetworks.filter(n => (n.encryption || '').toUpperCase().includes('OPEN')).length,
    };

    res.json({
      success: true,
      networks: allNetworks,
      stats,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({ error: err.message, success: false });
  }
});

router.post('/score', (req, res) => {
  try {
    const { network } = req.body;
    if (!network) {
      return res.status(400).json({ error: 'Network data required' });
    }
    const threat = ruleBasedThreatScore(network);
    res.json({
      success: true,
      ...threat,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({ error: err.message, success: false });
  }
});

router.post('/history', async (req, res) => {
  try {
    const scan = await Scan.create(req.body);
    res.json({ success: true, id: scan._id });
  } catch (err) {
    res.status(500).json({ error: err.message, success: false });
  }
});

router.get('/history', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const scans = await Scan.find().sort({ timestamp: -1 }).limit(limit);
    res.json({ success: true, scans });
  } catch (err) {
    res.status(500).json({ error: err.message, success: false });
  }
});

router.delete('/history/:id', async (req, res) => {
  try {
    await Scan.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message, success: false });
  }
});

export default router;
