'use client';

import { AlertDialog } from '@/components/AlertDialog';
import {
    BadgeCheck,
    Ban,
    Bell,
    CircleDollarSign,
    CircleHelp,
    Download,
    Ellipsis,
    Eye,
    FileText,
    Hourglass,
    Image as ImageIcon,
    Inbox,
    LogOut,
    Plus,
    RefreshCw,
    Rocket,
    Search,
    Settings,
    ShieldCheck,
} from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

/* ---------- Tipos & dados mock ---------- */

type OrderStatus = 'aguardando_docs' | 'docs_recebidos' | 'em_contratacao' | 'entregue';

type SubmittedDocument = {
    id: string;
    label: string;
    fileName: string;
    fileType: 'image/jpeg' | 'image/png' | 'application/pdf';
    sizeKB: number;
    uploadedAt: string; // ISO
};

type Order = {
    id: string;
    customer: string;
    document: string;
    product: string;
    certifier: string | null;
    amount: number;
    paymentMethod: 'Pix' | 'Cartão' | 'Boleto';
    status: OrderStatus;
    paidAt: string; // ISO
    slaHours: number; // horas desde o pagamento
    consultant: string | null;
    submittedDocs?: SubmittedDocument[];
};

const MOCK_DOCS_CPF: SubmittedDocument[] = [
    {
        id: 'd1',
        label: 'RG ou CNH (frente)',
        fileName: 'rg-frente.jpg',
        fileType: 'image/jpeg',
        sizeKB: 842,
        uploadedAt: '2026-05-27T09:12:00',
    },
    {
        id: 'd2',
        label: 'RG ou CNH (verso)',
        fileName: 'rg-verso.jpg',
        fileType: 'image/jpeg',
        sizeKB: 791,
        uploadedAt: '2026-05-27T09:13:00',
    },
    {
        id: 'd3',
        label: 'Selfie segurando documento',
        fileName: 'selfie.jpg',
        fileType: 'image/jpeg',
        sizeKB: 1245,
        uploadedAt: '2026-05-27T09:15:00',
    },
];

const MOCK_DOCS_CNPJ: SubmittedDocument[] = [
    ...MOCK_DOCS_CPF,
    {
        id: 'd4',
        label: 'Contrato social',
        fileName: 'contrato-social.pdf',
        fileType: 'application/pdf',
        sizeKB: 2310,
        uploadedAt: '2026-05-27T09:17:00',
    },
    {
        id: 'd5',
        label: 'Cartão CNPJ',
        fileName: 'cartao-cnpj.pdf',
        fileType: 'application/pdf',
        sizeKB: 412,
        uploadedAt: '2026-05-27T09:18:00',
    },
];

const MOCK_ORDERS: Order[] = [
    {
        id: '20259',
        customer: 'Maria Oliveira Santos',
        document: '123.456.789-09',
        product: 'e-CPF A1 · 1 ano',
        certifier: null,
        amount: 119,
        paymentMethod: 'Pix',
        status: 'aguardando_docs',
        paidAt: '2026-05-27T11:32:00',
        slaHours: 2,
        consultant: null,
    },
    {
        id: '20258',
        customer: 'Ricardo Mendes Costa',
        document: '987.654.321-00',
        product: 'e-CNPJ A1 · 1 ano',
        certifier: null,
        amount: 169,
        paymentMethod: 'Cartão',
        status: 'aguardando_docs',
        paidAt: '2026-05-27T10:14:00',
        slaHours: 3,
        consultant: null,
    },
    {
        id: '20257',
        customer: 'Construtora Horizonte LTDA',
        document: '12.345.678/0001-90',
        product: 'e-CNPJ A3 · 3 anos',
        certifier: 'Certisign',
        amount: 259,
        paymentMethod: 'Pix',
        status: 'docs_recebidos',
        paidAt: '2026-05-27T08:45:00',
        slaHours: 5,
        consultant: 'Você',
        submittedDocs: MOCK_DOCS_CNPJ,
    },
    {
        id: '20256',
        customer: 'Larissa Souza Albuquerque',
        document: '456.123.789-01',
        product: 'e-CPF A1 · 1 ano',
        certifier: 'Soluti',
        amount: 119,
        paymentMethod: 'Pix',
        status: 'em_contratacao',
        paidAt: '2026-05-26T16:30:00',
        slaHours: 21,
        consultant: 'Você',
        submittedDocs: MOCK_DOCS_CPF,
    },
    {
        id: '20255',
        customer: 'Pedro Almeida Vieira',
        document: '321.654.987-22',
        product: 'e-CPF A1 · 1 ano',
        certifier: 'Serasa',
        amount: 119,
        paymentMethod: 'Boleto',
        status: 'em_contratacao',
        paidAt: '2026-05-26T14:00:00',
        slaHours: 24,
        consultant: 'Carla R.',
        submittedDocs: MOCK_DOCS_CPF,
    },
    {
        id: '20254',
        customer: 'Tech Solutions ME',
        document: '33.444.555/0001-12',
        product: 'e-CNPJ A1 · 1 ano',
        certifier: 'Valid',
        amount: 169,
        paymentMethod: 'Pix',
        status: 'entregue',
        paidAt: '2026-05-26T09:10:00',
        slaHours: 28,
        consultant: 'Você',
    },
    {
        id: '20253',
        customer: 'Ana Carolina Pereira',
        document: '654.321.987-44',
        product: 'e-CPF A1 · 1 ano',
        certifier: 'Certisign',
        amount: 119,
        paymentMethod: 'Pix',
        status: 'entregue',
        paidAt: '2026-05-25T18:50:00',
        slaHours: 42,
        consultant: 'Marcos L.',
    },
];

