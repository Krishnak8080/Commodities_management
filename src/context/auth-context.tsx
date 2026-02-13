'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User, LoginCredentials, Role } from '@/lib/types';
import { MOCK_USERS } from '@/lib/mock-data';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    role: Role | null;
    login: (credentials: LoginCredentials) => Promise<{ success: boolean; error?: string }>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check for existing session
        const storedUser = localStorage.getItem('commoditrack_user');
        const storedToken = localStorage.getItem('commoditrack_token');
        if (storedUser && storedToken) {
            try {
                setUser(JSON.parse(storedUser));
            } catch {
                localStorage.removeItem('commoditrack_user');
                localStorage.removeItem('commoditrack_token');
            }
        }
        setIsLoading(false);
    }, []);

    const login = useCallback(async (credentials: LoginCredentials) => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 800));

        const foundUser = MOCK_USERS.find(
            u => u.email === credentials.email && u.password === credentials.password
        );

        if (!foundUser) {
            return { success: false, error: 'Invalid email or password' };
        }

        const { password: _, ...userWithoutPassword } = foundUser;
        const token = `mock-jwt-token-${foundUser.id}-${Date.now()}`;

        setUser(userWithoutPassword);
        localStorage.setItem('commoditrack_user', JSON.stringify(userWithoutPassword));
        localStorage.setItem('commoditrack_token', token);

        return { success: true };
    }, []);

    const logout = useCallback(() => {
        setUser(null);
        localStorage.removeItem('commoditrack_user');
        localStorage.removeItem('commoditrack_token');
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user,
                isLoading,
                role: user?.role ?? null,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
