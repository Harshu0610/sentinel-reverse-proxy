import mongoose from 'mongoose';

const routeSchema = new mongoose.Schema({
    prefix: { type: String, required: true, unique: true }, // e.g., "google"
    targetUrl: { type: String, required: true },          // e.g., "https://google.com"
    isActive: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Route', routeSchema);