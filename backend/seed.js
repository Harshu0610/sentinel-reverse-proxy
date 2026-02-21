import mongoose from 'mongoose';
import Route from './models/Route.js';

const seed = async () => {
    await mongoose.connect('mongodb://localhost:27018/proxy');
    await Route.deleteMany({}); // Clear old data
    await Route.create([
        { prefix: 'service1', targetUrl: 'https://jsonplaceholder.typicode.com/posts' },
        { prefix: 'weather', targetUrl: 'https://api.open-meteo.com/v1/forecast' }
    ]);
    console.log("🌱 Database Seeded!");
    process.exit();
};
seed();