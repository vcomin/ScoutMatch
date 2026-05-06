const features = [
  {
    title: "Partidas ao vivo",
    description: "Veja jogos recentes, próximos confrontos e status das partidas.",
  },
  {
    title: "Times favoritos",
    description: "Salve seus clubes preferidos e acompanhe tudo em um dashboard.",
  },
  {
    title: "Estatísticas",
    description: "Compare desempenho, gols, vitórias, derrotas e campanhas.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-zinc-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <h2 className="text-xl font-black">
            Scout<span className="text-emerald-400">Match</span>
          </h2>

          <div className="hidden gap-6 text-sm text-zinc-300 md:flex">
            <a href="#features" className="hover:text-white">
              Recursos
            </a>
            <a href="#dashboard" className="hover:text-white">
              Dashboard
            </a>
            <a href="#project" className="hover:text-white">
              Projeto
            </a>
          </div>
        </div>
      </nav>

      <section className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 pt-20 text-center">
        <p className="mb-4 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
          ScoutMatch • Football Analytics Platform
        </p>

        <h1 className="max-w-4xl text-5xl font-black tracking-tight md:text-7xl">
          Futebol ao vivo, estatísticas e favoritos em um só lugar.
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-zinc-400">
          Uma plataforma fullstack moderna para acompanhar partidas, tabelas,
          clubes favoritos e dados reais de futebol.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#dashboard"
            className="rounded-xl bg-emerald-500 px-6 py-3 font-bold text-zinc-950 transition hover:bg-emerald-400"
          >
            Ver dashboard
          </a>

          <a
            href="#features"
            className="rounded-xl border border-zinc-700 px-6 py-3 font-bold transition hover:bg-zinc-900"
          >
            Conhecer projeto
          </a>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-12">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-400">
            Recursos
          </p>
          <h2 className="mt-3 text-4xl font-black">O que o app entrega</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:bg-white/[0.06]"
            >
              <h3 className="text-xl font-black">{feature.title}</h3>
              <p className="mt-3 text-zinc-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="dashboard" className="mx-auto max-w-6xl px-6 py-24">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 to-zinc-950 p-6 shadow-2xl">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-emerald-400">Dashboard preview</p>
              <h2 className="text-3xl font-black">Jogos de hoje</h2>
            </div>

            <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
              Online
            </span>
          </div>

          <div className="grid gap-4">
            {["Brasil x Argentina", "Real Madrid x Barcelona", "Liverpool x City"].map(
              (match) => (
                <div
                  key={match}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <div>
                    <h3 className="font-bold">{match}</h3>
                    <p className="text-sm text-zinc-400">Hoje • 21:00</p>
                  </div>

                  <button className="rounded-lg bg-white px-4 py-2 text-sm font-bold text-zinc-950">
                    Detalhes
                  </button>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <section id="project" className="mx-auto max-w-6xl px-6 py-24">
        <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-8">
          <h2 className="text-3xl font-black">Projeto de currículo</h2>
          <p className="mt-4 max-w-3xl text-zinc-300">
            Esse projeto vai ter frontend moderno, backend, banco de dados,
            autenticação, API externa, deploy e domínio próprio — tudo que
            mostra capacidade real de desenvolvimento fullstack.
          </p>
        </div>
      </section>
    </main>
  );
}