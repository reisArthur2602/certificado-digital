'use client';

import {
    AlertCircle,
    ArrowRight,
    Bell,
    Check,
    Loader2,
    Lock,
    MessageCircle,
    ShieldCheck,
    Smartphone,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { USER, firstName } from '../painel/_lib/orders';

const onlyDigits = (value: string) => value.replace(/\D/g, '');

const formatPhone = (value: string) => {
    const digits = onlyDigits(value).slice(0, 11);
    if (digits.length === 0) return '';
    if (digits.length <= 2) return `(${digits}`;
    if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
};

const isValidPhone = (value: string) => {
    const digits = onlyDigits(value);
    return digits.length === 10 || digits.length === 11;
};

const Onboarding = () => {
    const router = useRouter();
    const [phone, setPhone] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = (e: { preventDefault: () => void }) => {
        e.preventDefault();
        setError(null);

        if (!isValidPhone(phone)) {
            setError('Informe um número de celular válido com DDD.');
            return;
        }

        setLoading(true);
        // TODO: integrar com a API para salvar o telefone e concluir o cadastro.
        setTimeout(() => {
            router.push('/app/painel');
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
                    <span className="ml-2 rounded-md bg-blue-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        Cliente
                    </span>
                </Link>

                <div className="my-auto flex w-full max-w-md flex-col self-center py-12">
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                            <Check className="h-3.5 w-3.5" />
                            Falta só um passo
                        </span>
                        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                            Bem-vindo(a), {firstName(USER.name)}!
                        </h1>
                        <p className="mt-2 text-sm text-slate-600">
                            Para concluir seu cadastro, adicione um número de celular. É por ele que
                            enviaremos as atualizações do seu certificado pelo WhatsApp.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                        <div>
                            <label
                                htmlFor="phone"
                                className="block text-sm font-semibold text-slate-700"
                            >
                                Celular (com DDD)
                            </label>
                            <div className="relative mt-1.5">
                                <span className="pointer-events-none absolute inset-y-0 left-0 grid w-10 place-items-center text-slate-400">
                                    <Smartphone className="h-4 w-4" />
                                </span>
                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    inputMode="tel"
                                    autoComplete="tel"
                                    required
                                    value={phone}
                                    onChange={(e) => setPhone(formatPhone(e.target.value))}
                                    placeholder="(11) 99999-9999"
                                    className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder-slate-400 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                                />
                            </div>
                            <p className="mt-1.5 text-xs text-slate-500">
                                Use um número com WhatsApp para acompanhar tudo em tempo real.
                            </p>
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
                            disabled={loading}
                            className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Concluindo cadastro…
                                </>
                            ) : (
                                <>
                                    Concluir cadastro
                                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 flex items-center gap-3 text-xs text-slate-500">
                        <Lock className="h-4 w-4 text-emerald-500" />
                        Seus dados são protegidos · Usamos seu número apenas para o seu certificado
                    </div>
                </div>

                <p className="text-center text-xs text-slate-400 lg:text-left">
                    Não é {firstName(USER.name)}?{' '}
                    <Link
                        href="/app/signin"
                        className="font-semibold text-blue-600 hover:text-blue-700"
                    >
                        Sair da conta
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
                        Quase tudo pronto
                    </span>
                    <h2 className="mt-6 text-3xl font-extrabold leading-tight">
                        Você no controle, a gente cuidando do resto.
                    </h2>
                    <p className="mt-4 max-w-md text-blue-100">
                        Com seu celular cadastrado, avisamos cada etapa da emissão direto no WhatsApp —
                        sem você precisar ficar checando.
                    </p>
                </div>

                <ul className="relative my-10 space-y-4">
                    {BENEFITS.map((benefit) => (
                        <li key={benefit.title} className="flex items-start gap-3">
                            <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-white ring-1 ring-white/15 backdrop-blur">
                                {benefit.icon}
                            </span>
                            <div>
                                <p className="font-semibold">{benefit.title}</p>
                                <p className="text-sm text-blue-100">{benefit.description}</p>
                            </div>
                        </li>
                    ))}
                </ul>

                <div className="relative text-xs text-blue-200">
                    © 2026 CertiBR · Certificados Digitais ICP-Brasil
                </div>
            </aside>
        </div>
    );
};

export default Onboarding;

/* ---------- Benefícios (branding) ---------- */

const BENEFITS = [
    {
        title: 'Avisos no WhatsApp',
        description: 'Cada mudança de status chega na hora, sem precisar abrir o painel.',
        icon: <MessageCircle className="h-4 w-4" />,
    },
    {
        title: 'Lembretes de pendência',
        description: 'Se faltar algum documento, a gente te lembra para não travar a emissão.',
        icon: <Bell className="h-4 w-4" />,
    },
    {
        title: 'Suporte ágil',
        description: 'Precisou de ajuda? Falamos com você pelo mesmo número.',
        icon: <ShieldCheck className="h-4 w-4" />,
    },
];

/* ---------- Logo ---------- */

const Logo = () => (
    <div className="grid h-8 w-8 place-items-center rounded-lg bg-linear-to-br from-blue-600 to-blue-800 text-white shadow-md">
        <ShieldCheck className="h-5 w-5" />
    </div>
);