const STATUS_META: Record<OrderStatus, { label: string; tone: string; dot: string }> = {
    aguardando_docs: {
        label: 'Aguardando docs',
        tone: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
        dot: 'bg-amber-500',
    },
    docs_recebidos: {
        label: 'Docs recebidos',
        tone: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200',
        dot: 'bg-blue-500',
    },
    em_contratacao: {
        label: 'Em contratação',
        tone: 'bg-violet-50 text-violet-700 ring-1 ring-violet-200',
        dot: 'bg-violet-500',
    },
    entregue: {
        label: 'Entregue',
        tone: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
        dot: 'bg-emerald-500',
    },
};

type Tab = 'todos' | OrderStatus;

/* ---------- Página ---------- */

const Admin = () => {
    const [tab, setTab] = useState<Tab>('todos');
    const [search, setSearch] = useState('');

    // Alert Dialogs
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [rejectDocsOpen, setRejectDocsOpen] = useState(false);
    const [viewDocsOpen, setViewDocsOpen] = useState(false);
    const [startContractingOpen, setStartContractingOpen] = useState(false);
    const [updateStatusOpen, setUpdateStatusOpen] = useState(false);
    const [detailsOpen, setDetailsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return MOCK_ORDERS.filter((o) => {
            if (tab !== 'todos' && o.status !== tab) return false;
            if (!q) return true;
            return (
                o.id.includes(q) ||
                o.customer.toLowerCase().includes(q) ||
                o.document.toLowerCase().includes(q) ||
                o.product.toLowerCase().includes(q)
            );
        });
    }, [tab, search]);

    const counts = useMemo(() => {
        const all = MOCK_ORDERS;
        return {
            todos: all.length,
            aguardando_docs: all.filter((o) => o.status === 'aguardando_docs').length,
            docs_recebidos: all.filter((o) => o.status === 'docs_recebidos').length,
            em_contratacao: all.filter((o) => o.status === 'em_contratacao').length,
            entregue: all.filter((o) => o.status === 'entregue').length,
        };
    }, []);

    const stats = useMemo(() => {
        const pending = counts.aguardando_docs + counts.docs_recebidos;
        const inProgress = counts.em_contratacao;
        const deliveredToday = MOCK_ORDERS.filter(
            (o) => o.status === 'entregue' && o.slaHours <= 30
        ).length;
        const revenueToday = MOCK_ORDERS.filter((o) => o.slaHours <= 30).reduce(
            (sum, o) => sum + o.amount,
            0
        );
        return { pending, inProgress, deliveredToday, revenueToday };
    }, [counts]);

    const openDialog = (
        order: Order,
        type: 'rejectDocs' | 'viewDocs' | 'startContracting' | 'updateStatus' | 'details'
    ) => {
        setSelectedOrder(order);
        if (type === 'rejectDocs') setRejectDocsOpen(true);
        if (type === 'viewDocs') setViewDocsOpen(true);
        if (type === 'startContracting') setStartContractingOpen(true);
        if (type === 'updateStatus') setUpdateStatusOpen(true);
        if (type === 'details') setDetailsOpen(true);
    };

    const handleAction = async (action: () => void) => {
        setIsLoading(true);
        try {
            await new Promise((resolve) => setTimeout(resolve, 1000));
            action();
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-1 bg-slate-100">
            <Sidebar />

            <div className="flex flex-1 flex-col">
                <Topbar />

                <main className="flex-1 px-6 py-8 lg:px-10">
                    <PageHeader />

                    <StatsRow
                        pending={stats.pending}
                        inProgress={stats.inProgress}
                        deliveredToday={stats.deliveredToday}
                        revenueToday={stats.revenueToday}
                    />

                    <div className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <FilterBar
                            tab={tab}
                            setTab={setTab}
                            counts={counts}
                            search={search}
                            setSearch={setSearch}
                        />

                        <OrdersTable orders={filtered} onActionClick={openDialog} />
                    </div>
                </main>
            </div>

            {/* Alert Dialogs */}
            <RejectDocsDialog
                open={rejectDocsOpen}
                onOpenChange={setRejectDocsOpen}
                order={selectedOrder}
                isLoading={isLoading}
                onConfirm={() =>
                    handleAction(() => {
                        setRejectDocsOpen(false);
                        setSelectedOrder(null);
                    })
                }
            />

            <ViewDocumentsDialog
                open={viewDocsOpen}
                onOpenChange={setViewDocsOpen}
                order={selectedOrder}
            />

            <StartContractingDialog
                open={startContractingOpen}
                onOpenChange={setStartContractingOpen}
                order={selectedOrder}
                isLoading={isLoading}
                onConfirm={() =>
                    handleAction(() => {
                        setStartContractingOpen(false);
                        setSelectedOrder(null);
                    })
                }
            />

            <UpdateStatusDialog
                open={updateStatusOpen}
                onOpenChange={setUpdateStatusOpen}
                order={selectedOrder}
                isLoading={isLoading}
                onConfirm={() =>
                    handleAction(() => {
                        setUpdateStatusOpen(false);
                        setSelectedOrder(null);
                    })
                }
            />

            <DetailsDialog open={detailsOpen} onOpenChange={setDetailsOpen} order={selectedOrder} />
        </div>
    );
};

