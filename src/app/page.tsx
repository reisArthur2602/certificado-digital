import Link from "next/link";

const Home = () => {
  return (
    <main className="flex-1">
      <Header />
      <Hero />
      <TrustBar />
      <Products />
      <HowItWorks />
      <Benefits />
      <Pricing />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
};

export default Home;

/* ---------- Header ---------- */

const Header = () => (
  <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
      <Link href="/" className="flex items-center gap-2">
        <Logo />
        <span className="text-lg font-bold tracking-tight text-slate-900">
          Certi<span className="text-blue-600">BR</span>
        </span>
      </Link>
      <nav className="hidden items-center gap-8 md:flex">
        <a href="#produtos" className="text-sm font-medium text-slate-600 hover:text-slate-900">
          Certificados
        </a>
        <a href="#como-funciona" className="text-sm font-medium text-slate-600 hover:text-slate-900">
          Como funciona
        </a>
        <a href="#precos" className="text-sm font-medium text-slate-600 hover:text-slate-900">
          Preços
        </a>
        <a href="#faq" className="text-sm font-medium text-slate-600 hover:text-slate-900">
          Dúvidas
        </a>
      </nav>
      <div className="flex items-center gap-3">
        <a
          href="tel:08000000000"
          className="hidden text-sm font-semibold text-slate-700 hover:text-blue-600 sm:block"
        >
          0800 000 0000
        </a>
        <a
          href="#precos"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          Emitir agora
        </a>
      </div>
    </div>
  </header>
);

const Logo = () => (
  <div className="grid h-8 w-8 place-items-center rounded-lg bg-linear-to-br from-blue-600 to-blue-800 text-white shadow-md">
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      stroke="currentColor"
      strokeWidth={2.2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 4v5c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V7l8-4z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
    </svg>
  </div>
);

/* ---------- Hero ---------- */

const Hero = () => (
  <section className="relative overflow-hidden bg-linear-to-b from-slate-50 via-white to-white">
    <div
      className="pointer-events-none absolute inset-0 -z-10 opacity-60"
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 10%, rgba(37,99,235,0.12), transparent 50%), radial-gradient(circle at 80% 0%, rgba(16,185,129,0.10), transparent 50%)",
      }}
    />
    <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          Concierge de certificados digitais · ICP-Brasil
        </span>
        <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Nós cuidamos de{" "}
          <span className="relative whitespace-nowrap">
            <span className="bg-linear-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
              tudo
            </span>
            <svg
              aria-hidden
              viewBox="0 0 200 8"
              className="absolute -bottom-2 left-0 h-2 w-full text-blue-200"
            >
              <path d="M0 4 C 50 0, 150 8, 200 4" stroke="currentColor" strokeWidth="3" fill="none" />
            </svg>
          </span>
          . Você só recebe o certificado pronto.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
          Você paga, envia seus dados pelo nosso canal seguro e nós{" "}
          <strong>contratamos o certificado digital</strong> com a certificadora
          parceira ICP-Brasil. Sem fila, sem burocracia, sem dor de cabeça.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#precos"
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-blue-600 px-7 py-4 text-base font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/40"
          >
            <span className="absolute inset-0 animate-shine" aria-hidden />
            <span className="relative">Quero meu certificado</span>
            <svg
              className="relative h-5 w-5 transition group-hover:translate-x-1"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                clipRule="evenodd"
              />
            </svg>
          </a>
          <a
            href="#como-funciona"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-4 text-base font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-blue-600">
              <path d="M8 5v14l11-7z" />
            </svg>
            Ver como funciona
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <CheckIcon />
            Você não fala com a certificadora — falamos por você
          </div>
          <div className="flex items-center gap-2">
            <CheckIcon />
            Validade ICP-Brasil aceita por todos os órgãos
          </div>
          <div className="flex items-center gap-2">
            <CheckIcon />
            Pix com 10% off · Garantia de reembolso
          </div>
        </div>
      </div>

      {/* Hero Card */}
      <div className="relative">
        <div className="absolute -inset-4 -z-10 rounded-3xl bg-linear-to-br from-blue-200/40 via-transparent to-emerald-200/40 blur-2xl" />
        <div className="animate-float-slow rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl shadow-blue-900/10">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-linear-to-br from-blue-600 to-blue-800 text-white">
                <ShieldIcon />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Certificado Digital</p>
                <p className="text-base font-bold text-slate-900">e-CPF A1</p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
              ENTREGUE
            </span>
          </div>

          <div className="mt-5 space-y-3">
            <Field label="Titular" value="MARIA OLIVEIRA SANTOS" />
            <Field label="CPF" value="123.***.***-09" />
            <Field label="Certificadora" value="Parceira ICP-Brasil" />
            <Field label="Validade" value="27/05/2027" />
          </div>

          <div className="mt-6 rounded-xl bg-slate-900 p-4 text-white">
            <p className="text-xs text-slate-400">Status do pedido</p>
            <p className="mt-1 font-semibold">Certificado entregue por e-mail e WhatsApp.</p>
            <div className="mt-3 flex items-center gap-2 text-xs text-emerald-400">
              <CheckIcon className="h-4 w-4 text-emerald-400" />
              Processo concluído pela nossa equipe
            </div>
          </div>
        </div>

        <div className="absolute -bottom-6 -left-6 hidden rounded-xl border border-slate-200 bg-white p-4 shadow-lg sm:flex sm:items-center sm:gap-3">
          <div className="flex -space-x-2">
            {["A", "C", "L"].map((l, i) => (
              <div
                key={l}
                className={`grid h-8 w-8 place-items-center rounded-full border-2 border-white text-xs font-bold text-white ${
                  ["bg-blue-500", "bg-emerald-500", "bg-amber-500"][i]
                }`}
              >
                {l}
              </div>
            ))}
          </div>
          <div className="text-xs">
            <p className="font-semibold text-slate-900">+3 mil pedidos</p>
            <p className="text-slate-500">concluídos este mês</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Field = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-center justify-between text-sm">
    <span className="text-slate-500">{label}</span>
    <span className="font-mono font-medium text-slate-900">{value}</span>
  </div>
);

