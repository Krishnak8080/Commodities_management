'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { Role } from '@/lib/types';

interface RouteGuardProps {
    children: React.ReactNode;
    allowedRoles?: Role[];
}

export default function RouteGuard({ children, allowedRoles }: RouteGuardProps) {
    const { isAuthenticated, isLoading, role } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading) {
            if (!isAuthenticated) {
                router.replace('/login');
                return;
            }
            if (allowedRoles && role && !allowedRoles.includes(role)) {
                router.replace('/products');
                return;
            }
        }
    }, [isAuthenticated, isLoading, role, allowedRoles, router]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-background">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 border-3 border-primary/30 border-t-primary rounded-full animate-spin" />
                    <p className="text-muted text-sm">Loading...</p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) return null;
    if (allowedRoles && role && !allowedRoles.includes(role)) return null;

    return <>{children}</>;
}
