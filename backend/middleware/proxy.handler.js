const httpProxy = require('http-proxy');
const redis = require('../config/redis');
const Route = require('../models/Route.schema');
const logger = require('../utils/logger');

const proxy = httpProxy.createProxyServer({ xfwd: true });

module.exports = async (req, res) => {
  const prefix = req.url.split('/')[1];
  try {
    // Cache-Aside Pattern
    let target = await redis.get(`route:${prefix}`);
    if (!target) {
      const route = await Route.findOne({ prefix, isActive: true });
      if (!route) return res.status(404).json({ error: "Route not mapped" });
      target = route.targetUrl;
      await redis.set(`route:${prefix}`, target, 'EX', 300);
    }

    logger.info(`Proxying ${req.method} ${req.url} -> ${target}`);
    proxy.web(req, res, { target });
  } catch (err) {
    res.status(502).json({ error: "Gateway Timeout" });
  }
};