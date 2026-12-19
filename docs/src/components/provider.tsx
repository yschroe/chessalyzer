'use client';
import { RootProvider } from 'fumadocs-ui/provider/waku';
import type { ReactNode } from 'react';

export function Provider({ children }: { children: ReactNode }) {
    return (
        <RootProvider
            search={{
                options: {
                    type: 'static',
                    // The extension lets static hosts serve the index as JSON.
                    api: `${import.meta.env.BASE_URL}api/search.json`,
                },
            }}
        >
            {children}
        </RootProvider>
    );
}
