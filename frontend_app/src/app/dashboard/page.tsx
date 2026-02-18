'use client';

import Link from 'next/link';
import React from 'react';
import { ApiError } from '@/lib/apiClient';
import { clearStoredToken, createAuthedApiClient, getStoredToken } from '@/lib/auth';

type Project = {
    id: string;
    name: string;
    updatedAt?: string;
};

// PUBLIC_INTERFACE
export default function DashboardPage() {
    /** Authenticated project dashboard. Loads projects from backend once endpoint exists. */
    const [token, setToken] = React.useState<string | null>(null);
    const [status, setStatus] = React.useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
    const [message, setMessage] = React.useState<string>('');
    const [projects, setProjects] = React.useState<Project[]>([]);

    React.useEffect(() => {
        setToken(getStoredToken());
    }, []);

    React.useEffect(() => {
        async function load(): Promise<void> {
            if (!token) return;

            setStatus('loading');
            setMessage('');

            try {
                // Expected future endpoint: GET /projects -> Project[]
                const client = createAuthedApiClient();
                const result = await client.get<Project[]>('/projects');
                setProjects(Array.isArray(result) ? result : []);
                setStatus('ready');
            } catch (err) {
                setStatus('error');
                if (err instanceof ApiError) {
                    setMessage(
                        `Could not load projects (${err.status}). Backend may not expose /projects yet.`,
                    );
                } else if (err instanceof Error) {
                    setMessage(err.message);
                } else {
                    setMessage('Unknown error');
                }
            }
        }

        void load();
    }, [token]);

    function onLogout(): void {
        clearStoredToken();
        window.location.href = '/';
    }

    if (!token) {
        return (
            <section className="retro-card">
                <h1 className="retro-h1">Dashboard</h1>
                <p className="retro-p retro-mt-10">
                    You’re not logged in yet. Sign in to see your projects.
                </p>
                <div className="retro-actions retro-mt-14">
                    <Link className="retro-btn retro-btn--primary" href="/login">
                        Login
                    </Link>
                    <Link className="retro-btn" href="/register">
                        Create account
                    </Link>
                </div>
            </section>
        );
    }

    return (
        <div className="retro-grid retro-grid--2">
            <section className="retro-card">
                <h1 className="retro-h1">Dashboard</h1>
                <p className="retro-p retro-mt-10">
                    Your projects appear here. Use templates to start new sites.
                </p>

                <div className="retro-actions retro-mt-14">
                    <Link className="retro-btn retro-btn--primary" href="/templates">
                        New project from template
                    </Link>
                    <button className="retro-btn retro-btn--danger" type="button" onClick={onLogout}>
                        Logout
                    </button>
                </div>

                {status === 'loading' ? (
                    <p className="retro-p retro-mt-10">Loading projects…</p>
                ) : status === 'error' ? (
                    <p className="retro-p retro-mt-10 retro-text-danger">{message}</p>
                ) : null}
            </section>

            <section className="retro-card">
                <h2 className="retro-h2">Projects</h2>
                {projects.length === 0 ? (
                    <p className="retro-p">
                        No projects found (or backend doesn’t provide the endpoint yet).
                    </p>
                ) : (
                    <ul className="retro-list">
                        {projects.map((p) => (
                            <li key={p.id}>
                                <Link className="retro-link" href={`/editor?projectId=${encodeURIComponent(p.id)}`}>
                                    {p.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
}
