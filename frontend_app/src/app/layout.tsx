import type { Metadata } from 'next';
import React from 'react';
import RetroLayout from '@/components/RetroLayout';
import './globals.css';

export const metadata: Metadata = {
    title: 'Webbuilder Pro',
    description:
        'A retro-themed web app to build websites with templates, drag-and-drop editor, live preview, and export.',
};

type RootLayoutProps = {
    children: React.ReactNode;
};

// PUBLIC_INTERFACE
export default function RootLayout(props: RootLayoutProps) {
    /** Next.js root layout wrapper for the entire app. */
    const { children } = props;

    return (
        <html lang="en" suppressHydrationWarning>
            <body suppressHydrationWarning>
                <RetroLayout>{children}</RetroLayout>
            </body>
        </html>
    );
}
