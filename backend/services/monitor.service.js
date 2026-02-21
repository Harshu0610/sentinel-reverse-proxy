const axios = require('axios');
const Route = require('../models/Route.schema');

const checkHealth = async (io) => {
    const routes = await Route.find({ isActive: true });
    for (const route of routes) {
        try {
            const start = Date.now();
            await axios.get(route.targetUrl, { timeout: 2000 });
            const latency = Date.now() - start;
            
            io.emit('health_update', { 
                id: route._id, 
                status: 'online', 
                latency: `${latency}ms` 
            });
        } catch (err) {
            io.emit('health_update', { id: route._id, status: 'offline' });
        }
    }
};

module.exports = (io) => {
    setInterval(() => checkHealth(io), 10000); // Check every 10s
};