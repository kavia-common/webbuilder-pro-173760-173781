import Link from 'next/link';
import React from 'react';

type RetroLayoutProps = {
    children: React.ReactNode;
};

// PUBLIC_INTERFACE
export default function RetroLayout(props: RetroLayoutProps) {
    /** App shell with retro sidebar + topbar. */
    const { children } = props;

    return (
        <div className="min-h-screen bg-[var(--retro-bg)] text-[var(--retro-ink)]">
            <header className="retro-topbar">
                <div className="retro-topbar__brand">
                    <span className="retro-badge">WEBBUILDER PRO</span>
                    <span className="retro-topbar__subtitle">Build sites fast. Export clean.</span>
                </div>
                <nav className="retro-topbar__nav" aria-label="Top navigation">
                    <Link className="retro-link" href="/dashboard">
                        Dashboard
                    </Link>
                    <Link className="retro-link" href="/templates">
                        Templates
                    </Link>
                    <Link className="retro-link" href="/editor">
                        Editor
                    </Link>
                    <Link className="retro-link" href="/admin">
                        Admin
                    </Link>
                    <Link className="retro-link" href="/login">
                        Login
                    </Link>
                </nav>
            </header>

            <div className="retro-frame">
                <aside className="retro-sidebar" aria-label="Sidebar navigation">
                    <div className="retro-card">
                        <h2 className="retro-h2">Workspace</h2>
                        <ul className="retro-list">
                            <li>
                                <Link className="retro-link" href="/dashboard">
                                    Projects
                                </Link>
                            </li>
                            <li>
                                <Link className="retro-link" href="/assets">
                                    Assets
                                </Link>
                            </li>
                            <li>
                                <Link className="retro-link" href="/settings">
                                    Settings
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="retro-card">
                        <h2 className="retro-h2">Quick Actions</h2>
                        <ul className="retro-list">
                            <li>
                                <Link className="retro-link" href="/editor">
                                    New Page
                                </Link>
                            </li>
                            <li>
                                <Link className="retro-link" href="/publish">
                                    Publish
                                </Link>
                            </li>
                            <li>
                                <Link className="retro-link" href="/export">
                                    Export
                                </Link>
                            </li>
                        </ul>
                    </div>
                </aside>

                <main className="retro-main" role="main">
                    {children}
                </main>
            </div>

            <footer className="retro-footer">
                <span>© {new Date().getFullYear()} Webbuilder Pro</span>
                <span className="retro-footer__hint">Retro UI • Modern build pipeline</span>
            </footer>
        </div>
    );
}
