import React from 'react';

// PUBLIC_INTERFACE
export default function SettingsPage() {
    /** Settings placeholder (SEO, custom domains, team/collab settings). */
    return (
        <section className="retro-card">
            <h1 className="retro-h1">Settings</h1>
            <p className="retro-p" style={{ marginTop: 10 }}>
                Configure SEO metadata, custom domains, and project preferences.
            </p>
        </section>
    );
}