export default Admin;

/* ---------- Sidebar ---------- */

const Sidebar = () => (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white lg:flex lg:flex-col">
        <div className="flex h-16 items-center gap-2 border-b border-slate-200 px-6">
            <Logo />
            <span className="text-lg font-bold tracking-tight text-slate-900">
                Certi<span className="text-blue-600">BR</span>
            </span>
        </div>

        <nav className="flex-1 px-4 py-6">
            <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Operação
            </p>
            <ul className="mt-2 space-y-1">
                <NavLink active icon={<Inbox className="h-5 w-5" />} label="Pedidos" badge={3} />
            </ul>

            <p className="mt-8 px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Conta
            </p>
            <ul className="mt-2 space-y-1">
                <NavLink icon={<Settings className="h-5 w-5" />} label="Configurações" />
                <NavLink icon={<CircleHelp className="h-5 w-5" />} label="Ajuda" />
            </ul>
        </nav>

        <div className="border-t border-slate-200 p-4">
            <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-linear-to-br from-blue-500 to-blue-700 text-sm font-bold text-white">
                    AS
                </div>
                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-900">Arthur S.</p>
                    <p className="truncate text-xs text-slate-500">Consultor sênior</p>
                </div>
                <Link
                    href="/admin/login"
                    aria-label="Sair"
                    className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                    <LogOut className="h-4 w-4" />
                </Link>
            </div>
        </div>
    </aside>
);

