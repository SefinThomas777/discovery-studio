import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext(null);

const TOKEN_KEY = 'alaide_token';
const USER_KEY = 'alaide_user';

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try {
            const saved = localStorage.getItem(USER_KEY);
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });

    const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || null);
    const [isLoading, setIsLoading] = useState(true);

    // Validate token on mount by calling /auth/me
    useEffect(() => {
        if (!token) {
            setIsLoading(false);
            return;
        }

        const validate = async () => {
            try {
                const res = await fetch(
                    `${import.meta.env.VITE_API_BASE_URL}/api/auth/me`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                if (res.ok) {
                    const userData = await res.json();
                    setUser(userData);
                    localStorage.setItem(USER_KEY, JSON.stringify(userData));
                } else {
                    // Token expired or invalid
                    logout();
                }
            } catch {
                // Network error — keep cached user but mark not loading
            } finally {
                setIsLoading(false);
            }
        };

        validate();
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const login = useCallback((accessToken, userData) => {
        setToken(accessToken);
        setUser(userData);
        localStorage.setItem(TOKEN_KEY, accessToken);
        localStorage.setItem(USER_KEY, JSON.stringify(userData));
    }, []);

    const logout = useCallback(() => {
        setToken(null);
        setUser(null);
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        localStorage.removeItem('alaide_session_id');
    }, []);

    const isAuthenticated = !!token && !!user;

    return (
        <AuthContext.Provider value={{ user, token, isAuthenticated, isLoading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}
