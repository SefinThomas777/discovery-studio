import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import ThemeToggle from '../components/ui/ThemeToggle';

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const apiBase = import.meta.env.VITE_API_BASE_URL;
            if (!apiBase) {
                setError('App misconfigured: API URL not set.');
                setLoading(false);
                return;
            }

            const res = await fetch(`${apiBase}/api/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email.trim(), password }),
            });

            let data;
            try {
                data = await res.json();
            } catch {
                setError('Unexpected server response. Please try again.');
                setLoading(false);
                return;
            }

            if (!res.ok) {
                setError(data.detail || 'Invalid email or password');
                setLoading(false);
                return;
            }

            login(data.access_token, data.user);
            navigate('/');
        } catch {
            setError('Cannot reach server. Please check your connection.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-brand-950 flex flex-col">
            {/* Decorative */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl" />
                <div className="absolute top-1/3 -left-20 w-72 h-72 bg-accent-600/10 rounded-full blur-3xl" />
            </div>

            <header className="relative z-10 px-6 py-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <span className="text-xl font-bold brand-text tracking-tight">ALAIDE</span>
                    <span className="text-xs font-medium text-slate-500 hidden sm:inline">Discovery Studio</span>
                </div>
                <ThemeToggle />
            </header>

            <div className="relative z-10 flex-1 flex items-center justify-center px-4 pb-20">
                <div className="w-full max-w-sm">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-white mb-2">Welcome back</h1>
                        <p className="text-slate-400 text-sm">Sign in to your account</p>
                    </div>

                    <form onSubmit={handleSubmit} className="bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] rounded-2xl p-6 space-y-4">
                        {error && (
                            <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-sm text-red-400">
                                {error}
                            </div>
                        )}

                        <div className="space-y-1.5">
                            <label className="block text-sm font-medium text-slate-300">Email</label>
                            <input
                                type="email"
                                required
                                autoComplete="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/[0.1] text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500/50 transition-all"
                                placeholder="you@company.com"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="block text-sm font-medium text-slate-300">Password</label>
                            <input
                                type="password"
                                required
                                autoComplete="current-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/[0.1] text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500/50 transition-all"
                                placeholder="Enter your password"
                            />
                        </div>

                        <Button
                            type="submit"
                            variant="primary"
                            size="md"
                            disabled={loading}
                            className="!w-full !py-2.5"
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </Button>

                        <p className="text-center text-sm text-slate-500">
                            Don't have an account?{' '}
                            <Link to="/signup" className="text-brand-400 hover:text-brand-300 font-medium">
                                Create one
                            </Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}
