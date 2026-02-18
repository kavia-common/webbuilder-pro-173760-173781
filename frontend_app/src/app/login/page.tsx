'use client';

import Link from 'next/link';
import React from 'react';
import { ApiError } from '@/lib/apiClient';
import { createAuthedApiClient, setStoredToken } from '@/lib/auth';

type LoginResponse = {
    token: string;
};

type LoginRequest = {
    email: string;
    password: string;
};

// PUBLIC_INTERFACE
export default function LoginPage() {
    /** Login screen. Wires to backend auth endpoint once available. */
    const [email, setEmail] = React.useState<string>('');
    const [password, setPassword] = React.useState<string>('');
    const [status, setStatus] = React.useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [message, setMessage] = React.useState<string>('');

    async function onSubmit(e: React.FormEvent<HTMLFormElement>): Promise<void> {
        e.preventDefault();
        setStatus('loading');
        setMessage('');

        if (!email.trim() || !password) {
            setStatus('error');
            setMessage('Please enter email and password.');
            return;
        }

        try {
            // Expected future endpoint: POST /auth/login {email, password} -> {token}
            // Backend spec currently only has `/`; once backend adds auth, this works without frontend changes.
            const client = createAuthedApiClient();
            const res = await client.post<LoginResponse>('/auth/login', {
                email: email.trim(),
                password,
            } satisfies LoginRequest);

            if (!res?.token) {
                setStatus('error');
                setMessage('Login did not return a token.');
                return;
            }

            setStoredToken(res.token);
            setStatus('success');
            setMessage('Logged in. Redirecting to dashboard…');

            window.location.href = '/dashboard';
        } catch (err) {
            setStatus('error');
            if (err instanceof ApiError) {
                setMessage(`Login failed (${err.status}). ${err.bodyText || ''}`.trim());
            } else if (err instanceof Error) {
                setMessage(err.message);
            } else {
                setMessage('Unknown error');
            }
        }
    }

    return (
        <section className="retro-card">
            <h1 className="retro-h1">Login</h1>
            <p className="retro-p retro-mt-10">
                Use your account to access projects and the editor. (Backend auth endpoints must be enabled.)
            </p>

            <form className="retro-form retro-mt-14" onSubmit={onSubmit}>
                <div className="retro-field">
                    <label className="retro-label" htmlFor="email">
                        Email
                    </label>
                    <input
                        id="email"
                        className="retro-input"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        required
                    />
                </div>

                <div className="retro-field">
                    <label className="retro-label" htmlFor="password">
                        Password
                    </label>
                    <input
                        id="password"
                        className="retro-input"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                        required
                    />
                </div>

                <div className="retro-actions">
                    <button className="retro-btn retro-btn--primary" type="submit" disabled={status === 'loading'}>
                        {status === 'loading' ? 'Signing in…' : 'Sign in'}
                    </button>
                    <Link className="retro-btn" href="/register">
                        Create account
                    </Link>
                </div>

                {message ? (
                    <p className={`retro-p retro-mt-10 ${status === 'error' ? 'retro-text-danger' : ''}`}>
                        {message}
                    </p>
                ) : null}
            </form>
        </section>
    );
}
