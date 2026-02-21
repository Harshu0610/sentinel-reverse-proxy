const Route = require('../models/Route.schema');
const redis = require('../config/redis');
const logger = require('../utils/logger');

const syncRouteToCache = async (route) => {
    if (route.isActive) {
        await redis.set(`route:${route.prefix}`, route.targetUrl);
    } else {
        await redis.del(`route:${route.prefix}`);
    }
};

exports.getAllRoutes = () => Route.find();

exports.createRoute = async (data) => {
    const route = await Route.create(data);
    await syncRouteToCache(route);
    logger.info(`Route Created: ${route.prefix}`);
    return route;
};

exports.toggleRoute = async (id) => {
    const route = await Route.findById(id);
    route.isActive = !route.isActive;
    await route.save();
    await syncRouteToCache(route);
    return route;
};