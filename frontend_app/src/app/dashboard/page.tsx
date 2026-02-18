import React from 'react';

// PUBLIC_INTERFACE
export default function DashboardPage() {
    /** Project dashboard placeholder (projects list, recent activity, quick actions). */
    return (
        <section className="retro-card">
            <h1 className="retro-h1">Dashboard</h1>
            <p className="retro-p" style={{ marginTop: 10 }}>
                Projects, recent edits, and collaboration activity will appear here once backend
                endpoints are implemented/exposed.
            </p>
        </section>
    );
}
