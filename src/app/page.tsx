import { Match } from "../types/match";

async function getLiveMatches(): Promise<Match[]> {
  try {
    const response = await fetch("http://localhost:3333/api/matches/live", {
      cache: "no-store",
    });

    const result = await response.json();

    return result.data || [];
  } catch (error) {
    return [];
  }
}

const features = [
  {
    title: "Partidas ao vivo",
    description: "Veja placares reais, tempo de jogo e competições em andamento.",
  },
  {
    title: "API protegida",
    description: "A chave da API externa fica segura no backend, nunca no frontend.",
  },
  {
    title: "Projeto fullstack",
    description: "Frontend moderno conectado a backend próprio com dados reais.",
  },
];

export default async function Home() {
  const matches = await getLiveMatches();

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
              Ao vivo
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
          Placar ao vivo, estatísticas e futebol real em um só lugar.
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-zinc-400">
          Uma plataforma fullstack moderna para acompanhar partidas reais,
          competições, clubes e placares usando backend próprio e API externa.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#dashboard"
            className="rounded-xl bg-emerald-500 px-6 py-3 font-bold text-zinc-950 transition hover:bg-emerald-400"
          >
            Ver jogos ao vivo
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
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-emerald-400">Dados reais via API</p>
              <h2 className="text-3xl font-black">Partidas ao vivo</h2>
            </div>

            <span className="w-fit rounded-full bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
              {matches.length} jogos encontrados
            </span>
          </div>

          {matches.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
              <h3 className="text-xl font-black">Nenhum jogo ao vivo agora</h3>
              <p className="mt-2 text-zinc-400">
                A API está conectada, mas não encontrou partidas em andamento
                neste momento.
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              {matches.map((match) => (
                <div
                  key={match.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm text-emerald-400">
                        {match.league.name}
                      </p>
                      <p className="text-xs text-zinc-500">
                        {match.league.country}
                      </p>
                    </div>

                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-zinc-300">
                      {match.status.elapsed
                        ? `${match.status.elapsed}'`
                        : match.status.short}
                    </span>
                  </div>

                  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={match.teams.home.logo}
                        alt={match.teams.home.name}
                        className="h-10 w-10 rounded-full object-contain"
                      />
                      <span className="font-bold">{match.teams.home.name}</span>
                    </div>

                    <div className="rounded-xl bg-zinc-950 px-4 py-2 text-xl font-black">
                      {match.goals.home ?? 0} - {match.goals.away ?? 0}
                    </div>

                    <div className="flex items-center justify-end gap-3 text-right">
                      <span className="font-bold">{match.teams.away.name}</span>
                      <img
                        src={match.teams.away.logo}
                        alt={match.teams.away.name}
                        className="h-10 w-10 rounded-full object-contain"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="project" className="mx-auto max-w-6xl px-6 py-24">
        <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-8">
          <h2 className="text-3xl font-black">Projeto</h2>
          <p className="mt-4 max-w-3xl text-zinc-300">
            Esse projeto usa frontend Next.js, backend Express com TypeScript,
            consumo de API externa, proteção de chave com variável de ambiente e
            estrutura preparada para banco, login, favoritos e deploy.
          </p>
        </div>
      </section>
    </main>
  );
}