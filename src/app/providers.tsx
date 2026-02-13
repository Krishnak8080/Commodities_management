'use client';

import { AuthProvider } from '@/context/auth-context';
import { ThemeProvider } from '@/context/theme-context';
import { ApolloProvider } from '@/lib/apollo-provider';

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <ApolloProvider>
            <AuthProvider>
                <ThemeProvider>
                    {children}
                </ThemeProvider>
            </AuthProvider>
        </ApolloProvider>
    );
}