const NavLink = ({
    icon,
    label,
    badge,
    active,
}: {
    icon: React.ReactNode;
    label: string;
    badge?: number;
    active?: boolean;
}) => (
    <li>
        <a
            href="#"
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                active
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
        >
            <span className={active ? 'text-blue-600' : 'text-slate-400'}>{icon}</span>
            <span className="flex-1">{label}</span>
            {badge !== undefined && (
                <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        active ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-700'
                    }`}
                >
                    {badge}
                </span>
            )}
        </a>
    </li>
);

/* ---------- Topbar ---------- */

const Topbar = () => (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6 lg:px-10">
        <div className="flex items-center gap-2 lg:hidden">
            <Logo />
            <span className="font-bold tracking-tight text-slate-900">
                Certi<span className="text-blue-600">BR</span>
            </span>
        </div>

        <div className="hidden flex-1 max-w-md lg:block">
            <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-slate-400">
                    <Search className="h-4 w-4" />
                </span>
                <input
                    type="search"
                    placeholder="Buscar pedidos, clientes, CPF/CNPJ…"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm placeholder-slate-400 transition focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
            </div>
        </div>

        <div className="flex items-center gap-3">
            <button className="relative grid h-9 w-9 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800">
                <Bell className="h-5 w-5" />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>
            <span className="hidden h-6 w-px bg-slate-200 sm:block" />
            <div className="hidden items-center gap-2 sm:flex">
                <div className="grid h-8 w-8 place-items-center rounded-full bg-linear-to-br from-blue-500 to-blue-700 text-xs font-bold text-white">
                    AS
                </div>
                <div className="hidden text-left lg:block">
                    <p className="text-xs font-semibold text-slate-900">Arthur S.</p>
                    <p className="text-[10px] text-slate-500">Online</p>
                </div>
            </div>
        </div>
    </header>
);

/* ---------- Page header ---------- */

const PageHeader = () => (
    <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Pedidos</h1>
            <p className="mt-1 text-sm text-slate-600">
                Acompanhe e processe as contratações dos seus clientes.
            </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
            <button className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
                <Download className="h-4 w-4" />
                Exportar CSV
            </button>
            <button className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
                <Plus className="h-4 w-4" />
                Novo pedido manual
            </button>
        </div>
    </div>
);

/* ---------- Stats row ---------- */

const StatsRow = ({
    pending,
    inProgress,
    deliveredToday,
    revenueToday,
}: {
    pending: number;
    inProgress: number;
    deliveredToday: number;
    revenueToday: number;
}) => (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
            label="Pedidos pendentes"
            value={pending.toString()}
            hint="Aguardando docs ou prontos"
            tone="amber"
            icon={<Hourglass className="h-5 w-5" />}
        />
        <StatCard
            label="Em contratação"
            value={inProgress.toString()}
            hint="Junto à certificadora"
            tone="violet"
            icon={<RefreshCw className="h-5 w-5" />}
        />
        <StatCard
            label="Entregues hoje"
            value={deliveredToday.toString()}
            hint="Últimas 24h"
            tone="emerald"
            icon={<BadgeCheck className="h-5 w-5" />}
            trend="+2"
        />
        <StatCard
            label="Receita hoje"
            value={`R$ ${revenueToday.toLocaleString('pt-BR')}`}
            hint="Pedidos pagos nas últimas 24h"
            tone="blue"
            icon={<CircleDollarSign className="h-5 w-5" />}
            trend="+18%"
        />
    </div>
);

const StatCard = ({
    label,
    value,
    hint,
    icon,
    trend,
    tone,
}: {
    label: string;
    value: string;
    hint: string;
    icon: React.ReactNode;
    trend?: string;
    tone: 'amber' | 'violet' | 'emerald' | 'blue';
}) => {
    const toneMap = {
        amber: 'bg-amber-100 text-amber-700',
        violet: 'bg-violet-100 text-violet-700',
        emerald: 'bg-emerald-100 text-emerald-700',
        blue: 'bg-blue-100 text-blue-700',
    } as const;
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
                <div className={`grid h-10 w-10 place-items-center rounded-lg ${toneMap[tone]}`}>
                    {icon}
                </div>
                {trend && (
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200">
                        {trend}
                    </span>
                )}
            </div>
            <p className="mt-4 text-sm text-slate-500">{label}</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
            <p className="mt-0.5 text-xs text-slate-400">{hint}</p>
        </div>
    );
};

/* ---------- Filter bar ---------- */

const FilterBar = ({
    tab,
    setTab,
    counts,
    search,
    setSearch,
}: {
    tab: Tab;
    setTab: (t: Tab) => void;
    counts: Record<Tab, number>;
    search: string;
    setSearch: (s: string) => void;
}) => {
    const tabs: { key: Tab; label: string }[] = [
        { key: 'todos', label: 'Todos' },
        { key: 'aguardando_docs', label: 'Aguardando docs' },
        { key: 'docs_recebidos', label: 'Docs recebidos' },
        { key: 'em_contratacao', label: 'Em contratação' },
        { key: 'entregue', label: 'Entregues' },
    ];

    return (
        <div className="flex flex-col gap-4 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="-mx-1 flex overflow-x-auto px-1">
                <div className="flex gap-1">
                    {tabs.map((t) => {
                        const active = tab === t.key;
                        return (
                            <button
                                key={t.key}
                                onClick={() => setTab(t.key)}
                                className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                                    active
                                        ? 'bg-slate-900 text-white'
                                        : 'text-slate-600 hover:bg-slate-100'
                                }`}
                            >
                                {t.label}
                                <span
                                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                                        active
                                            ? 'bg-white/20 text-white'
                                            : 'bg-slate-200 text-slate-600'
                                    }`}
                                >
                                    {counts[t.key]}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="relative w-full sm:w-72">
                <span className="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-slate-400">
                    <Search className="h-4 w-4" />
                </span>
                <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Filtrar nesta lista…"
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
            </div>
        </div>
    );
};

/* ---------- Orders table ---------- */

const OrdersTable = ({
    orders,
    onActionClick,
}: {
    orders: Order[];
    onActionClick: (order: Order, type: ActionType) => void;
}) => {
    if (orders.length === 0) {
        return <EmptyState />;
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                        <Th>Pedido</Th>
                        <Th>Cliente</Th>
                        <Th>Produto</Th>
                        <Th>Certificadora</Th>
                        <Th>Pagamento</Th>
                        <Th>Status</Th>
                        <Th>SLA</Th>
                        <Th align="right">Ações</Th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {orders.map((o) => (
                        <OrderRow key={o.id} order={o} onActionClick={onActionClick} />
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const Th = ({
    children,
    align = 'left',
}: {
    children: React.ReactNode;
    align?: 'left' | 'right';
}) => (
    <th
        className={`whitespace-nowrap px-4 py-3 font-semibold ${
            align === 'right' ? 'text-right' : 'text-left'
        }`}
    >
        {children}
    </th>
);

const OrderRow = ({
    order,
    onActionClick,
}: {
    order: Order;
    onActionClick: (order: Order, type: ActionType) => void;
}) => {
    const meta = STATUS_META[order.status];
    const slaBreached = order.slaHours > 24 && order.status !== 'entregue';

    return (
        <tr className="group transition hover:bg-slate-50">
            <td className="whitespace-nowrap px-4 py-3">
                <p className="font-mono text-xs font-semibold text-slate-900">#{order.id}</p>
                <p className="mt-0.5 text-[11px] text-slate-500">{formatDateTime(order.paidAt)}</p>
            </td>

            <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                        {initials(order.customer)}
                    </div>
                    <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-900">{order.customer}</p>
                        <p className="truncate font-mono text-[11px] text-slate-500">
                            {order.document}
                        </p>
                    </div>
                </div>
            </td>

            <td className="whitespace-nowrap px-4 py-3 text-slate-700">{order.product}</td>

            <td className="whitespace-nowrap px-4 py-3">
                {order.certifier ? (
                    <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
                        {order.certifier}
                    </span>
                ) : (
                    <span className="text-xs text-slate-400">—</span>
                )}
            </td>

            <td className="whitespace-nowrap px-4 py-3">
                <p className="font-semibold text-slate-900">
                    R$ {order.amount.toFixed(2).replace('.', ',')}
                </p>
                <p className="text-[11px] text-slate-500">{order.paymentMethod}</p>
            </td>

            <td className="whitespace-nowrap px-4 py-3">
                <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${meta.tone}`}
                >
                    <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                    {meta.label}
                </span>
            </td>

            <td className="whitespace-nowrap px-4 py-3">
                <SlaCell
                    hours={order.slaHours}
                    breached={slaBreached}
                    done={order.status === 'entregue'}
                />
            </td>

            <td className="whitespace-nowrap px-4 py-3 text-right">
                <ActionButton status={order.status} order={order} onActionClick={onActionClick} />
            </td>
        </tr>
    );
};

