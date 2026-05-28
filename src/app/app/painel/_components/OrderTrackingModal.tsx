"use client";

import { useEffect } from "react";
import { OrderTracking } from "@/components/OrderTracking";
import { type Order } from "../_lib/orders";
import { X } from "lucide-react";

export const OrderTrackingModal = ({
  order,
  onClose,
}: {
  order: Order;
  onClose: () => void;
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tracking-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Acompanhamento
            </p>
            <h2 id="tracking-modal-title" className="mt-1 text-lg font-bold text-slate-900">
              Andamento do seu pedido
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <OrderTracking
            orderId={order.id}
            productName={order.product}
            certifier={order.certifier}
            status={order.status}
            paidAt={order.paidAt}
            docsReceivedAt={order.docsReceivedAt}
            contractingStartedAt={order.contractingStartedAt}
            deliveredAt={order.deliveredAt}
            validUntil={order.validUntil}
          />
        </div>
      </div>
    </div>
  );
};
