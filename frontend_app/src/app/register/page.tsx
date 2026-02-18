'use client';

import Link from 'next/link';
import React from 'react';
import { ApiError } from '@/lib/apiClient';
import { createAuthedApiClient, setStoredToken } from '@/lib/auth';

type RegisterResponse = {
    token: string;
};

type RegisterRequest = {
    email: string;
    password: string;
};

// PUBLIC_INTERFACE
export default function RegisterPage() {
    /** Registration screen. Wires to backend auth endpoint once available. */
    const [email, setEmail] = React.useState<string>('');
    const [password, setPassword] = React.useState<string>('');
    const [confirm, setConfirm] = React.useState<string>('');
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
        if (password.length < 8) {
            setStatus('error');
            setMessage('Password must be at least 8 characters.');
            return;
        }
        if (password !== confirm) {
            setStatus('error');
            setMessage('Passwords do not match.');
            return;
        }

        try {
            // Expected future endpoint: POST /auth/register {email, password} -> {token}
            const client = createAuthedApiClient();
            const res = await client.post<RegisterResponse>('/auth/register', {
                email: email.trim(),
                password,
            } satisfies RegisterRequest);

            if (!res?.token) {
                setStatus('error');
                setMessage('Register did not return a token.');
                return;
            }

            setStoredToken(res.token);
            setStatus('success');
            setMessage('Account created. Redirecting to dashboard…');

            window.location.href = '/dashboard';
        } catch (err) {
            setStatus('error');
            if (err instanceof ApiError) {
                setMessage(`Register failed (${err.status}). ${err.bodyText || ''}`.trim());
            } else if (err instanceof Error) {
                setMessage(err.message);
            } else {
                setMessage('Unknown error');
            }
        }
    }

    return (
        <section className="retro-card">
            <h1 className="retro-h1">Create account</h1>
            <p className="retro-p retro-mt-10">Sign up to start building projects.</p>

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
                        autoComplete="new-password"
                        required
                    />
                </div>

                <div className="retro-field">
                    <label className="retro-label" htmlFor="confirm">
                        Confirm password
                    </label>
                    <input
                        id="confirm"
                        className="retro-input"
                        type="password"
                        value={confirm}
                        onChange={(e) => setConfirm(e.target.value)}
                        autoComplete="new-password"
                        required
                    />
                </div>

                <div className="retro-actions">
                    <button className="retro-btn retro-btn--primary" type="submit" disabled={status === 'loading'}>
                        {status === 'loading' ? 'Creating…' : 'Create account'}
                    </button>
                    <Link className="retro-btn" href="/login">
                        Back to login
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
