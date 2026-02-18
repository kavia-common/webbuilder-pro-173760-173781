'use client';

import React from 'react';
import { ApiClient, getBackendBaseUrl } from '@/lib/apiClient';

type HealthResult = unknown;

// PUBLIC_INTERFACE
export default function Home() {
    /** Landing page with quick navigation and backend connectivity check. */
    const [healthStatus, setHealthStatus] = React.useState<'idle' | 'checking' | 'ok' | 'error'>(
        'idle',
    );
    const [healthDetails, setHealthDetails] = React.useState<string>('');

    async function checkHealth(): Promise<void> {
        setHealthStatus('checking');
        setHealthDetails('');

        try {
            const client = new ApiClient({ baseUrl: getBackendBaseUrl() });
            const result = await client.get<HealthResult>('/');
            setHealthStatus('ok');
            setHealthDetails(`Backend reachable. Response: ${JSON.stringify(result)}`);
        } catch (err) {
            setHealthStatus('error');
            setHealthDetails(err instanceof Error ? err.message : 'Unknown error');
        }
    }

    return (
        <div className="retro-grid retro-grid--2">
            <section className="retro-card">
                <h1 className="retro-h1">Build websites the retro way</h1>
                <p className="retro-p" style={{ marginTop: 10 }}>
                    This is the frontend shell for Webbuilder Pro. Core modules included: dashboard,
                    template gallery, editor, publish/export, settings, assets, and admin entry points.
                </p>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
                    <a className="retro-btn retro-btn--primary" href="/dashboard">
                        Open Dashboard
                    </a>
                    <a className="retro-btn" href="/templates">
                        Browse Templates
                    </a>
                    <a className="retro-btn" href="/editor">
                        Launch Editor
                    </a>
                </div>
            </section>

            <section className="retro-card">
                <h2 className="retro-h2">System</h2>
                <p className="retro-p">
                    Backend base URL: <code>{getBackendBaseUrl() || '(same origin)'}</code>
                </p>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
                    <button className="retro-btn" type="button" onClick={checkHealth}>
                        {healthStatus === 'checking' ? 'Checking…' : 'Check Backend Health'}
                    </button>
                </div>

                <div style={{ marginTop: 12 }}>
                    <p className="retro-p">
                        Status:{' '}
                        <strong>
                            {healthStatus === 'idle'
                                ? 'Idle'
                                : healthStatus === 'checking'
                                  ? 'Checking'
                                  : healthStatus === 'ok'
                                    ? 'OK'
                                    : 'Error'}
                        </strong>
                    </p>
                    {healthDetails ? (
                        <pre
                            style={{
                                marginTop: 10,
                                whiteSpace: 'pre-wrap',
                                wordBreak: 'break-word',
                                fontSize: 12,
                                color: 'var(--retro-muted)',
                            }}
                        >
                            {healthDetails}
                        </pre>
                    ) : null}
                </div>
            </section>

            <section className="retro-card">
                <h2 className="retro-h2">What’s next</h2>
                <ul className="retro-list">
                    <li>
                        Auth UI (login/register) once backend exposes auth endpoints in OpenAPI.
                    </li>
                    <li>Projects CRUD + pages & components model, backed by API.</li>
                    <li>Drag-and-drop editor canvas + component palette.</li>
                    <li>Live preview + export/publish flows.</li>
                </ul>
            </section>

            <section className="retro-card">
                <h2 className="retro-h2">Navigation</h2>
                <div className="retro-grid retro-grid--2">
                    <a className="retro-btn" href="/assets">
                        Asset Manager
                    </a>
                    <a className="retro-btn" href="/settings">
                        Settings
                    </a>
                    <a className="retro-btn" href="/publish">
                        Publish
                    </a>
                    <a className="retro-btn" href="/export">
                        Export
                    </a>
                </div>
            </section>
        </div>
    );
}