const SlaCell = ({
    hours,
    breached,
    done,
}: {
    hours: number;
    breached: boolean;
    done: boolean;
}) => {
    if (done) {
        return <span className="text-xs text-slate-500">há {hours}h</span>;
    }
    return (
        <span
            className={`inline-flex items-center gap-1 text-xs font-medium ${
                breached ? 'text-rose-600' : 'text-slate-600'
            }`}
        >
            {breached && <span className="h-2 w-2 rounded-full bg-current" />}
            {hours}h decorridas
        </span>
    );
};

type ActionType = 'rejectDocs' | 'viewDocs' | 'startContracting' | 'updateStatus' | 'details';

type MenuAction = {
    label: string;
    type: ActionType;
    icon: React.ReactNode;
    tone?: 'primary' | 'danger';
};

type ActionConfig = {
    menu: MenuAction[];
};

const ACTION_MAP: Record<OrderStatus, ActionConfig> = {
    aguardando_docs: {
        menu: [],
    },
    docs_recebidos: {
        menu: [
            {
                label: 'Iniciar contratação',
                type: 'startContracting',
                icon: <Rocket className="h-4 w-4" />,
                tone: 'primary',
            },
            { label: 'Ver documentos', type: 'viewDocs', icon: <FileText className="h-4 w-4" /> },

            {
                label: 'Recusar documentos',
                type: 'rejectDocs',
                icon: <Ban className="h-4 w-4" />,
                tone: 'danger',
            },
        ],
    },
    em_contratacao: {
        menu: [
            {
                label: 'Atualizar status',
                type: 'updateStatus',
                icon: <RefreshCw className="h-4 w-4" />,
                tone: 'primary',
            },
            { label: 'Ver detalhes', type: 'details', icon: <Eye className="h-4 w-4" /> },
        ],
    },
    entregue: {
        menu: [{ label: 'Ver detalhes', type: 'details', icon: <Eye className="h-4 w-4" /> }],
    },
};

