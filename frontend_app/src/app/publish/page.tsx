import React from 'react';

// PUBLIC_INTERFACE
export default function PublishPage() {
    /** Publishing placeholder (deploy, custom domain, status). */
    return (
        <section className="retro-card">
            <h1 className="retro-h1">Publish</h1>
            <p className="retro-p" style={{ marginTop: 10 }}>
                Connect a domain and publish to hosting once backend publishing endpoints exist.
            </p>
        </section>
    );
}
