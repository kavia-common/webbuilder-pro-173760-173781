import React from 'react';

// PUBLIC_INTERFACE
export default function ExportPage() {
    /** Export placeholder (HTML/CSS/JS zip export). */
    return (
        <section className="retro-card">
            <h1 className="retro-h1">Export</h1>
            <p className="retro-p" style={{ marginTop: 10 }}>
                Export generated HTML/CSS/JS for static hosting.
            </p>
        </section>
    );
}
