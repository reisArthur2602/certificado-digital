"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  type Order,
  ORDERS,
  COMPLETED_STATUSES,
  formatDateShort,
  daysUntil,
} from "../_lib/orders";
import { OrderTrackingModal } from "../_components/OrderTrackingModal";
import { ArrowRight, BadgeCheck, Inbox, User, Building2 } from "lucide-react";

const Pedidos = () => {
  const [trackingOrderId, setTrackingOrderId] = useState<string | null>(null);

  const completed = useMemo(
    () => ORDERS.filter((o) => COMPLETED_STATUSES.includes(o.status)),
    [],
  );

  const trackingOrder = ORDERS.find((o) => o.id === trackingOrderId) ?? null;

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1">
        <nav className="text-xs text-slate-400">
          <Link href="/app/painel" className="hover:text-slate-600">
            Painel
          </Link>{" "}
          / <span className="text-slate-600">Meus pedidos</span>
        </nav>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Pedidos concluídos
        </h1>
        <p className="text-sm text-slate-600">
          Histórico dos certificados já entregues.
        </p>
      </div>

      <div className="mt-6 space-y-3">
        {completed.length === 0 ? (
          <EmptyState />
        ) : (
          completed.map((o) => (
            <CompletedOrderCard
              key={o.id}
              order={o}
              onTrack={() => setTrackingOrderId(o.id)}
            />
          ))
        )}
      </div>

      {trackingOrder && (
        <OrderTrackingModal
          order={trackingOrder}
          onClose={() => setTrackingOrderId(null)}
        />
      )}
    </main>
  );
};

export default Pedidos;

/* ---------- Card compacto ---------- */

const CompletedOrderCard = ({
  order,
  onTrack,
}: {
  order: Order;
  onTrack: () => void;
}) => (
  <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm transition hover:shadow-md">
    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-700">
      {order.productType === "cnpj" ? (
        <Building2 className="h-5 w-5" />
      ) : (
        <User className="h-5 w-5" />
      )}
    </div>

    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-sm font-bold text-slate-900">{order.product}</h3>
        <span className="font-mono text-xs text-slate-400">#{order.id}</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
          <BadgeCheck className="h-3 w-3" />
          Entregue
        </span>
      </div>
      <p className="mt-0.5 truncate text-xs text-slate-500">
        {order.certifier && <>{order.certifier} · </>}
        {order.validUntil && (
          <>
            Válido até {formatDateShort(order.validUntil)}
            {daysUntil(order.validUntil) > 0 && (
              <> · {daysUntil(order.validUntil)} dias restantes</>
            )}
          </>
        )}
      </p>
    </div>

    <div className="flex shrink-0 items-center gap-3">
      <span className="hidden text-sm font-bold text-slate-900 sm:block">
        R$ {order.amount.toFixed(2).replace(".", ",")}
      </span>
      <button
        type="button"
        onClick={onTrack}
        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
      >
        Ver detalhes
      </button>
    </div>
  </div>
);

/* ---------- Empty ---------- */

const EmptyState = () => (
  <div className="flex flex-col items-center rounded-2xl border-2 border-dashed border-slate-200 bg-white px-6 py-12 text-center">
    <div className="grid h-12 w-12 place-items-center rounded-full bg-slate-100 text-slate-400">
      <Inbox className="h-5 w-5" />
    </div>
    <p className="mt-4 text-sm font-semibold text-slate-900">
      Nenhum pedido concluído ainda
    </p>
    <p className="mt-1 text-xs text-slate-500">
      Seus pedidos em andamento ficam no painel.
    </p>
    <Link
      href="/app/painel"
      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
    >
      Ir para o painel
      <ArrowRight className="h-4 w-4" />
    </Link>
  </div>
);
