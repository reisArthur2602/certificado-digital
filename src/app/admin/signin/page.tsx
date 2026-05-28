'use client';

import Link from 'next/link';
import { useState } from 'react';

const SignIn = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [remember, setRemember] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = (e: { preventDefault: () => void }) => {
        e.preventDefault();
        setError(null);

        if (!email || !password) {
            setError('Informe seu e-mail e senha.');
            return;
        }

        setLoading(true);
        // TODO: integrar com a API de autenticação do consultor.
        setTimeout(() => {
            setLoading(false);
            setError('Credenciais inválidas. Verifique e tente novamente.');
        }, 1200);
    };

    return (
        <div className="flex flex-1 bg-slate-50">
            {/* Painel esquerdo (formulário) */}
            <div className="flex w-full flex-col px-6 py-10 sm:px-10 lg:w-1/2 lg:px-16">
                <Link href="/" className="flex items-center gap-2">
                    <Logo />
                    <span className="text-lg font-bold tracking-tight text-slate-900">
                        Certi<span className="text-blue-600">BR</span>
                    </span>
                    <span className="ml-2 rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        Consultor
                    </span>
                </Link>

                <div className="my-auto flex w-full max-w-md flex-col self-center py-12">
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                            <LockIcon className="h-3.5 w-3.5" />
                            Área restrita da equipe
                        </span>
                        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                            Bem-vindo de volta
                        </h1>
                        <p className="mt-2 text-sm text-slate-600">
                            Entre com sua conta de consultor para acessar os pedidos pendentes e
                            acompanhar suas contratações.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm font-semibold text-slate-700"
                            >
                                E-mail corporativo
                            </label>
                            <div className="relative mt-1.5">
                                <span className="pointer-events-none absolute inset-y-0 left-0 grid w-10 place-items-center text-slate-400">
                                    <MailIcon />
                                </span>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="seu.nome@certibr.com.br"
                                    className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder-slate-400 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center justify-between">
                                <label
                                    htmlFor="password"
                                    className="block text-sm font-semibold text-slate-700"
                                >
                                    Senha
                                </label>
                                <Link
                                    href="#"
                                    className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                                >
                                    Esqueci minha senha
                                </Link>
                            </div>
                            <div className="relative mt-1.5">
                                <span className="pointer-events-none absolute inset-y-0 left-0 grid w-10 place-items-center text-slate-400">
                                    <KeyIcon />
                                </span>
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-10 text-sm text-slate-900 placeholder-slate-400 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((v) => !v)}
                                    className="absolute inset-y-0 right-0 grid w-10 place-items-center text-slate-400 hover:text-slate-600"
                                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                                >
                                    {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                                </button>
                            </div>
                        </div>

                        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                            <input
                                type="checkbox"
                                checked={remember}
                                onChange={(e) => setRemember(e.target.checked)}
                                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                            />
                            Manter sessão ativa neste dispositivo
                        </label>

                        {error && (
                            <div
                                role="alert"
                                className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
                            >
                                <AlertIcon className="mt-0.5 h-4 w-4 flex-shrink-0" />
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
                        >
                            {loading ? (
                                <>
                                    <SpinnerIcon />
                                    Autenticando…
                                </>
                            ) : (
                                <>
                                    Entrar
                                    <svg
                                        className="h-4 w-4 transition group-hover:translate-x-0.5"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 flex items-center gap-3 text-xs text-slate-500">
                        <ShieldCheckIcon className="h-4 w-4 text-emerald-500" />
                        Conexão criptografada · Acesso monitorado e auditado
                    </div>
                </div>

                <p className="text-center text-xs text-slate-400 lg:text-left">
                    É cliente buscando seu certificado?{' '}
                    <Link href="/" className="font-semibold text-blue-600 hover:text-blue-700">
                        Voltar para o site
                    </Link>
                </p>
            </div>

            {/* Painel direito (branding) */}
            <aside className="relative hidden overflow-hidden bg-linear-to-br from-blue-700 via-blue-600 to-blue-800 lg:flex lg:w-1/2 lg:flex-col lg:justify-between lg:p-16 lg:text-white">
                <div
                    className="pointer-events-none absolute inset-0 opacity-30"
                    style={{
                        backgroundImage:
                            'radial-gradient(circle at 20% 30%, white 1px, transparent 1px), radial-gradient(circle at 80% 70%, white 1px, transparent 1px)',
                        backgroundSize: '60px 60px, 80px 80px',
                    }}
                />

                <div className="relative">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                        Painel do Consultor
                    </span>
                    <h2 className="mt-6 text-3xl font-extrabold leading-tight">
                        Acompanhe pedidos, dados e entregas em um só lugar.
                    </h2>
                    <p className="mt-4 max-w-md text-blue-100">
                        Recebimento automático dos pedidos pagos, fluxo guiado de contratação com a
                        certificadora parceira e histórico completo do cliente.
                    </p>
                </div>

                {/* Mock card de pedido */}
                <div className="relative my-10">
                    <div className="rounded-2xl border border-white/15 bg-white/10 p-5 shadow-xl backdrop-blur">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs text-blue-200">Pedido #20259</p>
                                <p className="text-base font-bold">Maria Oliveira Santos</p>
                            </div>
                            <span className="rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-200">
                                AGUARDANDO DOCS
                            </span>
                        </div>

                        <div className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm">
                            <Row label="Produto" value="e-CPF A1 · 1 ano" />
                            <Row label="Pagamento" value="Pix · R$ 119,00" />
                            <Row label="Parceira" value="Certisign" />
                        </div>

                        <div className="mt-4 flex items-center gap-2 text-xs text-emerald-300">
                            <CheckIcon />
                            Pagamento confirmado há 3 min
                        </div>
                    </div>

                    <div className="absolute -bottom-4 -right-4 hidden rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur sm:block">
                        <div className="flex items-center gap-2 text-xs">
                            <div className="grid h-8 w-8 place-items-center rounded-full bg-emerald-500 text-white">
                                <CheckIcon className="h-4 w-4 text-white" />
                            </div>
                            <div>
                                <p className="font-semibold">12 pedidos</p>
                                <p className="text-blue-200">concluídos hoje</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative text-xs text-blue-200">
                    © 2026 CertiBR · Uso restrito a colaboradores autorizados
                </div>
            </aside>
        </div>
    );
};

export default SignIn;

/* ---------- Helpers ---------- */

const Row = ({ label, value }: { label: string; value: string }) => (
    <div className="flex items-center justify-between">
        <span className="text-blue-200">{label}</span>
        <span className="font-medium text-white">{value}</span>
    </div>
);

const Logo = () => (
    <div className="grid h-8 w-8 place-items-center rounded-lg bg-linear-to-br from-blue-600 to-blue-800 text-white shadow-md">
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-5 w-5"
            stroke="currentColor"
            strokeWidth={2.2}
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3l8 4v5c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V7l8-4z"
            />
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
        </svg>
    </div>
);

/* ---------- Icons ---------- */

const MailIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9 6 9-6" />
    </svg>
);

const KeyIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
        <circle cx="8" cy="15" r="3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 12.5L20 3m-4 4l3 3" />
    </svg>
);

const LockIcon = ({ className = 'h-4 w-4' }: { className?: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        className={className}
    >
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 11V7a4 4 0 118 0v4" />
    </svg>
);

const EyeIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"
        />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

const EyeOffIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 3l18 18M10.6 6.1A10.4 10.4 0 0112 6c6.5 0 10 7 10 7a17.7 17.7 0 01-3.2 4.1M6.6 6.6A17.7 17.7 0 002 13s3.5 7 10 7c1.4 0 2.7-.3 3.9-.8M9.9 9.9a3 3 0 004.2 4.2"
        />
    </svg>
);

const AlertIcon = ({ className = 'h-4 w-4' }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm-1 5h2v7h-2V7zm0 9h2v2h-2v-2z" />
    </svg>
);

const SpinnerIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 animate-spin">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.25" strokeWidth="4" />
        <path
            d="M22 12a10 10 0 01-10 10"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
        />
    </svg>
);

const ShieldCheckIcon = ({ className = 'h-4 w-4' }: { className?: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        className={className}
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3l8 4v5c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V7l8-4z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
    </svg>
);

const CheckIcon = ({ className = 'h-4 w-4 text-emerald-400' }: { className?: string }) => (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path
            fillRule="evenodd"
            d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.5-3.5a1 1 0 111.42-1.42L8.5 12.08l6.79-6.79a1 1 0 011.414 0z"
            clipRule="evenodd"
        />
    </svg>
);
