'use client';

import {
    AlertCircle,
    ArrowLeft,
    ArrowRight,
    Check,
    Lock,
    Loader2,
    Mail,
    RefreshCw,
    ShieldCheck,
    Sparkles,
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

const Signin = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [sent, setSent] = useState(false);

    const handleMagicLink = (e: { preventDefault: () => void }) => {
        e.preventDefault();
        setError(null);

        if (!isValidEmail(email)) {
            setError('Informe um e-mail válido para receber o link de acesso.');
            return;
        }

        setLoading(true);
        // TODO: integrar com a API de envio de link mágico.
        setTimeout(() => {
            setLoading(false);
            setSent(true);
        }, 1200);
    };

    const handleGoogle = () => {
        setError(null);
        setGoogleLoading(true);
        // TODO: integrar com o OAuth do Google.
        setTimeout(() => setGoogleLoading(false), 1200);
    };

    const resetToForm = () => {
        setSent(false);
        setError(null);
    };

    return (
        <div className="flex flex-1 bg-slate-50">
            {/* Painel esquerdo (acesso) */}
            <div className="flex w-full flex-col px-6 py-10 sm:px-10 lg:w-1/2 lg:px-16">
                <Link href="/" className="flex items-center gap-2">
                    <Logo />
                    <span className="text-lg font-bold tracking-tight text-slate-900">
                        Certi<span className="text-blue-600">BR</span>
                    </span>
                    <span className="ml-2 rounded-md bg-blue-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        Cliente
                    </span>
                </Link>

                <div className="my-auto flex w-full max-w-md flex-col self-center py-12">
                    {sent ? (
                        <MagicLinkSent
                            email={email}
                            loading={loading}
                            onResend={handleMagicLink}
                            onUseAnother={resetToForm}
                        />
                    ) : (
                        <>
                            <div>
                                <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                                    <ShieldCheck className="h-3.5 w-3.5" />
                                    Área do cliente
                                </span>
                                <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                                    Acesse seu certificado
                                </h1>
                                <p className="mt-2 text-sm text-slate-600">
                                    Entre para acompanhar a emissão, enviar documentos e baixar seu
                                    certificado digital. Sem senha.
                                </p>
                            </div>

                            <div className="mt-8 space-y-5">
                                <button
                                    type="button"
                                    onClick={handleGoogle}
                                    disabled={googleLoading || loading}
                                    className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {googleLoading ? (
                                        <>
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            Conectando…
                                        </>
                                    ) : (
                                        <>
                                            <GoogleIcon />
                                            Continuar com Google
                                        </>
                                    )}
                                </button>

                                <div className="flex items-center gap-3">
                                    <span className="h-px flex-1 bg-slate-200" />
                                    <span className="text-xs font-medium text-slate-400">
                                        ou com link mágico
                                    </span>
                                    <span className="h-px flex-1 bg-slate-200" />
                                </div>

                                <form onSubmit={handleMagicLink} className="space-y-5" noValidate>
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block text-sm font-semibold text-slate-700"
                                        >
                                            E-mail
                                        </label>
                                        <div className="relative mt-1.5">
                                            <span className="pointer-events-none absolute inset-y-0 left-0 grid w-10 place-items-center text-slate-400">
                                                <Mail className="h-4 w-4" />
                                            </span>
                                            <input
                                                id="email"
                                                name="email"
                                                type="email"
                                                autoComplete="email"
                                                required
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="seu@email.com"
                                                className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder-slate-400 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                                            />
                                        </div>
                                    </div>

                                    {error && (
                                        <div
                                            role="alert"
                                            className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
                                        >
                                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                                            {error}
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={loading || googleLoading}
                                        className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
                                    >
                                        {loading ? (
                                            <>
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                                Enviando link…
                                            </>
                                        ) : (
                                            <>
                                                Enviar link de acesso
                                                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                                            </>
                                        )}
                                    </button>
                                </form>
                            </div>

                            <div className="mt-8 flex items-center gap-3 text-xs text-slate-500">
                                <Lock className="h-4 w-4 text-emerald-500" />
                                Conexão criptografada · Não compartilhamos seus dados
                            </div>
                        </>
                    )}
                </div>

                <p className="text-center text-xs text-slate-400 lg:text-left">
                    É consultor da equipe?{' '}
                    <Link
                        href="/admin/signin"
                        className="font-semibold text-blue-600 hover:text-blue-700"
                    >
                        Acessar painel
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
                        Acompanhamento em tempo real
                    </span>
                    <h2 className="mt-6 text-3xl font-extrabold leading-tight">
                        Do pagamento à entrega, sem fila e sem burocracia.
                    </h2>
                    <p className="mt-4 max-w-md text-blue-100">
                        Cuidamos de todo o processo do seu Certificado Digital e-CPF ou e-CNPJ. Você
                        acompanha cada etapa por aqui e recebe tudo por e-mail e WhatsApp.
                    </p>
                </div>

                {/* Mock card de acompanhamento */}
                <div className="relative my-10">
                    <div className="rounded-2xl border border-white/15 bg-white/10 p-5 shadow-xl backdrop-blur">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs text-blue-200">Pedido #20256</p>
                                <p className="text-base font-bold">e-CPF A1 · 1 ano</p>
                            </div>
                            <span className="rounded-full bg-violet-400/20 px-3 py-1 text-xs font-bold text-violet-100">
                                EM CONTRATAÇÃO
                            </span>
                        </div>

                        <ol className="mt-5 space-y-3 border-t border-white/10 pt-4">
                            {JOURNEY.map((step, idx) => (
                                <JourneyStep
                                    key={step.label}
                                    label={step.label}
                                    state={step.state}
                                    isLast={idx === JOURNEY.length - 1}
                                />
                            ))}
                        </ol>
                    </div>

                    <div className="absolute -bottom-4 -right-4 hidden rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur sm:block">
                        <div className="flex items-center gap-2 text-xs">
                            <div className="grid h-8 w-8 place-items-center rounded-full bg-emerald-500 text-white">
                                <Sparkles className="h-4 w-4" />
                            </div>
                            <div>
                                <p className="font-semibold">Entrega média</p>
                                <p className="text-blue-200">em poucas horas</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative text-xs text-blue-200">
                    © 2026 CertiBR · Certificados Digitais ICP-Brasil
                </div>
            </aside>
        </div>
    );
};

export default Signin;

/* ---------- Estado: link mágico enviado ---------- */

const MagicLinkSent = ({
    email,
    loading,
    onResend,
    onUseAnother,
}: {
    email: string;
    loading: boolean;
    onResend: (e: { preventDefault: () => void }) => void;
    onUseAnother: () => void;
}) => (
    <div>
        <div className="grid h-12 w-12 place-items-center rounded-full bg-blue-50 text-blue-600 ring-8 ring-blue-50/60">
            <Mail className="h-6 w-6" />
        </div>
        <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Verifique seu e-mail
        </h1>
        <p className="mt-2 text-sm text-slate-600">
            Enviamos um link de acesso para{' '}
            <span className="font-semibold text-slate-900">{email}</span>. Clique no link para
            entrar — ele expira em 15 minutos.
        </p>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <button
                type="button"
                onClick={onResend}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                    <RefreshCw className="h-4 w-4" />
                )}
                Reenviar link
            </button>
            <button
                type="button"
                onClick={onUseAnother}
                className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
            >
                <ArrowLeft className="h-4 w-4" />
                Usar outro e-mail
            </button>
        </div>

        <div className="mt-8 rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs text-slate-500">
            Não recebeu? Verifique a caixa de spam ou aguarde alguns instantes antes de reenviar.
        </div>
    </div>
);

