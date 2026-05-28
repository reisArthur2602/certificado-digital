"use client";

import { useEffect, useState } from "react";
import { DocumentUpload, type UploadStatus } from "@/components/DocumentUpload";
import {
  type Order,
  type Rejection,
  REJECTION_REASON_LABELS,
} from "../_lib/orders";
import {
  X,
  ArrowRight,
  LoaderCircle,
  TriangleAlert,
  Check,
} from "lucide-react";

type DocSlot = {
  key: string;
  label: string;
  description?: string;
  required?: boolean;
  accept?: string;
};

const DOC_SLOTS_CPF: DocSlot[] = [
  { key: "rg_frente", label: "RG ou CNH (frente)", required: true, description: "JPG, PNG ou PDF" },
  { key: "rg_verso", label: "RG ou CNH (verso)", required: true, description: "JPG, PNG ou PDF" },
  { key: "comprovante", label: "Comprovante de residência", required: true, description: "Últimos 90 dias" },
  { key: "selfie", label: "Selfie com o documento", description: "Opcional, agiliza a análise" },
];

const DOC_SLOTS_CNPJ: DocSlot[] = [
  { key: "contrato_social", label: "Contrato Social ou MEI", required: true, accept: "application/pdf,image/png,image/jpeg" },
  { key: "rg_frente", label: "RG ou CNH do sócio (frente)", required: true },
  { key: "rg_verso", label: "RG ou CNH do sócio (verso)", required: true },
  { key: "comprovante", label: "Comprovante de endereço da empresa", required: true },
];

type SlotState = {
  file: File | null;
  status: UploadStatus;
  progress: number;
  error?: string;
};

const initialSlotState: SlotState = {
  file: null,
  status: "idle",
  progress: 0,
};

export const DocumentsModal = ({
  order,
  onClose,
}: {
  order: Order;
  onClose: () => void;
}) => {
  const slots = order.productType === "cnpj" ? DOC_SLOTS_CNPJ : DOC_SLOTS_CPF;
  const [state, setState] = useState<Record<string, SlotState>>(() =>
    Object.fromEntries(slots.map((s) => [s.key, initialSlotState])),
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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

  const handleFileChange = (slotKey: string, file: File | null) => {
    if (!file) {
      setState((s) => ({ ...s, [slotKey]: initialSlotState }));
      return;
    }

    setState((s) => ({
      ...s,
      [slotKey]: { file, status: "uploading", progress: 0 },
    }));

    // Simulação de progresso de upload. Substitua por chamada à API real.
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 18 + 8;
      if (p >= 100) {
        clearInterval(interval);
        setState((s) => ({
          ...s,
          [slotKey]: { file, status: "success", progress: 100 },
        }));
      } else {
        setState((s) => ({
          ...s,
          [slotKey]: { ...s[slotKey], progress: p },
        }));
      }
    }, 220);
  };

  const requiredFilled = slots
    .filter((s) => s.required)
    .every((s) => state[s.key]?.status === "success");
  const anyUploading = Object.values(state).some((s) => s.status === "uploading");

  const handleSubmit = () => {
    setSubmitting(true);
    // TODO: chamar API que finaliza o envio dos documentos do pedido.
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 900);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="docs-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Pedido #{order.id} · {order.product}
            </p>
            <h2 id="docs-modal-title" className="mt-1 text-lg font-bold text-slate-900">
              {order.rejection ? "Reenviar documentos" : "Envio de documentos"}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Seus dados trafegam por canal criptografado e são removidos após a entrega.
            </p>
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

        {/* Conteúdo */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {submitted ? (
            <SubmittedState onClose={onClose} />
          ) : (
            <div className="space-y-5">
              {order.rejection && (
                <RejectionContextAlert rejection={order.rejection} />
              )}
              {slots.map((slot) => {
                const s = state[slot.key];
                return (
                  <DocumentUpload
                    key={slot.key}
                    label={slot.label}
                    description={slot.description}
                    required={slot.required}
                    accept={slot.accept}
                    status={s.status}
                    progress={s.progress}
                    errorMessage={s.error}
                    onChange={(file) => handleFileChange(slot.key, file)}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {!submitted && (
          <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
            <p className="text-xs text-slate-500">
              {slots.filter((s) => s.required).length} obrigatórios ·{" "}
              <span className={requiredFilled ? "text-emerald-600 font-semibold" : ""}>
                {slots.filter((s) => s.required && state[s.key]?.status === "success").length}{" "}
                concluídos
              </span>
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!requiredFilled || anyUploading || submitting}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
              >
                {submitting ? (
                  <>
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                    Enviando…
                  </>
                ) : (
                  <>
                    Concluir envio
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const RejectionContextAlert = ({ rejection }: { rejection: Rejection }) => (
  <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4">
    <div className="flex items-start gap-3">
      <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-rose-100 text-rose-700">
        <TriangleAlert className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold uppercase tracking-wider text-rose-700">
          Documentos anteriores recusados
        </p>
        <p className="mt-1 text-sm font-semibold text-slate-900">
          {REJECTION_REASON_LABELS[rejection.reason]}
        </p>
        {rejection.note && (
          <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-slate-700">
            &ldquo;{rejection.note}&rdquo;
          </p>
        )}
        {rejection.rejectedDocs && rejection.rejectedDocs.length > 0 && (
          <div className="mt-3 rounded-lg bg-white px-3 py-2 ring-1 ring-rose-100">
            <p className="text-[11px] font-bold text-slate-700">
              Reenvie com atenção especial aos itens:
            </p>
            <ul className="mt-1 space-y-0.5">
              {rejection.rejectedDocs.map((doc) => (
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
      </div>
    </div>
  </div>
);

const SubmittedState = ({ onClose }: { onClose: () => void }) => (
  <div className="flex flex-col items-center py-8 text-center">
    <div className="grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/60">
      <Check className="h-8 w-8 text-emerald-600" />
    </div>
    <h3 className="mt-5 text-lg font-bold text-slate-900">
      Documentos enviados com sucesso!
    </h3>
    <p className="mt-1 max-w-sm text-sm text-slate-600">
      Nossa equipe vai iniciar a contratação do seu certificado. Você receberá
      atualizações por e-mail e WhatsApp.
    </p>
    <button
      type="button"
      onClick={onClose}
      className="mt-6 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
    >
      Voltar aos meus pedidos
    </button>
  </div>
);
