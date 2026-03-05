import Hero from "./components/Hero.tsx";
import ProjectCard from "./components/ProjectCard.tsx";
import Footer from "./components/Footer.tsx";
import projects from "./data/projects.json";

function App() {
  return (
    <div className="min-h-screen bg-black text-[#e5e5e5] antialiased">
      <div className="pointer-events-none fixed inset-x-0 top-0 z-0 flex justify-center">
        <div className="h-40 w-[40rem] bg-[radial-gradient(ellipse_at_top,_rgba(212,175,55,0.16),_transparent_60%)] blur-3xl" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Hero />

        <main className="flex-1 bg-black">
          <section className="mx-auto flex max-w-5xl flex-col gap-10 px-6 pb-20 pt-10">
            <header className="flex flex-col gap-3">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#a3a3a3]">
                Stack & Aprendizado
              </p>
              <h2 className="text-lg font-semibold text-[#f5f5f5] sm:text-xl">
                Tecnologias que estou dominando ativamente
              </h2>
              <p className="max-w-2xl text-sm text-[#d4d4d4]">
                Este portfólio é um laboratório onde pratico React, Tailwind, Node e orquestração de IA,
                sempre com foco em código organizado, legível e pronto para evoluir.
              </p>
            </header>

            <div className="grid gap-5 sm:grid-cols-4">
              <div className="flex flex-col items-start gap-2 border border-white/10 bg-white/5 px-4 py-3 text-xs text-[#e5e5e5] backdrop-blur-md">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#a3a3a3]">
                  Frontend
                </span>
                <span className="text-sm font-semibold text-[#ffffff]">React</span>
                <span className="text-[11px] text-[#a3a3a3]">
                  Componentes reutilizáveis e estado previsível.
                </span>
              </div>
              <div className="flex flex-col items-start gap-2 border border-white/10 bg-white/5 px-4 py-3 text-xs text-[#e5e5e5] backdrop-blur-md">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#a3a3a3]">
                  Estilo
                </span>
                <span className="text-sm font-semibold text-[#ffffff]">Tailwind CSS</span>
                <span className="text-[11px] text-[#a3a3a3]">
                  Layouts responsivos e consistentes.
                </span>
              </div>
              <div className="flex flex-col items-start gap-2 border border-white/10 bg-white/5 px-4 py-3 text-xs text-[#e5e5e5] backdrop-blur-md">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#a3a3a3]">
                  Backend
                </span>
                <span className="text-sm font-semibold text-[#ffffff]">Node.js</span>
                <span className="text-[11px] text-[#a3a3a3]">
                  APIs organizadas e foco em clareza de fluxo.
                </span>
              </div>
              <div className="flex flex-col items-start gap-2 border border-white/10 bg-white/5 px-4 py-3 text-xs text-[#e5e5e5] backdrop-blur-md">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#a3a3a3]">
                  IA
                </span>
                <span className="text-sm font-semibold text-[#ffffff]">
                  Orquestração de IA
                </span>
                <span className="text-[11px] text-[#a3a3a3]">
                  Prompts, agentes e fluxos assistidos por IA.
                </span>
              </div>
            </div>
          </section>

          <section className="mx-auto flex max-w-5xl flex-col gap-10 px-6 pb-28 pt-10">
            <header className="flex flex-col gap-3">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#a3a3a3]">
                Projetos
              </p>
              <h2 className="text-lg font-semibold text-[#f5f5f5] sm:text-xl">
                Galeria de projetos em evolução
              </h2>
              <p className="max-w-2xl text-sm text-[#d4d4d4]">
                Uma curadoria de ideias e experimentos que combinam backend robusto,
                interfaces modernas e o uso consciente de Inteligência Artificial.
              </p>
            </header>

            <div className="grid gap-4 sm:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  title={project.title}
                  description={project.description}
                  tag={project.tag}
                  githubUrl={project.githubUrl}
                  techs={project.techs}
                />
              ))}
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
