"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export type UploadStatus = "idle" | "uploading" | "success" | "error";

export type DocumentUploadProps = {
  label: string;
  description?: string;
  /** MIME types ou extensões aceitos. Ex.: "image/*,application/pdf" */
  accept?: string;
  /** Tamanho máximo em megabytes. Padrão: 10. */
  maxSizeMB?: number;
  required?: boolean;
  /** Status controlado pelo parent (durante o upload assíncrono). */
  status?: UploadStatus;
  /** Progresso 0–100 (apenas com status="uploading"). */
  progress?: number;
  /** Mensagem de erro vinda do servidor (apenas com status="error"). */
  errorMessage?: string;
  /** Disparado ao selecionar/remover um arquivo (após validação). */
  onChange?: (file: File | null) => void;
};

const DEFAULT_ACCEPT = "image/png,image/jpeg,application/pdf";
const DEFAULT_MAX_MB = 10;

export const DocumentUpload = ({
  label,
  description,
  accept = DEFAULT_ACCEPT,
  maxSizeMB = DEFAULT_MAX_MB,
  required,
  status = "idle",
  progress = 0,
  errorMessage,
  onChange,
}: DocumentUploadProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const previewUrl = useMemo(() => {
    if (!file || !file.type.startsWith("image/")) return null;
    return URL.createObjectURL(file);
  }, [file]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleSelect = (selected: File | undefined | null) => {
    setValidationError(null);
    if (!selected) return;

    if (!isAccepted(selected, accept)) {
      setValidationError(
        `Tipo de arquivo não suportado. Envie ${humanizeAccept(accept)}.`,
      );
      return;
    }

    const maxBytes = maxSizeMB * 1024 * 1024;
    if (selected.size > maxBytes) {
      setValidationError(
        `Arquivo muito grande. Tamanho máximo: ${maxSizeMB} MB.`,
      );
      return;
    }

    setFile(selected);
    onChange?.(selected);
  };

  const handleRemove = () => {
    setFile(null);
    setValidationError(null);
    onChange?.(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    handleSelect(e.dataTransfer.files?.[0]);
  };

  const hasError = !!validationError || status === "error";
  const displayError = validationError ?? errorMessage;

  return (
    <div className="w-full">
      <label className="flex items-baseline justify-between">
        <span className="text-sm font-semibold text-slate-800">
          {label}
          {required && <span className="ml-0.5 text-rose-500">*</span>}
        </span>
        {description && (
          <span className="text-xs text-slate-400">{description}</span>
        )}
      </label>

      {!file ? (
        <Dropzone
          dragging={dragging}
          hasError={hasError}
          onDragEnter={() => setDragging(true)}
          onDragLeave={() => setDragging(false)}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          accept={accept}
          maxSizeMB={maxSizeMB}
        />
      ) : (
        <FilePreview
          file={file}
          previewUrl={previewUrl}
          status={status}
          progress={progress}
          onRemove={handleRemove}
          onReplace={() => inputRef.current?.click()}
        />
      )}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="sr-only"
        onChange={(e) => handleSelect(e.target.files?.[0])}
      />

      {hasError && displayError && (
        <p role="alert" className="mt-2 flex items-start gap-1.5 text-xs text-rose-600">
          <AlertIcon />
          {displayError}
        </p>
      )}
    </div>
  );
};

export default DocumentUpload;

/* ---------- Dropzone ---------- */

const Dropzone = ({
  dragging,
  hasError,
  onDragEnter,
  onDragLeave,
  onDragOver,
  onDrop,
  onClick,
  accept,
  maxSizeMB,
}: {
  dragging: boolean;
  hasError: boolean;
  onDragEnter: React.DragEventHandler<HTMLDivElement>;
  onDragLeave: React.DragEventHandler<HTMLDivElement>;
  onDragOver: React.DragEventHandler<HTMLDivElement>;
  onDrop: React.DragEventHandler<HTMLDivElement>;
  onClick: () => void;
  accept: string;
  maxSizeMB: number;
}) => (
  <div
    role="button"
    tabIndex={0}
    onClick={onClick}
    onKeyDown={(e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onClick();
      }
    }}
    onDragEnter={onDragEnter}
    onDragLeave={onDragLeave}
    onDragOver={onDragOver}
    onDrop={onDrop}
    className={`mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-7 text-center transition focus:outline-none focus:ring-2 focus:ring-blue-500/40 ${
      dragging
        ? "border-blue-500 bg-blue-50"
        : hasError
          ? "border-rose-300 bg-rose-50/40 hover:bg-rose-50"
          : "border-slate-300 bg-slate-50 hover:border-slate-400 hover:bg-slate-100"
    }`}
  >
    <div
      className={`grid h-11 w-11 place-items-center rounded-full transition ${
        dragging
          ? "bg-blue-600 text-white"
          : "bg-white text-slate-500 ring-1 ring-slate-200"
      }`}
    >
      <UploadIcon />
    </div>
    <p className="mt-3 text-sm text-slate-700">
      <span className="font-semibold text-blue-600">Clique para enviar</span> ou
      arraste o arquivo aqui
    </p>
    <p className="mt-1 text-xs text-slate-500">
      {humanizeAccept(accept)} · até {maxSizeMB} MB
    </p>
  </div>
);

/* ---------- File preview ---------- */

const FilePreview = ({
  file,
  previewUrl,
  status,
  progress,
  onRemove,
  onReplace,
}: {
  file: File;
  previewUrl: string | null;
  status: UploadStatus;
  progress: number;
  onRemove: () => void;
  onReplace: () => void;
}) => {
  const isImage = file.type.startsWith("image/");
  const uploading = status === "uploading";
  const success = status === "success";
  const error = status === "error";

  return (
    <div
      className={`mt-1.5 overflow-hidden rounded-xl border bg-white transition ${
        error
          ? "border-rose-300"
          : success
            ? "border-emerald-300"
            : "border-slate-200"
      }`}
    >
      <div className="flex items-center gap-3 p-3">
        <Thumbnail file={file} previewUrl={previewUrl} isImage={isImage} />

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="truncate text-sm font-semibold text-slate-900">
              {file.name}
            </p>
            <StatusBadge status={status} />
          </div>
          <p className="text-xs text-slate-500">{formatSize(file.size)}</p>

          {uploading && (
            <div className="mt-2">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all"
                  style={{ width: `${Math.max(2, Math.min(100, progress))}%` }}
                />
              </div>
              <p className="mt-1 text-[11px] text-slate-500">
                Enviando… {Math.round(progress)}%
              </p>
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {!uploading && (
            <button
              type="button"
              onClick={onReplace}
              className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              aria-label="Trocar arquivo"
              title="Trocar arquivo"
            >
              <ReplaceIcon />
            </button>
          )}
          <button
            type="button"
            onClick={onRemove}
            disabled={uploading}
            className="rounded-md p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Remover arquivo"
            title="Remover"
          >
            <TrashIcon />
          </button>
        </div>
      </div>
    </div>
  );
};

const Thumbnail = ({
  file,
  previewUrl,
  isImage,
}: {
  file: File;
  previewUrl: string | null;
  isImage: boolean;
}) => {
  if (isImage && previewUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={previewUrl}
        alt={file.name}
        className="h-12 w-12 shrink-0 rounded-lg object-cover ring-1 ring-slate-200"
      />
    );
  }
  return (
    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-rose-50 text-rose-600 ring-1 ring-rose-100">
      <FileIcon />
    </div>
  );
};

const StatusBadge = ({ status }: { status: UploadStatus }) => {
  if (status === "success") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
        <CheckIcon className="h-3 w-3" />
        Enviado
      </span>
    );
  }
  if (status === "error") {
    return (
      <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-700 ring-1 ring-rose-200">
        Erro
      </span>
    );
  }
  if (status === "uploading") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700 ring-1 ring-blue-200">
        <SpinnerIcon />
        Enviando
      </span>
    );
  }
  return null;
};