/* ---------- Jornada (mock) ---------- */

type JourneyState = 'done' | 'current' | 'pending';

const JOURNEY: { label: string; state: JourneyState }[] = [
    { label: 'Pagamento confirmado', state: 'done' },
    { label: 'Documentos enviados', state: 'done' },
    { label: 'Em contratação com a certificadora', state: 'current' },
    { label: 'Certificado entregue', state: 'pending' },
];

const JourneyStep = ({
    label,
    state,
    isLast,
}: {
    label: string;
    state: JourneyState;
    isLast: boolean;
}) => (
    <li className="relative flex items-center gap-3">
        {!isLast && (
            <span
                className={`absolute left-2.75 top-6 h-3 w-0.5 ${
                    state === 'done' ? 'bg-emerald-300/70' : 'bg-white/20'
                }`}
                aria-hidden
            />
        )}
        {state === 'done' ? (
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-400 text-blue-900">
                <Check className="h-3.5 w-3.5" />
            </span>
        ) : state === 'current' ? (
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-blue-700 ring-4 ring-white/20">
                <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />
            </span>
        ) : (
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-white/30 text-white/40">
                <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
            </span>
        )}
        <span
            className={`text-sm ${
                state === 'pending' ? 'text-blue-200/70' : 'font-medium text-white'
            }`}
        >
            {label}
        </span>
    </li>
);

/* ---------- Logo & ícones ---------- */

const Logo = () => (
    <div className="grid h-8 w-8 place-items-center rounded-lg bg-linear-to-br from-blue-600 to-blue-800 text-white shadow-md">
        <ShieldCheck className="h-5 w-5" />
    </div>
);

const GoogleIcon = () => (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
        <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
        />
        <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0012 23z"
        />
        <path
            fill="#FBBC05"
            d="M5.84 14.1a6.6 6.6 0 010-4.2V7.06H2.18a11 11 0 000 9.88l3.66-2.84z"
        />
        <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
        />
    </svg>
);
