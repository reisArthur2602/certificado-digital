export type OrderStatus =
  | "aguardando_docs"
  | "docs_recebidos"
  | "em_contratacao"
  | "entregue";

export type RejectionReason =
  | "qualidade"
  | "incompleto"
  | "divergencia"
  | "vencido"
  | "outro";

export type Rejection = {
  reason: RejectionReason;
  note?: string;
  rejectedAt: string;
  rejectedDocs?: string[];
};

export const REJECTION_REASON_LABELS: Record<RejectionReason, string> = {
  qualidade: "Foto com baixa qualidade / ilegível",
  incompleto: "Documento incompleto ou faltando partes",
  divergencia: "Divergência entre os documentos enviados",
  vencido: "Documento vencido",
  outro: "Outro motivo",
};

export type Order = {
  id: string;
  product: string;
  productType: "cpf" | "cnpj";
  certifier: string | null;
  amount: number;
  status: OrderStatus;
  paidAt: string;
  docsReceivedAt?: string;
  contractingStartedAt?: string;
  deliveredAt?: string;
  validUntil?: string;
  rejection?: Rejection;
};

export const USER = {
  name: "Maria Oliveira Santos",
  email: "maria.santos@email.com",
};

export const ORDERS: Order[] = [
  {
    id: "20259",
    product: "e-CPF A1",
    productType: "cpf",
    certifier: null,
    amount: 119,
    status: "aguardando_docs",
    paidAt: "2026-05-27T11:32:00",
    rejection: {
      reason: "qualidade",
      note: "A foto do RG está desfocada e parte do número não está legível. Por favor, tire uma nova foto em local iluminado e sem reflexos.",
      rejectedAt: "2026-05-27T14:20:00",
      rejectedDocs: ["RG ou CNH (frente)", "Selfie com o documento"],
    },
  },
  {
    id: "20258",
    product: "e-CNPJ A1",
    productType: "cnpj",
    certifier: null,
    amount: 169,
    status: "aguardando_docs",
    paidAt: "2026-05-27T13:00:00",
  },
  {
    id: "20210",
    product: "e-CNPJ A1",
    productType: "cnpj",
    certifier: "Certisign",
    amount: 169,
    status: "em_contratacao",
    paidAt: "2026-05-26T09:15:00",
    docsReceivedAt: "2026-05-26T10:42:00",
    contractingStartedAt: "2026-05-26T11:05:00",
  },
  {
    id: "20180",
    product: "e-CPF A1",
    productType: "cpf",
    certifier: "Soluti",
    amount: 119,
    status: "entregue",
    paidAt: "2025-06-10T14:00:00",
    docsReceivedAt: "2025-06-10T14:48:00",
    contractingStartedAt: "2025-06-10T15:20:00",
    deliveredAt: "2025-06-10T17:22:00",
    validUntil: "2026-06-10",
  },
  {
    id: "20102",
    product: "e-CPF A1",
    productType: "cpf",
    certifier: "Serasa",
    amount: 109,
    status: "entregue",
    paidAt: "2024-06-08T10:00:00",
    docsReceivedAt: "2024-06-08T10:31:00",
    contractingStartedAt: "2024-06-08T11:00:00",
    deliveredAt: "2024-06-08T12:45:00",
    validUntil: "2025-06-08",
  },
];

export const STATUS_META: Record<
  OrderStatus,
  { label: string; tone: string; dot: string; step: number }
> = {
  aguardando_docs: {
    label: "Aguardando seus documentos",
    tone: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
    dot: "bg-amber-500",
    step: 1,
  },
  docs_recebidos: {
    label: "Documentos recebidos",
    tone: "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
    dot: "bg-blue-500",
    step: 2,
  },
  em_contratacao: {
    label: "Em contratação com a certificadora",
    tone: "bg-violet-50 text-violet-700 ring-1 ring-violet-200",
    dot: "bg-violet-500",
    step: 3,
  },
  entregue: {
    label: "Certificado entregue",
    tone: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
    dot: "bg-emerald-500",
    step: 4,
  },
};

export const TIMELINE_STEPS = [
  { key: "paid", label: "Pago" },
  { key: "docs", label: "Documentos" },
  { key: "contracting", label: "Contratação" },
  { key: "delivered", label: "Entregue" },
];

export const ACTIVE_STATUSES: OrderStatus[] = [
  "aguardando_docs",
  "docs_recebidos",
  "em_contratacao",
];

export const COMPLETED_STATUSES: OrderStatus[] = ["entregue"];

/* ---------- Helpers ---------- */

export const initials = (name: string) =>
  name.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();

export const firstName = (name: string) => name.split(" ")[0];

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  });

export const formatDateShort = (iso: string) =>
  new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

export const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });

export const daysUntil = (iso: string) => {
  const diff = new Date(iso).getTime() - Date.now();
  return Math.ceil(diff / 86_400_000);
};
