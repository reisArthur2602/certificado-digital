'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { USER, firstName, initials } from '../_lib/orders';
import { ChevronDown, CircleHelp, LayoutGrid, List, LogOut, ShieldCheck } from 'lucide-react';

const Logo = () => (
    <div className="grid h-8 w-8 place-items-center rounded-lg bg-linear-to-br from-blue-600 to-blue-800 text-white shadow-md">
        <ShieldCheck className="h-5 w-5" />
    </div>
);

const NAV_LINKS = [
    { href: '/app/painel', label: 'Painel', icon: <LayoutGrid className="h-4 w-4" /> },
    { href: '/app/painel/pedidos', label: 'Meus pedidos', icon: <List className="h-4 w-4" /> },
];

export const UserHeader = () => {
    const pathname = usePathname();

    return (
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 backdrop-blur">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
                <div className="flex items-center gap-6">
                    <Link href="/" className="flex items-center gap-2">
                        <Logo />
                        <span className="text-lg font-bold tracking-tight text-slate-900">
                            Certi<span className="text-blue-600">BR</span>
                        </span>
                    </Link>
                </div>

                <div className="flex items-center gap-2">
                    <a
                        href="https://wa.me/5511999999999"
                        className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 sm:inline-flex"
                    >
                        <CircleHelp className="h-4 w-4" />
                        Suporte
                    </a>
                    <UserMenu pathname={pathname} />
                </div>
            </div>
        </header>
    );
};

const UserMenu = ({ pathname }: { pathname: string }) => {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpen(false);
        };
        document.addEventListener('mousedown', onClick);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('mousedown', onClick);
            document.removeEventListener('keydown', onKey);
        };
    }, []);

    const close = () => setOpen(false);

    return (
        <div ref={ref} className="relative">
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={open}
                className="flex items-center gap-2 rounded-full border border-slate-200 bg-white p-1 pr-2 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
            >
                <div className="grid h-8 w-8 place-items-center rounded-full bg-linear-to-br from-blue-500 to-blue-700 text-xs font-bold text-white">
                    {initials(USER.name)}
                </div>
                <span className="hidden text-xs font-semibold leading-tight text-slate-900 sm:block">
                    {firstName(USER.name)}
                </span>
                <ChevronDown
                    className={`h-4 w-4 text-slate-400 transition ${open ? 'rotate-180' : ''}`}
                />
            </button>

            {open && (
                <div
                    role="menu"
                    className="absolute right-0 z-40 mt-2 w-60 origin-top-right overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg shadow-slate-200/60"
                >
                    <div className="border-b border-slate-100 px-4 py-3">
                        <p className="truncate text-sm font-semibold text-slate-900">{USER.name}</p>
                        <p className="truncate text-xs text-slate-500">{USER.email}</p>
                    </div>

                    <nav className="p-1.5">
                        {NAV_LINKS.map((link) => {
                            const active =
                                link.href === '/app/painel'
                                    ? pathname === link.href
                                    : pathname.startsWith(link.href);
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    role="menuitem"
                                    onClick={close}
                                    className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                                        active
                                            ? 'bg-blue-50 text-blue-700'
                                            : 'text-slate-700 hover:bg-slate-100'
                                    }`}
                                >
                                    {link.icon}
                                    {link.label}
                                </Link>
                            );
                        })}
                        <a
                            href="https://wa.me/5511999999999"
                            role="menuitem"
                            onClick={close}
                            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 sm:hidden"
                        >
                            <CircleHelp className="h-4 w-4" />
                            Suporte
                        </a>
                    </nav>

                    <div className="border-t border-slate-100 p-1.5">
                        <Link
                            href="/app/signin"
                            role="menuitem"
                            onClick={close}
                            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
                        >
                            <LogOut className="h-4 w-4" />
                            Sair
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
};
