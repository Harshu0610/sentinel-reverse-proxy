import axios from 'axios';

// Note: Using 9500 because we shifted ports
const API_BASE_URL = 'http://localhost:9500/api';

export const getRoutes = async () => {
    const response = await axios.get(`${API_BASE_URL}/routes`);
    return response.data;
};

export const createRoute = async (routeData) => {
    const response = await axios.post(`${API_BASE_URL}/routes`, routeData);
    return response.data;
};

export const toggleRouteStatus = async (id) => {
    const response = await axios.patch(`${API_BASE_URL}/routes/${id}/toggle`);
    return response.data;
};