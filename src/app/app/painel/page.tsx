"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  type Order,
  ORDERS,
  USER,
  ACTIVE_STATUSES,
  REJECTION_REASON_LABELS,
  firstName,
  formatDateShort,
  formatTime,
  daysUntil,
} from "./_lib/orders";
import { OrderCard } from "./_components/OrderCard";
import { DocumentsModal } from "./_components/DocumentsModal";
import { OrderTrackingModal } from "./_components/OrderTrackingModal";
import {
  Upload,
  TriangleAlert,
  OctagonAlert,
  Bell,
  CircleHelp,
  ArrowRight,
  Inbox,
} from "lucide-react";

const Painel = () => {
  const [docsOrderId, setDocsOrderId] = useState<string | null>(null);
  const [trackingOrderId, setTrackingOrderId] = useState<string | null>(null);

  const rejectedDocs = ORDERS.find(
    (o) => o.status === "aguardando_docs" && o.rejection,
  );
  const pendingDocs = ORDERS.find(
    (o) => o.status === "aguardando_docs" && !o.rejection,
  );
  const expiringSoon = ORDERS.find((o) => {
    if (o.status !== "entregue" || !o.validUntil) return false;
    const days = daysUntil(o.validUntil);
    return days >= 0 && days <= 60;
  });
  const docsOrder = ORDERS.find((o) => o.id === docsOrderId) ?? null;
  const trackingOrder = ORDERS.find((o) => o.id === trackingOrderId) ?? null;

  const activeOrders = useMemo(
    () => ORDERS.filter((o) => ACTIVE_STATUSES.includes(o.status)),
    [],
  );

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <Greeting />

      {rejectedDocs && (
        <DocsRejectedBanner
          order={rejectedDocs}
          onResend={() => setDocsOrderId(rejectedDocs.id)}
        />
      )}
      {pendingDocs && !rejectedDocs && (
        <PendingDocsBanner
          order={pendingDocs}
          onSend={() => setDocsOrderId(pendingDocs.id)}
        />
      )}
      {expiringSoon && !pendingDocs && !rejectedDocs && (
        <RenewalBanner order={expiringSoon} />
      )}

      <div className="mt-10 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Pedidos em andamento
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            {activeOrders.length}{" "}
            {activeOrders.length === 1 ? "pedido ativo" : "pedidos ativos"}
          </p>
        </div>
        <Link
          href="/app/painel/pedidos"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
        >
          Ver pedidos concluídos
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-5 space-y-4">
        {activeOrders.length === 0 ? (
          <EmptyActiveState />
        ) : (
          activeOrders.map((o) => (
            <OrderCard
              key={o.id}
              order={o}
              onSendDocs={() => setDocsOrderId(o.id)}
              onTrack={() => setTrackingOrderId(o.id)}
            />
          ))
        )}
      </div>

      <NewOrderCTA />

      {docsOrder && (
        <DocumentsModal order={docsOrder} onClose={() => setDocsOrderId(null)} />
      )}

      {trackingOrder && (
        <OrderTrackingModal
          order={trackingOrder}
          onClose={() => setTrackingOrderId(null)}
        />
      )}
    </main>
  );
};

export default Painel;

/* ---------- Greeting ---------- */

const Greeting = () => (
  <div>
    <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
      Olá, {firstName(USER.name)} 👋
    </h1>
    <p className="mt-1 text-sm text-slate-600">
      Acompanhe o andamento dos seus pedidos e o status de cada certificado.
    </p>
  </div>
);

/* ---------- Banners de ação urgente ---------- */

