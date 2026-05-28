"use client";

import { Check, MessageSquare, Sparkles } from "lucide-react";

export type OrderTrackingStatus =
  | "aguardando_docs"
  | "docs_recebidos"
  | "em_contratacao"
  | "entregue";

export type OrderTrackingProps = {
  orderId: string;
  productName: string;
  certifier?: string | null;
  status: OrderTrackingStatus;
  paidAt: string;
  docsReceivedAt?: string | null;
  contractingStartedAt?: string | null;
  deliveredAt?: string | null;
  validUntil?: string | null;
  /** Opcional — link/handler para o WhatsApp/suporte. */
  onContactSupport?: () => void;
};

type StepKey = "paid" | "docs" | "contracting" | "delivered";

type StepState = "done" | "current" | "pending" | "skipped";

type Step = {
  key: StepKey;
  title: string;
  doneCopy: (ctx: OrderTrackingProps) => string;
  currentCopy: (ctx: OrderTrackingProps) => string;
  pendingCopy: string;
  at: (ctx: OrderTrackingProps) => string | null | undefined;
};

const STEPS: Step[] = [
  {
    key: "paid",
    title: "Pagamento confirmado",
    doneCopy: () => "Recebemos seu pagamento e abrimos seu pedido.",
    currentCopy: () => "Aguardando confirmação do pagamento.",
    pendingCopy: "Aguardando pagamento.",
    at: (o) => o.paidAt,
  },
  {
    key: "docs",
    title: "Documentos",
    doneCopy: () =>
      "Documentos recebidos e validados pela nossa equipe. Avançando para a contratação.",
    currentCopy: () =>
      "Precisamos dos seus documentos para iniciar a contratação com a certificadora.",
    pendingCopy: "Vamos solicitar seus documentos em seguida.",
    at: (o) => o.docsReceivedAt,
  },
  {
    key: "contracting",
    title: "Contratação com a certificadora",
    doneCopy: (o) =>
      `Contratação concluída com ${o.certifier ?? "a parceira"}. Certificado pronto para entrega.`,
    currentCopy: (o) =>
      `Estamos contratando seu certificado junto à ${o.certifier ?? "certificadora parceira"}. Acompanhamos cada etapa por você.`,
    pendingCopy: "Em seguida iniciamos a contratação com a certificadora parceira.",
    at: (o) => o.contractingStartedAt,
  },
  {
    key: "delivered",
    title: "Certificado entregue",
    doneCopy: () =>
      "Seu certificado foi entregue por e-mail e WhatsApp. Bom uso!",
    currentCopy: () => "Finalizando entrega do certificado.",
    pendingCopy: "Vamos te avisar assim que o certificado for entregue.",
    at: (o) => o.deliveredAt,
  },
];

const STATUS_TO_STEP_IDX: Record<OrderTrackingStatus, number> = {
  aguardando_docs: 1,
  docs_recebidos: 2,
  em_contratacao: 2,
  entregue: 3,
};

export const OrderTracking = ({
  orderId,
  productName,
  certifier,
  status,
  paidAt,
  docsReceivedAt,
  contractingStartedAt,
  deliveredAt,
  validUntil,
  onContactSupport,
}: OrderTrackingProps) => {
  const ctx: OrderTrackingProps = {
    orderId,
    productName,
    certifier,
    status,
    paidAt,
    docsReceivedAt,
    contractingStartedAt,
    deliveredAt,
    validUntil,
  };

  const currentIdx = STATUS_TO_STEP_IDX[status];

  return (
    <div className="w-full">
      <SummaryCard
        orderId={orderId}
        productName={productName}
        certifier={certifier}
        status={status}
        validUntil={validUntil}
      />

      <NextStepHint status={status} certifier={certifier} />

      <ol className="mt-6">
        {STEPS.map((step, idx) => {
          const stepState: StepState =
            idx < currentIdx ? "done" : idx === currentIdx ? "current" : "pending";
          const isLast = idx === STEPS.length - 1;
          return (
            <StepRow
              key={step.key}
              step={step}
              state={stepState}
              isLast={isLast}
              context={ctx}
            />
          );
        })}
      </ol>

      <SupportCallout onContactSupport={onContactSupport} />
    </div>
  );
};

export default OrderTracking;

/* ---------- Summary ---------- */

const SummaryCard = ({
  orderId,
  productName,
  certifier,
  status,
  validUntil,
}: {
  orderId: string;
  productName: string;
  certifier?: string | null;
  status: OrderTrackingStatus;
  validUntil?: string | null;
}) => {
  const meta = STATUS_LABELS[status];
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-slate-500">
            Pedido <span className="font-mono">#{orderId}</span>
          </p>
          <p className="mt-0.5 text-base font-bold text-slate-900">{productName}</p>
          {certifier && (
            <p className="mt-0.5 text-xs text-slate-500">
              Certificadora parceira:{" "}
              <span className="font-medium text-slate-700">{certifier}</span>
            </p>
          )}
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${meta.tone}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
          {meta.label}
        </span>
      </div>

      {validUntil && status === "entregue" && (
        <p className="mt-3 text-xs text-slate-500">
          Válido até{" "}
          <strong className="text-slate-700">{formatDate(validUntil)}</strong>
        </p>
      )}
    </div>
  );
};

