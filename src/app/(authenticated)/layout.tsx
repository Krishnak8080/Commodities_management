'use client';

import Sidebar from '@/components/sidebar';
import RouteGuard from '@/components/route-guard';
import { useAuth } from '@/context/auth-context';

export default function AuthenticatedLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) return null;

    return (
        <RouteGuard>
            <div className="flex min-h-screen">
                <Sidebar />
                <main className="flex-1 ml-[260px] transition-all duration-300">
                    {children}
                </main>
            </div>
        </RouteGuard>
    );
}
