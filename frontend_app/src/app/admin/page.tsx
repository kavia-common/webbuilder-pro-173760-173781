import React from 'react';

// PUBLIC_INTERFACE
export default function AdminPage() {
    /** Admin panel placeholder (manage templates and users). */
    return (
        <section className="retro-card">
            <h1 className="retro-h1">Admin</h1>
            <p className="retro-p" style={{ marginTop: 10 }}>
                Manage users, roles, and templates (restricted to privileged accounts).
            </p>
        </section>
    );
}
