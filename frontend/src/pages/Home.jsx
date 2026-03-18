import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import useDiscoveryStore from '../store/discoveryStore';
import { getAllSessions, deleteSession } from '../api/client';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import ThemeToggle from '../components/ui/ThemeToggle';

export default function Home() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const resetStore = useDiscoveryStore((s) => s.resetStore);

    const {
        data: sessions,
        isLoading,
        error,
        refetch,
    } = useQuery({
        queryKey: ['sessions'],
        queryFn: getAllSessions,
    });

    const handleNewSession = () => {
        resetStore();
        localStorage.removeItem('alaide_session_id');
        navigate('/discovery');
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this session permanently?')) return;
        try {
            await deleteSession(id);
            refetch();
        } catch (err) {
            console.error('Delete failed:', err);
        }
    };

    const handleContinue = async (session) => {
        try {
            const store = useDiscoveryStore.getState();
            store.setSessionId(session.id);
            localStorage.setItem('alaide_session_id', session.id);

            const cached = localStorage.getItem(`alaide_session_${session.id}`);
            if (cached) {
                const parsed = JSON.parse(cached);
                if (parsed.client) store.setClient(parsed.client);
                store.setStep(parsed.currentStep || 0);
                store.setStatus(parsed.status || 'draft');
                useDiscoveryStore.setState({
                    departments: parsed.departments || [],
                    techStack: parsed.techStack || [],
                    globalPainPoints: parsed.globalPainPoints || [],
                });
            } else {
                const { getSession } = await import('../api/client');
                const detail = await getSession(session.id);
                if (detail.data) {
                    const parsed = JSON.parse(detail.data);
                    if (parsed.client) store.setClient(parsed.client);
                    store.setStep(parsed.currentStep || 0);
                    store.setStatus(parsed.status || 'draft');
                    useDiscoveryStore.setState({
                        departments: parsed.departments || [],
                        techStack: parsed.techStack || [],
                        globalPainPoints: parsed.globalPainPoints || [],
                    });
                }
            }

            if (session.status === 'complete') {
                navigate('/output');
            } else {
                navigate('/discovery');
            }
        } catch (err) {
            console.error('Failed to load session:', err);
            navigate('/discovery');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-brand-950">
            {/* Decorative elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl" />
                <div className="absolute top-1/3 -left-20 w-72 h-72 bg-accent-600/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-brand-500/5 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10">
                {/* Header */}
                <header className="px-6 py-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="text-xl font-bold brand-text tracking-tight">ALAIDE</span>
                        <span className="text-xs font-medium text-slate-500 hidden sm:inline">Discovery Studio</span>
                    </div>
                    <div className="flex items-center gap-3">
                        {user && (
                            <span className="text-xs text-slate-400 hidden sm:inline">
                                {user.full_name || user.email}
                            </span>
                        )}
                        <ThemeToggle />
                        <button
                            onClick={() => { logout(); navigate('/login'); }}
                            className="text-xs text-slate-500 hover:text-red-400 transition-colors font-medium px-2 py-1 rounded-lg hover:bg-white/5"
                        >
                            Sign out
                        </button>
                    </div>
                </header>

                {/* Hero */}
                <div className="flex flex-col items-center justify-center px-4 pt-12 md:pt-20 pb-16 animate-fade-up">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 mb-6">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
                        <span className="text-xs font-medium text-brand-300">Intelligence crafted for you</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight text-center leading-tight">
                        Discovery<br />
                        <span className="brand-text">Studio</span>
                    </h1>

                    <p className="text-base text-slate-400 mb-10 text-center max-w-lg leading-relaxed">
                        Guide structured client discovery sessions. Capture processes,
                        pain points, and tech stack — then generate professional reports.
                    </p>

                    <Button variant="primary" size="lg" onClick={handleNewSession} className="!px-8 !py-3.5 !text-base">
                        <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                        Start New Discovery Session
                    </Button>
                </div>

                {/* Sessions List */}
                <div className="max-w-3xl mx-auto px-4 pb-20">
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="text-base font-semibold text-white flex items-center gap-2">
                            <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Past Sessions
                        </h2>
                        {sessions && sessions.length > 0 && (
                            <span className="text-xs text-slate-500 font-medium">
                                {sessions.length} session{sessions.length !== 1 ? 's' : ''}
                            </span>
                        )}
                    </div>

                    {isLoading && (
                        <div className="flex flex-col items-center py-12 gap-3">
                            <div className="relative w-10 h-10">
                                <div className="absolute inset-0 rounded-full border-2 border-brand-500/20" />
                                <div className="absolute inset-0 rounded-full border-2 border-brand-500 border-t-transparent animate-spin" />
                            </div>
                            <span className="text-slate-500 text-sm">Loading sessions...</span>
                        </div>
                    )}

                    {error && (
                        <div className="text-center py-12 animate-fade-in">
                            <div className="inline-flex flex-col items-center gap-3 bg-red-500/5 border border-red-500/20 rounded-2xl px-8 py-6">
                                <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                                </svg>
                                <p className="text-red-400 text-sm font-medium">
                                    Failed to load sessions. Is the backend running?
                                </p>
                                <Button variant="secondary" size="sm" onClick={() => refetch()}>
                                    Retry
                                </Button>
                            </div>
                        </div>
                    )}

                    {!isLoading && !error && sessions && sessions.length === 0 && (
                        <div className="text-center py-16 animate-fade-in">
                            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center">
                                <svg className="w-6 h-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                                </svg>
                            </div>
                            <p className="text-slate-500 text-sm font-medium">No sessions yet</p>
                            <p className="text-slate-600 text-xs mt-1">Start your first discovery above.</p>
                        </div>
                    )}

                    {!isLoading && !error && sessions && sessions.length > 0 && (
                        <div className="space-y-2.5">
                            {sessions.map((session, index) => (
                                <div
                                    key={session.id}
                                    className="group bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-sm border border-white/[0.06] hover:border-white/[0.1] rounded-2xl px-5 py-4 flex items-center justify-between transition-all duration-200 animate-fade-up"
                                    style={{ animationDelay: `${index * 50}ms` }}
                                >
                                    <div className="flex-1 min-w-0">
                                        <p className="text-white font-semibold text-sm truncate">
                                            {session.client_name || 'Untitled Session'}
                                        </p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-xs text-slate-500">
                                                {new Date(session.updated_at).toLocaleDateString()}
                                            </span>
                                            <span className="text-slate-700">|</span>
                                            <span
                                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold tracking-wide uppercase ${
                                                    session.status === 'complete'
                                                        ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                                                        : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                                }`}
                                            >
                                                <span className={`w-1 h-1 rounded-full ${
                                                    session.status === 'complete' ? 'bg-green-400' : 'bg-amber-400'
                                                }`} />
                                                {session.status === 'complete' ? 'Complete' : 'Draft'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 ml-4">
                                        <Button
                                            variant="secondary"
                                            size="sm"
                                            onClick={() => handleContinue(session)}
                                            className="!border-white/10 !text-white !bg-white/5 hover:!bg-white/10"
                                        >
                                            {session.status === 'complete' ? 'View' : 'Continue'}
                                            <svg className="w-3.5 h-3.5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                            </svg>
                                        </Button>
                                        <button
                                            onClick={() => handleDelete(session.id)}
                                            className="text-slate-600 hover:text-red-400 transition-all duration-200 p-1.5 rounded-lg hover:bg-red-500/10 opacity-0 group-hover:opacity-100"
                                            title="Delete session"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
