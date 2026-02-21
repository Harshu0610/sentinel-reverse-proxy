import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios.instance';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            // In a real app, call your /api/auth/login endpoint
            // const res = await api.post('/auth/login', { email, password });
            localStorage.setItem('token', 'mock_token');
            navigate('/');
        } catch (err) {
            alert("Invalid Credentials");
        }
    };

    return (
        <div className="max-w-md mx-auto mt-20 p-8 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl">
            <h2 className="text-2xl font-bold mb-6 text-center">Administrator Login</h2>
            <form onSubmit={handleLogin} className="space-y-4">
                <div>
                    <label className="block text-sm text-slate-400 mb-1">Email</label>
                    <input 
                        type="email" 
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div>
                    <label className="block text-sm text-slate-400 mb-1">Password</label>
                    <input 
                        type="password" 
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <button type="submit" className="w-full bg-blue-600 py-3 rounded-lg font-bold hover:bg-blue-500 transition-all">
                    Access Control Plane
                </button>
            </form>
        </div>
    );
}