const DocsRejectedBanner = ({
  order,
  onResend,
}: {
  order: Order;
  onResend: () => void;
}) => {
  if (!order.rejection) return null;
  const { reason, note, rejectedAt, rejectedDocs } = order.rejection;

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-rose-200 bg-linear-to-br from-rose-50 to-red-50 shadow-sm">
      <div className="flex items-start gap-4 p-5 sm:p-6">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-rose-600 text-white">
          <OctagonAlert className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-bold uppercase tracking-wider text-rose-700">
            Documentos recusados
          </p>
          <h3 className="mt-0.5 text-base font-bold text-slate-900 sm:text-lg">
            Precisamos que você reenvie os documentos do pedido #{order.id}
          </h3>
          <p className="mt-1 text-sm text-slate-700">
            Nossa equipe analisou os documentos enviados e identificou um
            problema. Veja o motivo abaixo e reenvie para continuarmos.
          </p>

          <div className="mt-4 rounded-xl border border-rose-200 bg-white/70 p-3.5">
            <div className="flex items-start gap-2">
              <div className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-rose-100 text-rose-700">
                <span className="text-[10px] font-bold">!</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-slate-900">Motivo</p>
                <p className="mt-0.5 text-sm text-rose-900">
                  {REJECTION_REASON_LABELS[reason]}
                </p>
              </div>
            </div>

            {note && (
              <div className="mt-3 border-t border-rose-100 pt-3">
                <p className="text-xs font-bold text-slate-900">
                  Observação do consultor
                </p>
                <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                  &ldquo;{note}&rdquo;
                </p>
              </div>
            )}

            {rejectedDocs && rejectedDocs.length > 0 && (
              <div className="mt-3 border-t border-rose-100 pt-3">
                <p className="text-xs font-bold text-slate-900">
                  Documentos a reenviar
                </p>
                <ul className="mt-1.5 space-y-1">
                  {rejectedDocs.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-center gap-1.5 text-xs text-slate-700"
                    >
                      <span className="h-1 w-1 rounded-full bg-rose-500" />
                      {doc}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className="mt-3 border-t border-rose-100 pt-2.5 text-[11px] text-slate-500">
              Recusado em {formatDateShort(rejectedAt)} · {formatTime(rejectedAt)}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onResend}
              className="inline-flex items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700"
            >
              <Upload className="h-4 w-4" />
              Reenviar documentos corrigidos
            </button>
            <a
              href="https://wa.me/5511999999999"
              className="inline-flex items-center gap-2 rounded-lg border border-rose-300 bg-white/60 px-4 py-2 text-sm font-semibold text-rose-800 transition hover:bg-white"
            >
              <CircleHelp className="h-4 w-4" />
              Falar com suporte
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

const PendingDocsBanner = ({
  order,
  onSend,
}: {
  order: Order;
  onSend: () => void;
}) => (
  <div className="mt-6 overflow-hidden rounded-2xl border border-amber-200 bg-linear-to-br from-amber-50 to-orange-50 p-5 shadow-sm sm:p-6">
    <div className="flex items-start gap-4">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-500 text-white">
        <TriangleAlert className="h-5 w-5" />
      </div>
      <div className="flex-1">
        <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
          Ação necessária
        </p>
        <h3 className="mt-0.5 text-base font-bold text-slate-900 sm:text-lg">
          Envie os documentos do pedido #{order.id}
        </h3>
        <p className="mt-1 text-sm text-slate-700">
          Para começarmos a contratação do seu <strong>{order.product}</strong>,
          precisamos dos seus documentos. Leva 2 minutos.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onSend}
            className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700"
          >
            <Upload className="h-4 w-4" />
            Enviar documentos agora
          </button>
          <button
            type="button"
            onClick={onSend}
            className="inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-white/60 px-4 py-2 text-sm font-semibold text-amber-800 transition hover:bg-white"
          >
            Ver lista de documentos
          </button>
        </div>
      </div>
    </div>
  </div>
);

const RenewalBanner = ({ order }: { order: Order }) => {
  if (!order.validUntil) return null;
  const days = daysUntil(order.validUntil);
  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-blue-200 bg-linear-to-br from-blue-50 to-sky-50 p-5 shadow-sm sm:p-6">
      <div className="flex items-start gap-4">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-600 text-white">
          <Bell className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
            Hora de renovar
          </p>
          <h3 className="mt-0.5 text-base font-bold text-slate-900 sm:text-lg">
            Seu {order.product} vence em {days} dias
          </h3>
          <p className="mt-1 text-sm text-slate-700">
            Renove agora com 15% de desconto e evite ficar sem certificado.
          </p>
          <a
            href="#"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Renovar com desconto
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

/* ---------- Empty / CTA ---------- */

const EmptyActiveState = () => (
  <div className="flex flex-col items-center rounded-2xl border-2 border-dashed border-slate-200 bg-white px-6 py-12 text-center">
    <div className="grid h-12 w-12 place-items-center rounded-full bg-slate-100 text-slate-400">
      <Inbox className="h-5 w-5" />
    </div>
    <p className="mt-4 text-sm font-semibold text-slate-900">
      Nenhum pedido em andamento
    </p>
    <p className="mt-1 text-xs text-slate-500">
      Quando você fizer um novo pedido, ele aparecerá aqui.
    </p>
    <Link
      href="/app/painel/pedidos"
      className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700"
    >
      Ver pedidos concluídos →
    </Link>
  </div>
);

const NewOrderCTA = () => (
  <div className="mt-8 flex flex-col items-center gap-4 rounded-2xl bg-slate-900 px-6 py-8 text-center sm:flex-row sm:text-left">
    <div className="flex-1">
      <h3 className="text-lg font-bold text-white">
        Precisa de outro certificado?
      </h3>
      <p className="mt-1 text-sm text-slate-300">
        Para você mesmo, sua empresa ou um familiar — fazemos tudo de novo.
      </p>
    </div>
    <Link
      href="/#precos"
      className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-100"
    >
      Fazer novo pedido
      <ArrowRight className="h-4 w-4" />
    </Link>
  </div>
);