const ActionButton = ({
    status,
    order,
    onActionClick,
}: {
    status: OrderStatus;
    order: Order;
    onActionClick: (order: Order, type: ActionType) => void;
}) => {
    const { menu } = ACTION_MAP[status];

    if (menu.length === 0) {
        return <span className="text-xs text-slate-400">—</span>;
    }

    return (
        <div className="flex items-center justify-end">
            <RowActionsMenu items={menu} order={order} onActionClick={onActionClick} />
        </div>
    );
};

const RowActionsMenu = ({
    items,
    order,
    onActionClick,
}: {
    items: MenuAction[];
    order: Order;
    onActionClick: (order: Order, type: ActionType) => void;
}) => {
    const [open, setOpen] = useState(false);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const [coords, setCoords] = useState({ top: 0, right: 0 });

    const updatePosition = useCallback(() => {
        const el = triggerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        setCoords({ top: rect.bottom + 6, right: window.innerWidth - rect.right });
    }, []);

    useEffect(() => {
        if (!open) return;
        updatePosition();

        const handlePointer = (e: MouseEvent) => {
            const target = e.target as Node;
            if (menuRef.current?.contains(target) || triggerRef.current?.contains(target)) return;
            setOpen(false);
        };
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpen(false);
        };

        window.addEventListener('mousedown', handlePointer);
        window.addEventListener('keydown', handleKey);
        window.addEventListener('resize', updatePosition);
        window.addEventListener('scroll', updatePosition, true);
        return () => {
            window.removeEventListener('mousedown', handlePointer);
            window.removeEventListener('keydown', handleKey);
            window.removeEventListener('resize', updatePosition);
            window.removeEventListener('scroll', updatePosition, true);
        };
    }, [open, updatePosition]);

    if (items.length === 0) return null;

    return (
        <>
            <button
                ref={triggerRef}
                type="button"
                aria-label="Mais ações"
                aria-haspopup="menu"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className={`rounded-lg p-1.5 transition ${
                    open
                        ? 'bg-slate-100 text-slate-700'
                        : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                }`}
            >
                <Ellipsis className="h-4 w-4" />
            </button>

            {open && (
                <div
                    ref={menuRef}
                    role="menu"
                    style={{ top: coords.top, right: coords.right }}
                    className="fixed z-50 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg shadow-slate-900/10 animate-in fade-in zoom-in-95"
                >
                    {items.map((item) => (
                        <button
                            key={item.type}
                            role="menuitem"
                            type="button"
                            onClick={() => {
                                setOpen(false);
                                onActionClick(order, item.type);
                            }}
                            className={`flex w-full items-center gap-2.5 px-3 py-2 text-left text-xs font-medium transition ${
                                item.tone === 'danger'
                                    ? 'text-rose-600 hover:bg-rose-50'
                                    : item.tone === 'primary'
                                      ? 'text-blue-700 hover:bg-blue-50'
                                      : 'text-slate-700 hover:bg-slate-50'
                            }`}
                        >
                            <span
                                className={
                                    item.tone === 'danger'
                                        ? 'text-rose-500'
                                        : item.tone === 'primary'
                                          ? 'text-blue-600'
                                          : 'text-slate-400'
                                }
                            >
                                {item.icon}
                            </span>
                            {item.label}
                        </button>
                    ))}
                </div>
            )}
        </>
    );
};

/* ---------- Empty state ---------- */

const EmptyState = () => (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-slate-100 text-slate-400">
            <Inbox className="h-5 w-5" />
        </div>
        <p className="mt-4 text-sm font-semibold text-slate-900">Nenhum pedido encontrado</p>
        <p className="mt-1 text-xs text-slate-500">
            Ajuste os filtros ou a busca para ver outros pedidos.
        </p>
    </div>
);

/* ---------- Alert Dialogs ---------- */

