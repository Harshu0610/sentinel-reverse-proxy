const mongoose = require('mongoose');
const Route = require('../models/Route.schema');
const redis = require('../config/redis');
require('dotenv').config();

const mockRoutes = [
    {
        name: 'JSON Placeholder API',
        prefix: 'posts',
        targetUrl: 'https://jsonplaceholder.typicode.com',
        isActive: true
    },
    {
        name: 'Search Engine',
        prefix: 'google',
        targetUrl: 'https://www.google.com',
        isActive: true
    },
    {
        name: 'Local Microservice',
        prefix: 'users',
        targetUrl: 'http://localhost:5001',
        isActive: false
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        await Route.deleteMany({});
        const created = await Route.insertMany(mockRoutes);
        
        // Seed Redis
        for (const route of created) {
            if (route.isActive) {
                await redis.set(`route:${route.prefix}`, route.targetUrl);
            }
        }
        
        console.log('✅ Database seeded with Enterprise Mock Routes');
        process.exit();
    } catch (err) {
        console.error('❌ Seeding failed:', err);
        process.exit(1);
    }
};

seedDB();