import {
  type Order,
  type Rejection,
  STATUS_META,
  TIMELINE_STEPS,
  REJECTION_REASON_LABELS,
  formatDate,
  formatDateShort,
  daysUntil,
} from "../_lib/orders";
import {
  Building2,
  User,
  Upload,
  TriangleAlert,
  Check,
} from "lucide-react";

export const OrderCard = ({
  order,
  onSendDocs,
  onTrack,
}: {
  order: Order;
  onSendDocs?: () => void;
  onTrack: () => void;
}) => {
  const meta = STATUS_META[order.status];
  const isRejected = order.status === "aguardando_docs" && !!order.rejection;

  return (
    <div
      className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md ${
        isRejected ? "border-rose-200 ring-1 ring-rose-100" : "border-slate-200"
      }`}
    >
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:gap-6 sm:p-6">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-linear-to-br from-blue-50 to-blue-100 text-blue-700">
          {order.productType === "cnpj" ? (
            <Building2 className="h-5 w-5" />
          ) : (
            <User className="h-5 w-5" />
          )}
        </div>

        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-bold text-slate-900">{order.product}</h3>
            <span className="font-mono text-xs text-slate-400">#{order.id}</span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Pago em {formatDate(order.paidAt)}
            {order.certifier && <> · Parceira: {order.certifier}</>}
          </p>

          <div className="mt-3">
            {isRejected ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                Documentos recusados — reenvio necessário
              </span>
            ) : (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${meta.tone}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                {meta.label}
              </span>
            )}
          </div>

          {isRejected && order.rejection && (
            <InlineRejectionAlert rejection={order.rejection} />
          )}

          <Timeline currentStep={meta.step} />

          {order.status === "entregue" && (
            <div className="mt-3 space-y-1">
              {order.certifier && (
                <p className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  Emitido e entregue diretamente pela {order.certifier}
                </p>
              )}
              {order.validUntil && (
                <p className="text-xs text-slate-500">
                  Válido até{" "}
                  <strong className="text-slate-700">
                    {formatDateShort(order.validUntil)}
                  </strong>
                  {daysUntil(order.validUntil) > 0 && (
                    <> · {daysUntil(order.validUntil)} dias restantes</>
                  )}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="flex shrink-0 flex-col items-end gap-2">
          <p className="text-sm font-bold text-slate-900">
            R$ {order.amount.toFixed(2).replace(".", ",")}
          </p>
          <CardActions order={order} onSendDocs={onSendDocs} onTrack={onTrack} />
        </div>
      </div>
    </div>
  );
};

const InlineRejectionAlert = ({ rejection }: { rejection: Rejection }) => (
  <div className="mt-3 rounded-lg border border-rose-200 bg-rose-50/50 px-3 py-2.5">
    <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-700">
      <TriangleAlert className="h-4 w-4" />
      Motivo da recusa
    </p>
    <p className="mt-1 text-xs font-semibold text-rose-900">
      {REJECTION_REASON_LABELS[rejection.reason]}
    </p>
    {rejection.note && (
      <p className="mt-1 line-clamp-2 text-xs text-slate-700">
        &ldquo;{rejection.note}&rdquo;
      </p>
    )}
  </div>
);

const Timeline = ({ currentStep }: { currentStep: number }) => (
  <ol className="mt-4 flex items-center gap-1">
    {TIMELINE_STEPS.map((step, idx) => {
      const stepNum = idx + 1;
      const done = stepNum < currentStep;
      const active = stepNum === currentStep;
      return (
        <li key={step.key} className="flex flex-1 items-center gap-1">
          <div className="flex flex-col items-center">
            <div
              className={`grid h-6 w-6 place-items-center rounded-full text-[10px] font-bold transition ${
                done
                  ? "bg-emerald-500 text-white"
                  : active
                    ? "bg-blue-600 text-white ring-4 ring-blue-100"
                    : "bg-slate-100 text-slate-400"
              }`}
            >
              {done ? <Check className="h-3.5 w-3.5 text-white" /> : stepNum}
            </div>
            <span
              className={`mt-1 hidden text-[10px] font-medium sm:block ${
                done
                  ? "text-emerald-600"
                  : active
                    ? "text-blue-700"
                    : "text-slate-400"
              }`}
            >
              {step.label}
            </span>
          </div>
          {idx < TIMELINE_STEPS.length - 1 && (
            <div
              className={`h-0.5 flex-1 rounded-full ${
                done ? "bg-emerald-400" : "bg-slate-200"
              }`}
            />
          )}
        </li>
      );
    })}
  </ol>
);

const CardActions = ({
  order,
  onSendDocs,
  onTrack,
}: {
  order: Order;
  onSendDocs?: () => void;
  onTrack: () => void;
}) => {
  switch (order.status) {
    case "aguardando_docs":
      if (order.rejection) {
        return (
          <button
            type="button"
            onClick={onSendDocs}
            className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-rose-700"
          >
            <Upload className="h-4 w-4" />
            Reenviar documentos
          </button>
        );
      }
      return (
        <button
          type="button"
          onClick={onSendDocs}
          className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-amber-700"
        >
          <Upload className="h-4 w-4" />
          Enviar documentos
        </button>
      );
    case "docs_recebidos":
    case "em_contratacao":
      return (
        <button
          type="button"
          onClick={onTrack}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Acompanhar
        </button>
      );
    case "entregue":
      return (
        <button
          type="button"
          onClick={onTrack}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Ver detalhes
        </button>
      );
  }
};