/* ---------- Helpers ---------- */

const isAccepted = (file: File, accept: string) => {
  const tokens = accept.split(",").map((t) => t.trim().toLowerCase());
  const type = file.type.toLowerCase();
  const name = file.name.toLowerCase();
  return tokens.some((t) => {
    if (!t) return false;
    if (t.startsWith(".")) return name.endsWith(t);
    if (t.endsWith("/*")) return type.startsWith(t.slice(0, -1));
    return type === t;
  });
};

const humanizeAccept = (accept: string) => {
  const tokens = accept.split(",").map((t) => t.trim().toLowerCase());
  const map: Record<string, string> = {
    "image/jpeg": "JPG",
    "image/jpg": "JPG",
    "image/png": "PNG",
    "image/webp": "WEBP",
    "application/pdf": "PDF",
    "image/*": "Imagens",
  };
  const labels = Array.from(
    new Set(tokens.map((t) => map[t] ?? t.replace(/^\./, "").toUpperCase())),
  );
  return labels.join(", ");
};

const formatSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

/* ---------- Icons ---------- */

const UploadIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" />
  </svg>
);

const FileIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9l-6-6z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 3v6h6" />
  </svg>
);

const ReplaceIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M23 4v6h-6M1 20v-6h6M3.5 9a9 9 0 0114.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0020.5 15" />
  </svg>
);

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M6 6v14a2 2 0 002 2h8a2 2 0 002-2V6M10 11v6M14 11v6" />
  </svg>
);

const SpinnerIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-3 w-3 animate-spin">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.25" strokeWidth="4" />
    <path d="M22 12a10 10 0 01-10 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const AlertIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="mt-0.5 h-3.5 w-3.5 shrink-0">
    <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm-1 5h2v7h-2V7zm0 9h2v2h-2v-2z" />
  </svg>
);

const CheckIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path
      fillRule="evenodd"
      d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.5-3.5a1 1 0 111.42-1.42L8.5 12.08l6.79-6.79a1 1 0 011.414 0z"
      clipRule="evenodd"
    />
  </svg>
);
