import express from 'express';
import cors from 'cors';
import httpProxy from 'http-proxy';
import { connectDB } from './config/db.js';
import adminRoutes from './routes/proxy.routes.js';
import Route from './models/Route.js';

const app = express();
const proxy = httpProxy.createProxyServer({});

// 1. DATABASE CONNECTION
connectDB();

// 2. ERROR HANDLING
// This prevents the gateway from crashing if a target is unreachable
proxy.on('error', (err, req, res) => {
    console.error('❌ Proxy Error:', err.message);
    if (!res.headersSent) {
        res.status(502).json({ error: 'Bad Gateway: Target unreachable' });
    }
});

app.use(cors());
// IMPORTANT: Only use express.json() for the Admin API
// If you use it for the Proxy, it will "eat" the body of POST requests!
app.use('/api', express.json(), adminRoutes);

// 3. DATA PLANE: The Proxy Logic
app.all('/:prefix*', async (req, res) => {
    const { prefix } = req.params;
    
    if (prefix === 'api') return; // Don't proxy the admin API

    try {
        const route = await Route.findOne({ prefix, isActive: true });
        
        if (route) {
            // FIX: Ensure req.url starts with a slash after replacement
            let targetPath = req.url.replace(`/${prefix}`, '');
            if (!targetPath.startsWith('/')) targetPath = '/' + targetPath;

            proxy.web(req, res, { 
                target: route.targetUrl, 
                changeOrigin: true,
                // ignorePath: true tells the proxy to use our custom req.url
                ignorePath: false 
            });
        } else {
            // This is your custom error so you know it's YOUR server responding
            res.status(404).send(`<h1>Sentinel Gateway</h1><p>No route found for: <b>${prefix}</b></p>`);
        }
    } catch (err) {
        res.status(500).json({ error: "Proxy Error" });
    }
});

const PORT = 5000; 
app.listen(PORT, () => {
    console.log(`🚀 Gateway & Admin API active on port ${PORT}`);
});