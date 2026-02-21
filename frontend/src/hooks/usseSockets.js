import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

export const useSocket = (url) => {
    const [socket, setSocket] = useState(null);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        const socketInstance = io('http://localhost:9500');
        socketInstance.on('connect', () => setIsConnected(true));
        setSocket(socketInstance);
        return () => socketInstance.disconnect();
    }, [url]);

    return { socket, isConnected };
};