const STATUS_LABELS: Record<
  OrderTrackingStatus,
  { label: string; tone: string; dot: string }
> = {
  aguardando_docs: {
    label: "Aguardando documentos",
    tone: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
    dot: "bg-amber-500",
  },
  docs_recebidos: {
    label: "Documentos recebidos",
    tone: "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
    dot: "bg-blue-500",
  },
  em_contratacao: {
    label: "Em contratação",
    tone: "bg-violet-50 text-violet-700 ring-1 ring-violet-200",
    dot: "bg-violet-500",
  },
  entregue: {
    label: "Entregue",
    tone: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
    dot: "bg-emerald-500",
  },
};

/* ---------- Próximo passo (hint) ---------- */

const NextStepHint = ({
  status,
  certifier,
}: {
  status: OrderTrackingStatus;
  certifier?: string | null;
}) => {
  const hint = NEXT_STEP_COPY[status]?.(certifier);
  if (!hint) return null;
  return (
    <div className="mt-4 flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3">
      <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-blue-600 text-white">
        <Sparkles className="h-4 w-4" />
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
          Próximo passo
        </p>
        <p className="mt-0.5 text-sm text-slate-700">{hint}</p>
      </div>
    </div>
  );
};

const NEXT_STEP_COPY: Record<
  OrderTrackingStatus,
  (certifier?: string | null) => string | null
> = {
  aguardando_docs: () =>
    "Envie seus documentos para que possamos iniciar a contratação. Leva 2 minutos.",
  docs_recebidos: () =>
    "Nossa equipe está validando seus documentos. Em seguida acionamos a certificadora.",
  em_contratacao: (c) =>
    `Sua emissão está em andamento com ${c ?? "a certificadora"}. Prazo estimado: algumas horas.`,
  entregue: () =>
    "Pedido finalizado! Acesse o link de download enviado por e-mail e WhatsApp.",
};

/* ---------- Step row ---------- */

const StepRow = ({
  step,
  state,
  isLast,
  context,
}: {
  step: Step;
  state: StepState;
  isLast: boolean;
  context: OrderTrackingProps;
}) => {
  const stamp = step.at(context);
  const copy =
    state === "done"
      ? step.doneCopy(context)
      : state === "current"
        ? step.currentCopy(context)
        : step.pendingCopy;

  return (
    <li className="relative flex gap-4 pb-6 last:pb-0">
      {!isLast && (
        <span
          className={`absolute left-[15px] top-8 bottom-0 w-0.5 ${
            state === "done" ? "bg-emerald-300" : "bg-slate-200"
          }`}
          aria-hidden
        />
      )}

      <StepIcon state={state} />

      <div className="flex-1 pb-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4
            className={`text-sm font-bold ${
              state === "pending" ? "text-slate-400" : "text-slate-900"
            }`}
          >
            {step.title}
          </h4>
          {stamp && state !== "pending" && (
            <time className="text-[11px] text-slate-500">
              {formatDateTime(stamp)}
            </time>
          )}
        </div>
        <p
          className={`mt-1 text-sm ${
            state === "pending" ? "text-slate-400" : "text-slate-600"
          }`}
        >
          {copy}
        </p>
        {state === "current" && <CurrentPulse />}
      </div>
    </li>
  );
};

const StepIcon = ({ state }: { state: StepState }) => {
  if (state === "done") {
    return (
      <div className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-500 text-white shadow-sm">
        <Check className="h-4 w-4" />
      </div>
    );
  }
  if (state === "current") {
    return (
      <div className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-blue-600 text-white shadow-sm ring-4 ring-blue-100">
        <div className="h-2 w-2 animate-pulse rounded-full bg-white" />
      </div>
    );
  }
  return (
    <div className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-slate-400 ring-2 ring-slate-200">
      <div className="h-2 w-2 rounded-full bg-slate-300" />
    </div>
  );
};

const CurrentPulse = () => (
  <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700">
    <span className="relative flex h-1.5 w-1.5">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-blue-600" />
    </span>
    Em andamento agora
  </div>
);

/* ---------- Support ---------- */

const SupportCallout = ({
  onContactSupport,
}: {
  onContactSupport?: () => void;
}) => (
  <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 sm:flex-row sm:items-center">
    <div className="flex items-center gap-3">
      <div className="grid h-9 w-9 place-items-center rounded-full bg-emerald-50 text-emerald-600">
        <MessageSquare className="h-5 w-5" />
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-900">Alguma dúvida?</p>
        <p className="text-xs text-slate-500">Atendimento 7h-22h, 7 dias por semana</p>
      </div>
    </div>
    {onContactSupport ? (
      <button
        type="button"
        onClick={onContactSupport}
        className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700"
      >
        <WhatsAppIcon />
        Falar no WhatsApp
      </button>
    ) : (
      <a
        href="https://wa.me/5511999999999"
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700"
      >
        <WhatsAppIcon />
        Falar no WhatsApp
      </a>
    )}
  </div>
);

/* ---------- Helpers ---------- */

const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

/* ---------- Icons ---------- */

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
    <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
  </svg>
);