/* ---------- Trust Bar ---------- */

const TrustBar = () => (
  <section className="border-y border-slate-200 bg-white py-10">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <p className="text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
        Contratamos com certificadoras parceiras credenciadas
      </p>
      <div className="mt-6 grid grid-cols-2 items-center gap-6 sm:grid-cols-3 md:grid-cols-5">
        {[
          "Certisign",
          "Serasa",
          "Soluti",
          "Valid",
          "AC SafeWeb",
        ].map((name) => (
          <div
            key={name}
            className="flex items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold uppercase tracking-wider text-slate-500"
          >
            {name}
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- Products ---------- */

const Products = () => (
  <section id="produtos" className="bg-slate-50 py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Para você ou sua empresa"
        title="Escolha o certificado ideal"
        subtitle="Todos com validade ICP-Brasil e emissão 100% online."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <ProductCard
          tag="Mais procurado"
          title="e-CPF"
          description="Para profissionais autônomos, MEIs e pessoas físicas. Acesse e.CAC, assine contratos e declare seu IR."
          uses={[
            "Declaração de Imposto de Renda",
            "Assinatura de contratos digitais",
            "Acesso ao Portal e-CAC",
            "Gov.br nível ouro",
          ]}
          highlight
        />
        <ProductCard
          tag="Para empresas"
          title="e-CNPJ"
          description="Indispensável para empresas. Emissão de notas fiscais, conectividade social e gestão tributária."
          uses={[
            "Emissão de NF-e e NFC-e",
            "eSocial e SPED",
            "Conectividade Social",
            "Procuração eletrônica",
          ]}
        />
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <ModelCard
          model="A1"
          format="Arquivo no computador"
          duration="Validade de 1 ano"
          icon={<DocIcon />}
        />
        <ModelCard
          model="A3"
          format="Token USB ou Cartão"
          duration="Validade de 3 anos"
          icon={<TokenIcon />}
        />
        <ModelCard
          model="Nuvem"
          format="No celular, 24h por dia"
          duration="Validade de 1 a 3 anos"
          icon={<CloudIcon />}
        />
      </div>
    </div>
  </section>
);

const ProductCard = ({
  tag,
  title,
  description,
  uses,
  highlight,
}: {
  tag: string;
  title: string;
  description: string;
  uses: string[];
  highlight?: boolean;
}) => (
  <div
    className={`relative overflow-hidden rounded-2xl border p-8 transition hover:-translate-y-1 hover:shadow-xl ${
      highlight
        ? "border-blue-200 bg-white shadow-lg ring-1 ring-blue-100"
        : "border-slate-200 bg-white shadow-sm"
    }`}
  >
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
        highlight
          ? "bg-blue-100 text-blue-700"
          : "bg-slate-100 text-slate-600"
      }`}
    >
      {tag}
    </span>
    <h3 className="mt-4 text-3xl font-bold text-slate-900">{title}</h3>
    <p className="mt-3 text-slate-600">{description}</p>
    <ul className="mt-6 space-y-3">
      {uses.map((use) => (
        <li key={use} className="flex items-start gap-3 text-sm text-slate-700">
          <CheckIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-500" />
          {use}
        </li>
      ))}
    </ul>
    <a
      href="#precos"
      className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
    >
      Ver preços e emitir
      <span aria-hidden>→</span>
    </a>
  </div>
);

const ModelCard = ({
  model,
  format,
  duration,
  icon,
}: {
  model: string;
  format: string;
  duration: string;
  icon: React.ReactNode;
}) => (
  <div className="group rounded-xl border border-slate-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-md">
    <div className="grid h-12 w-12 place-items-center rounded-lg bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
      {icon}
    </div>
    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-500">
      Modelo
    </p>
    <p className="text-xl font-bold text-slate-900">{model}</p>
    <p className="mt-2 text-sm text-slate-600">{format}</p>
    <p className="mt-1 text-sm text-slate-500">{duration}</p>
  </div>
);

/* ---------- How it works ---------- */

const HowItWorks = () => (
  <section id="como-funciona" className="bg-white py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Como funciona"
        title="Você faz 2 coisas. A gente faz todo o resto."
        subtitle="Nosso serviço é concierge: você paga, envia seus dados e recebe o certificado pronto."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          {
            n: "01",
            title: "Você escolhe e paga",
            text: "Selecione o tipo de certificado e pague via Pix, cartão ou boleto. Pix aprova na hora.",
            who: "Você",
          },
          {
            n: "02",
            title: "Você envia seus dados",
            text: "Após a confirmação do pagamento, enviamos um link seguro para você anexar RG, CPF e demais documentos.",
            who: "Você",
          },
          {
            n: "03",
            title: "Nós contratamos com a certificadora",
            text: "Nossa equipe contrata o certificado em uma das parceiras ICP-Brasil e acompanha cada etapa por você.",
            who: "Nós",
            highlight: true,
          },
          {
            n: "04",
            title: "Você recebe pronto",
            text: "Entregamos o certificado por e-mail e WhatsApp, com suporte na instalação em qualquer dispositivo.",
            who: "Nós entregamos",
          },
        ].map((step, i, arr) => (
          <div key={step.n} className="relative">
            <div
              className={`h-full rounded-2xl border p-6 shadow-sm ${
                step.highlight
                  ? "border-blue-300 bg-linear-to-br from-blue-50 to-white ring-1 ring-blue-200"
                  : "border-slate-200 bg-linear-to-br from-white to-slate-50"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-4xl font-black ${step.highlight ? "text-blue-300" : "text-blue-100"}`}>
                  {step.n}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    step.who === "Você"
                      ? "bg-slate-200 text-slate-700"
                      : "bg-blue-600 text-white"
                  }`}
                >
                  {step.who}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{step.text}</p>
            </div>
            {i < arr.length - 1 && (
              <div className="absolute -right-3 top-1/2 hidden -translate-y-1/2 lg:block">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-6 w-6 text-slate-300"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>

      <p className="mt-10 text-center text-sm text-slate-500">
        Prazo médio de entrega: <strong className="text-slate-700">de algumas horas até 1 dia útil</strong>,
        a depender da disponibilidade de agenda da certificadora parceira.
      </p>
    </div>
  </section>
);

/* ---------- Benefits ---------- */

const Benefits = () => (
  <section className="bg-slate-900 py-20 text-white">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full bg-blue-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-300">
          Por que CertiBR?
        </span>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
          Você não perde tempo. A gente resolve.
        </h2>
        <p className="mt-4 text-lg text-slate-300">
          Mais de 180 mil clientes já escolheram terceirizar conosco a contratação do certificado.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: <FastIcon />,
            title: "Você só envia os dados",
            text: "A gente faz toda a contratação com a certificadora parceira por você.",
          },
          {
            icon: <SupportIcon />,
            title: "Atendimento 7 dias/semana",
            text: "Suporte humano em português, das 7h às 22h, antes e depois da entrega.",
          },
          {
            icon: <LockIcon />,
            title: "Dados protegidos por LGPD",
            text: "Canal de envio criptografado. Apagamos seus documentos após a entrega.",
          },
          {
            icon: <PriceIcon />,
            title: "Garantia de reembolso",
            text: "Não conseguimos contratar para você? Devolvemos 100% do valor pago.",
          },
        ].map((b) => (
          <div
            key={b.title}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:border-blue-400/40 hover:bg-white/10"
          >
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-blue-500/20 text-blue-300">
              {b.icon}
            </div>
            <h3 className="mt-4 text-lg font-bold">{b.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{b.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 grid gap-8 rounded-2xl border border-white/10 bg-white/5 p-8 sm:grid-cols-3">
        <Stat number="180k+" label="Pedidos concluídos" />
        <Stat number="4.9/5" label="Nota média no Reclame Aqui" />
        <Stat number="< 24h" label="Tempo médio de entrega" />
      </div>
    </div>
  </section>
);

const Stat = ({ number, label }: { number: string; label: string }) => (
  <div className="text-center">
    <p className="text-4xl font-extrabold text-white sm:text-5xl">{number}</p>
    <p className="mt-2 text-sm text-slate-400">{label}</p>
  </div>
);

/* ---------- Pricing ---------- */

const Pricing = () => (
  <section id="precos" className="bg-slate-50 py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Preços transparentes"
        title="Sem letras miúdas. Sem surpresa."
        subtitle="Pague uma vez e use até a validade expirar."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        <PriceCard
          name="e-CPF A1"
          period="1 ano"
          price="119"
          oldPrice="179"
          features={[
            "Contratação concierge feita por nós",
            "Arquivo digital (.pfx) entregue por e-mail",
            "Instala em PC, Mac e celular",
            "Suporte por WhatsApp na instalação",
          ]}
        />
        <PriceCard
          name="e-CNPJ A1"
          period="1 ano"
          price="169"
          oldPrice="249"
          featured
          features={[
            "Contratação concierge feita por nós",
            "Pronto para emitir NF-e, eSocial e SPED",
            "Conectividade Social + e-CAC PJ",
            "Suporte prioritário 24/7",
            "Instalação remota grátis",
          ]}
        />
        <PriceCard
          name="e-CNPJ A3"
          period="3 anos"
          price="259"
          oldPrice="389"
          features={[
            "Contratação concierge feita por nós",
            "Token USB enviado em casa pela parceira",
            "Validade triplicada (3 anos)",
            "Frete grátis para todo Brasil",
          ]}
        />
      </div>

      <p className="mt-8 text-center text-sm text-slate-500">
        💳 Em até 12x no cartão · 🔒 Pagamento criptografado · 🎁 Pix com 10% off
      </p>
    </div>
  </section>
);

const PriceCard = ({
  name,
  period,
  price,
  oldPrice,
  features,
  featured,
}: {
  name: string;
  period: string;
  price: string;
  oldPrice: string;
  features: string[];
  featured?: boolean;
}) => (
  <div
    className={`relative flex flex-col rounded-2xl border p-8 transition ${
      featured
        ? "border-blue-600 bg-white shadow-2xl shadow-blue-600/20 lg:-translate-y-4"
        : "border-slate-200 bg-white shadow-sm hover:-translate-y-1 hover:shadow-md"
    }`}
  >
    {featured && (
      <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow">
        Mais vendido
      </span>
    )}
    <h3 className="text-xl font-bold text-slate-900">{name}</h3>
    <p className="text-sm text-slate-500">Validade {period}</p>

    <div className="mt-6">
      <div className="flex items-baseline gap-2">
        <span className="text-xs text-slate-400 line-through">R${oldPrice}</span>
        <span className="rounded bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700">
          -{Math.round(((Number(oldPrice) - Number(price)) / Number(oldPrice)) * 100)}%
        </span>
      </div>
      <div className="mt-1 flex items-baseline gap-1">
        <span className="text-sm font-medium text-slate-500">R$</span>
        <span className="text-5xl font-black text-slate-900">{price}</span>
      </div>
      <p className="mt-1 text-xs text-slate-500">à vista, ou 12x sem juros</p>
    </div>

    <ul className="mt-6 space-y-3 text-sm">
      {features.map((f) => (
        <li key={f} className="flex items-start gap-2">
          <CheckIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-500" />
          <span className="text-slate-700">{f}</span>
        </li>
      ))}
    </ul>

    <a
      href="#"
      className={`mt-8 block rounded-xl px-6 py-3.5 text-center font-semibold transition ${
        featured
          ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 hover:bg-blue-700"
          : "border border-slate-300 bg-white text-slate-900 hover:border-slate-400 hover:bg-slate-50"
      }`}
    >
      Quero esse plano
    </a>
  </div>
);

/* ---------- Testimonials ---------- */

const Testimonials = () => (
  <section className="bg-white py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="O que dizem nossos clientes"
        title="Notas reais, gente real"
        subtitle="Avaliações verificadas em Reclame Aqui, Google e Trustpilot."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {[
          {
            name: "Ana Carolina",
            role: "Contadora · São Paulo",
            text: "Emiti meu e-CNPJ num domingo de manhã. Em 12 minutos estava tudo pronto e instalado. Surpreendente.",
            avatar: "AC",
            bg: "bg-blue-500",
          },
          {
            name: "Ricardo Mendes",
            role: "MEI · Belo Horizonte",
            text: "Atendimento incrível. A atendente esperou eu encontrar o RG e me ajudou no passo a passo. Recomendo.",
            avatar: "RM",
            bg: "bg-emerald-500",
          },
          {
            name: "Larissa Souza",
            role: "Advogada · Recife",
            text: "Já testei 3 certificadoras. CertiBR é disparado o melhor custo-benefício. Renovo aqui agora todo ano.",
            avatar: "LS",
            bg: "bg-amber-500",
          },
        ].map((t) => (
          <div
            key={t.name}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex gap-0.5 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>
            <p className="mt-4 flex-1 text-slate-700">&ldquo;{t.text}&rdquo;</p>
            <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
              <div
                className={`grid h-10 w-10 place-items-center rounded-full ${t.bg} text-sm font-bold text-white`}
              >
                {t.avatar}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                <p className="text-xs text-slate-500">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- FAQ ---------- */

const FAQ = () => {
  const items = [
    {
      q: "Vocês são uma certificadora (AR)?",
      a: "Não. A CertiBR é uma empresa de assessoria/concierge: nós contratamos o certificado digital em seu nome junto a uma Autoridade Certificadora parceira (Certisign, Serasa, Soluti, Valid, entre outras), todas credenciadas ICP-Brasil. Quem emite o certificado é a AR parceira; nós cuidamos de todo o processo para você.",
    },
    {
      q: "Como funciona o pagamento e o envio dos dados?",
      a: "Primeiro você efetua o pagamento na nossa plataforma. Após a confirmação, enviamos um link seguro para você anexar seus documentos (RG, CPF, comprovante de residência, etc.). Com esses dados em mãos, nossa equipe contrata o certificado com a certificadora parceira e acompanha cada etapa até a entrega.",
    },
    {
      q: "O certificado é aceito pela Receita Federal?",
      a: "Sim. Como a contratação é feita junto a certificadoras ICP-Brasil credenciadas pelo ITI, o certificado é aceito por 100% dos órgãos públicos: Receita Federal, e-CAC, eSocial, SPED, Justiça, etc.",
    },
    {
      q: "Quanto tempo leva para eu receber o certificado?",
      a: "O prazo depende da disponibilidade de agenda da certificadora parceira. Na maior parte dos casos, a entrega acontece no mesmo dia útil; em situações raras pode levar até 2 dias. Mantemos você informado por WhatsApp em todas as etapas.",
    },
    {
      q: "E se vocês não conseguirem contratar o certificado?",
      a: "Se por algum motivo não for possível concluir a contratação, devolvemos 100% do valor pago. Sem perguntas, sem burocracia. Esse é o nosso compromisso.",
    },
    {
      q: "Meus dados estão seguros com vocês?",
      a: "Sim. O envio é feito por canal criptografado, em conformidade com a LGPD. Usamos seus documentos exclusivamente para a contratação do certificado e os removemos dos nossos sistemas em até 30 dias após a entrega.",
    },
    {
      q: "Qual a diferença entre A1 e A3?",
      a: "A1 é um arquivo digital (.pfx) com validade de 1 ano — instala em qualquer dispositivo. A3 é armazenado em um token USB ou cartão físico, mais seguro, com validade de até 3 anos.",
    },
  ];
  return (
    <section id="faq" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Dúvidas frequentes"
          title="Tudo que você precisa saber"
          subtitle="Não achou sua dúvida? Fale com a gente pelo WhatsApp."
        />

        <div className="mt-12 space-y-3">
          {items.map((item, i) => (
            <details
              key={item.q}
              className="group rounded-xl border border-slate-200 bg-white p-5 transition open:shadow-md"
              open={i === 0}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                {item.q}
                <span className="grid h-7 w-7 flex-shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500 transition group-open:rotate-180 group-open:bg-blue-100 group-open:text-blue-600">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              </summary>
              <p className="mt-3 text-slate-600">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------- Final CTA ---------- */

const FinalCTA = () => (
  <section className="relative overflow-hidden bg-linear-to-br from-blue-700 via-blue-600 to-blue-800 py-20">
    <div
      className="pointer-events-none absolute inset-0 opacity-30"
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 70%, white 1px, transparent 1px)",
        backgroundSize: "60px 60px, 80px 80px",
      }}
    />
    <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
      <h2 className="text-3xl font-extrabold text-white sm:text-5xl">
        Pague, envie seus dados e deixe o resto com a gente.
      </h2>
      <p className="mt-5 text-lg text-blue-100">
        Mais de 180 mil pessoas já terceirizaram com a CertiBR a contratação
        do seu certificado digital. Você é o próximo.
      </p>
      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <a
          href="#precos"
          className="group inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-bold text-blue-700 shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50"
        >
          Quero meu certificado
          <svg className="h-5 w-5 transition group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
              clipRule="evenodd"
            />
          </svg>
        </a>
        <a
          href="https://wa.me/5511999999999"
          className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-4 text-base font-semibold text-white backdrop-blur transition hover:bg-white/20"
        >
          <WhatsAppIcon />
          Falar com um consultor
        </a>
      </div>
    </div>
  </section>
);

/* ---------- Footer ---------- */

const Footer = () => (
  <footer className="bg-slate-950 py-12 text-slate-400">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <Logo />
            <span className="text-lg font-bold text-white">
              Certi<span className="text-blue-400">BR</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm">
            Empresa de assessoria e intermediação na contratação de certificados
            digitais. Trabalhamos com Autoridades Certificadoras parceiras,
            credenciadas pelo ICP-Brasil.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
            Produtos
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#produtos" className="hover:text-white">e-CPF</a></li>
            <li><a href="#produtos" className="hover:text-white">e-CNPJ</a></li>
            <li><a href="#produtos" className="hover:text-white">A1 / A3 / Nuvem</a></li>
            <li><a href="#produtos" className="hover:text-white">Renovação</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
            Suporte
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#faq" className="hover:text-white">Central de ajuda</a></li>
            <li><a href="#" className="hover:text-white">WhatsApp</a></li>
            <li><a href="tel:08000000000" className="hover:text-white">0800 000 0000</a></li>
            <li><a href="#" className="hover:text-white">Política de Privacidade</a></li>
          </ul>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row">
        <p>© 2026 CertiBR Assessoria em Certificação Digital · CNPJ 00.000.000/0001-00</p>
        <p>Parceira de certificadoras ICP-Brasil 🔐</p>
      </div>
    </div>
  </footer>
);

/* ---------- Reusable bits ---------- */

const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) => (
  <div className="mx-auto max-w-2xl text-center">
    <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
      {eyebrow}
    </span>
    <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
      {title}
    </h2>
    <p className="mt-4 text-lg text-slate-600">{subtitle}</p>
  </div>
);

/* ---------- Icons ---------- */

const CheckIcon = ({ className = "h-5 w-5 text-emerald-500" }: { className?: string }) => (
  <svg viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path
      fillRule="evenodd"
      d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.5-3.5a1 1 0 111.42-1.42L8.5 12.08l6.79-6.79a1 1 0 011.414 0z"
      clipRule="evenodd"
    />
  </svg>
);

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 4v5c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V7l8-4z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
  </svg>
);

const DocIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-6 w-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9l-6-6z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 3v6h6M9 14h6M9 17h4" />
  </svg>
);

const TokenIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-6 w-6">
    <rect x="3" y="9" width="18" height="6" rx="2" />
    <path d="M7 12h.01M11 12h.01" strokeLinecap="round" />
  </svg>
);

const CloudIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-6 w-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 014-4 5 5 0 019.9-1A4 4 0 0119 19H7a4 4 0 01-4-4z" />
  </svg>
);

const FastIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-6 w-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

const SupportIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-6 w-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M18 13a8 8 0 10-12 0M8 19v-3a2 2 0 012-2h4a2 2 0 012 2v3" />
    <circle cx="12" cy="9" r="2" />
  </svg>
);

const LockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-6 w-6">
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 11V7a4 4 0 118 0v4" />
  </svg>
);

const PriceIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-6 w-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.66 0-3 .9-3 2s1.34 2 3 2 3 .9 3 2-1.34 2-3 2m0-8v8m0 0v2m-9-6a9 9 0 1118 0 9 9 0 01-18 0z" />
  </svg>
);

const StarIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.45a1 1 0 00-.364 1.118l1.287 3.956c.3.921-.755 1.688-1.539 1.118l-3.37-2.45a1 1 0 00-1.176 0l-3.37 2.45c-.783.57-1.838-.197-1.539-1.118l1.287-3.956a1 1 0 00-.364-1.118l-3.37-2.45c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
  </svg>
);
