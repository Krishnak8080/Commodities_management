'use client';

import React from 'react';

// Since we're using mock data and not making real GraphQL requests,
// we provide a simple pass-through provider. When connecting to a
// real backend, install @apollo/experimental-nextjs-app-support
// and configure the proper Apollo Provider here.
export function ApolloProvider({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