const REJECT_REASONS = [
    { value: 'qualidade', label: 'Foto com baixa qualidade / ilegível' },
    { value: 'incompleto', label: 'Documento incompleto ou faltando partes' },
    { value: 'divergencia', label: 'Divergência entre os documentos enviados' },
    { value: 'vencido', label: 'Documento vencido' },
    { value: 'outro', label: 'Outro motivo' },
];

const RejectDocsDialog = ({
    open,
    onOpenChange,
    order,
    isLoading,
    onConfirm,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    order: Order | null;
    isLoading: boolean;
    onConfirm: () => void;
}) => {
    const [reasonKey, setReasonKey] = useState<string>('qualidade');
    const [note, setNote] = useState('');

    useEffect(() => {
        if (!open) {
            setReasonKey('qualidade');
            setNote('');
        }
    }, [open]);

    const requiresNote = reasonKey === 'outro';
    const canConfirm = !requiresNote || note.trim().length >= 10;

    return (
        <AlertDialog
            open={open}
            onOpenChange={onOpenChange}
            tone="danger"
            title="Recusar documentos enviados"
            description={`Recusar os documentos enviados por ${order?.customer} (#${order?.id})?`}
            primaryLabel="Recusar e solicitar novamente"
            onPrimaryAction={onConfirm}
            isLoading={isLoading}
            primaryDisabled={!canConfirm}
        >
            <div className="space-y-3">
                <div>
                    <label className="block text-xs font-semibold text-slate-700">
                        Motivo da recusa
                    </label>
                    <div className="mt-2 space-y-1.5">
                        {REJECT_REASONS.map((r) => (
                            <label
                                key={r.value}
                                className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-xs transition ${
                                    reasonKey === r.value
                                        ? 'border-rose-300 bg-rose-50 text-rose-900'
                                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                                }`}
                            >
                                <input
                                    type="radio"
                                    name="reject-reason"
                                    value={r.value}
                                    checked={reasonKey === r.value}
                                    onChange={(e) => setReasonKey(e.target.value)}
                                    className="h-3.5 w-3.5 accent-rose-600"
                                />
                                <span>{r.label}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div>
                    <label
                        htmlFor="reject-note"
                        className="block text-xs font-semibold text-slate-700"
                    >
                        Observação para o cliente
                        {requiresNote && <span className="ml-0.5 text-rose-500">*</span>}
                    </label>
                    <textarea
                        id="reject-note"
                        rows={3}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Detalhe o problema para que o cliente possa reenviar corretamente…"
                        className="mt-1.5 w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder-slate-400 shadow-sm transition focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                    />
                    {requiresNote && note.trim().length > 0 && note.trim().length < 10 && (
                        <p className="mt-1 text-[11px] text-rose-600">Mínimo de 10 caracteres.</p>
                    )}
                </div>

                <p className="text-[11px] text-slate-500">
                    O cliente receberá um e-mail com o motivo e poderá enviar novos documentos.
                </p>
            </div>
        </AlertDialog>
    );
};

const ViewDocumentsDialog = ({
    open,
    onOpenChange,
    order,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    order: Order | null;
}) => {
    const docs = order?.submittedDocs ?? [];

    return (
        <AlertDialog
            open={open}
            onOpenChange={onOpenChange}
            size="lg"
            tone="info"
            title="Documentos enviados pelo cliente"
            description={`Pedido #${order?.id} · ${order?.customer}`}
            primaryLabel="Fechar"
            onPrimaryAction={() => onOpenChange(false)}
            secondaryLabel={null}
        >
            {docs.length === 0 ? (
                <div className="py-6 text-center">
                    <p className="text-sm text-slate-600">Nenhum documento foi enviado ainda.</p>
                </div>
            ) : (
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-slate-700">
                            {docs.length}{' '}
                            {docs.length === 1 ? 'documento enviado' : 'documentos enviados'}
                        </p>
                        <button
                            type="button"
                            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-50"
                        >
                            <Download className="h-4 w-4" />
                            Baixar todos (.zip)
                        </button>
                    </div>

                    <ul className="divide-y divide-slate-100 overflow-hidden rounded-lg border border-slate-200 bg-white">
                        {docs.map((doc) => (
                            <DocumentRow key={doc.id} doc={doc} />
                        ))}
                    </ul>
                </div>
            )}
        </AlertDialog>
    );
};

const DocumentRow = ({ doc }: { doc: SubmittedDocument }) => {
    const isImage = doc.fileType.startsWith('image/');
    return (
        <li className="flex items-center gap-3 p-3">
            <div
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ring-1 ${
                    isImage
                        ? 'bg-blue-50 text-blue-600 ring-blue-100'
                        : 'bg-rose-50 text-rose-600 ring-rose-100'
                }`}
            >
                {isImage ? <ImageIcon className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
            </div>
            <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-slate-900">{doc.label}</p>
                <p className="truncate text-[11px] text-slate-500">
                    {doc.fileName} · {formatSizeKB(doc.sizeKB)} · {formatDateTime(doc.uploadedAt)}
                </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
                <button
                    type="button"
                    aria-label="Visualizar"
                    title="Visualizar"
                    className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                    <Eye className="h-4 w-4" />
                </button>
                <button
                    type="button"
                    aria-label="Baixar"
                    title="Baixar"
                    className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                    <Download className="h-4 w-4" />
                </button>
            </div>
        </li>
    );
};

const StartContractingDialog = ({
    open,
    onOpenChange,
    order,
    isLoading,
    onConfirm,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    order: Order | null;
    isLoading: boolean;
    onConfirm: () => void;
}) => (
    <AlertDialog
        open={open}
        onOpenChange={onOpenChange}
        title="Iniciar contratação do certificado"
        description={`Você está prestes a contratar ${order?.product} para ${order?.customer}.`}
        primaryLabel="Confirmar contratação"
        onPrimaryAction={onConfirm}
        isLoading={isLoading}
    >
        <div className="space-y-2 text-xs text-slate-600">
            <p>
                <span className="font-semibold">Cliente:</span> {order?.customer}
            </p>
            <p>
                <span className="font-semibold">Produto:</span> {order?.product}
            </p>
            <p>
                <span className="font-semibold">Valor:</span> R${' '}
                {order?.amount.toFixed(2).replace('.', ',')}
            </p>
        </div>
    </AlertDialog>
);

const UpdateStatusDialog = ({
    open,
    onOpenChange,
    order,
    isLoading,
    onConfirm,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    order: Order | null;
    isLoading: boolean;
    onConfirm: () => void;
}) => (
    <AlertDialog
        open={open}
        onOpenChange={onOpenChange}
        title="Atualizar status do pedido"
        description={`Marque o pedido #${order?.id} como concluído?`}
        primaryLabel="Marcar como entregue"
        onPrimaryAction={onConfirm}
        isLoading={isLoading}
    >
        <p className="text-xs text-slate-500">
            O cliente receberá uma notificação de que o certificado está pronto para download.
        </p>
    </AlertDialog>
);

const DetailsDialog = ({
    open,
    onOpenChange,
    order,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    order: Order | null;
}) => (
    <AlertDialog
        open={open}
        onOpenChange={onOpenChange}
        title="Detalhes do pedido"
        primaryLabel="Fechar"
        onPrimaryAction={() => onOpenChange(false)}
        secondaryLabel={undefined}
    >
        {order && (
            <div className="space-y-3 text-xs">
                <div>
                    <p className="font-semibold text-slate-900">Pedido</p>
                    <p className="text-slate-600">#{order.id}</p>
                </div>
                <div>
                    <p className="font-semibold text-slate-900">Cliente</p>
                    <p className="text-slate-600">{order.customer}</p>
                    <p className="text-slate-500">{order.document}</p>
                </div>
                <div>
                    <p className="font-semibold text-slate-900">Produto</p>
                    <p className="text-slate-600">{order.product}</p>
                </div>
                <div>
                    <p className="font-semibold text-slate-900">Valor</p>
                    <p className="text-slate-600">
                        R$ {order.amount.toFixed(2).replace('.', ',')} ({order.paymentMethod})
                    </p>
                </div>
                <div>
                    <p className="font-semibold text-slate-900">Certificadora</p>
                    <p className="text-slate-600">{order.certifier || '—'}</p>
                </div>
                <div>
                    <p className="font-semibold text-slate-900">Status</p>
                    <p className="text-slate-600">{STATUS_META[order.status].label}</p>
                </div>
            </div>
        )}
    </AlertDialog>
);

/* ---------- Helpers ---------- */

const initials = (name: string) =>
    name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p[0])
        .join('')
        .toUpperCase();

const formatSizeKB = (sizeKB: number) => {
    if (sizeKB < 1024) return `${sizeKB} KB`;
    return `${(sizeKB / 1024).toFixed(1)} MB`;
};

const formatDateTime = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
    });
};

const Logo = () => (
    <div className="grid h-8 w-8 place-items-center rounded-lg bg-linear-to-br from-blue-600 to-blue-800 text-white shadow-md">
        <ShieldCheck className="h-5 w-5" />
    </div>
);
