import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CertiBR — Concierge de Certificados Digitais ICP-Brasil",
  description:
    "Cuidamos de todo o processo do seu Certificado Digital e-CPF ou e-CNPJ. Você paga, envia seus dados e nós contratamos com a certificadora parceira. Sem fila, sem burocracia.",
  keywords: [
    "certificado digital",
    "e-CPF",
    "e-CNPJ",
    "ICP-Brasil",
    "certificado A1",
    "certificado A3",
    "videoconferência",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
