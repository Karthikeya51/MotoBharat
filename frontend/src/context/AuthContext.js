import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';
const AuthContext = createContext(undefined);
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const refreshUser = async () => {
        try {
            const current = await authService.getCurrentUser();
            setUser(current);
        }
        catch {
            setUser(null);
        }
        finally {
            setIsLoading(false);
        }
    };
    useEffect(() => {
        refreshUser();
    }, []);
    const login = async (email, pass) => {
        const loggedIn = await authService.login(email, pass);
        setUser(loggedIn);
        return loggedIn;
    };
    const register = async (data) => {
        const newUser = await authService.register(data);
        setUser(newUser);
        return newUser;
    };
    const logout = async () => {
        await authService.logout();
        setUser(null);
    };
    const switchRole = async (targetRole) => {
        const switched = await authService.switchUser(targetRole);
        setUser(switched);
    };
    const role = user ? user.role : 'guest';
    const isAuthenticated = !!user;
    return (_jsx(AuthContext.Provider, { value: {
            user,
            isAuthenticated,
            role,
            isLoading,
            login,
            register,
            logout,
            switchRole,
            refreshUser
        }, children: children }));
};
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
