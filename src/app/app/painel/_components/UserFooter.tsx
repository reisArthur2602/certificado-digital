export const UserFooter = () => (
  <footer className="border-t border-slate-200 bg-white py-6">
    <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
      <p>© 2026 CertiBR · Atendimento 7h-22h, 7 dias por semana</p>
      <div className="flex items-center gap-4">
        <a href="#" className="hover:text-slate-700">Termos</a>
        <a href="#" className="hover:text-slate-700">Privacidade</a>
        <a href="https://wa.me/5511999999999" className="hover:text-slate-700">
          WhatsApp
        </a>
      </div>
    </div>
  </footer>
);
