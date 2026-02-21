import express from 'express';
import Route from '../models/Route.js';

const router = express.Router();

// GET all routes for the Dashboard
router.get('/routes', async (req, res) => {
    try {
        const routes = await Route.find();
        res.json(routes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST a new route (Dashboard -> API -> MongoDB)
router.post('/routes', async (req, res) => {
    try {
        const { prefix, targetUrl } = req.body;
        const newRoute = new Route({ prefix, targetUrl });
        await newRoute.save();
        res.status(201).json(newRoute);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE a route
router.delete('/routes/:id', async (req, res) => {
    try {
        await Route.findByIdAndDelete(req.params.id);
        res.json({ message: "Route deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;