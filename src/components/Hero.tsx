import type { FC } from "react";

const Hero: FC = () => {
  return (
    <section className="w-full bg-black text-[#e5e5e5]">
      <div className="mx-auto flex min-h-[80vh] max-w-6xl flex-col justify-center gap-12 px-6 py-24 lg:py-28">
        <span className="inline-flex w-fit items-center gap-2 border border-white/10 bg-white/5 px-4 py-1 text-[11px] font-medium tracking-wide text-[#e5e5e5] backdrop-blur-md">
          <span className="h-2 w-2 bg-[#D4AF37] shadow-[0_0_18px_rgba(212,175,55,0.9)]" />
          Gustavo Ferreira • 2 anos na QTI
        </span>

        <div className="space-y-5">
          <div className="space-y-3">
            <h1 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-[#f5f5f5] sm:text-4xl lg:text-5xl">
              <span className="text-[#D4AF37]">Gustavo Ferreira</span> | Full Stack Developer
            </h1>
            <div className="space-y-2">
              <p className="max-w-2xl text-pretty text-sm text-[#d4d4d4] sm:text-base">
                2 anos de experiência na{" "}
                <span className="text-[#D4AF37]">QTI</span> desenvolvendo produtos em{" "}
                <span className="text-[#D4AF37]">PHP</span> e{" "}
                <span className="text-[#D4AF37]">Laravel</span> para contextos de alta exigência.
              </p>
              <p className="max-w-2xl text-pretty text-xs text-[#a3a3a3] sm:text-sm">
                Hoje, uno essa base sólida de backend à{" "}
                <span className="text-[#D4AF37]">Engenharia de Prompt</span> e{" "}
                <span className="text-[#D4AF37]">IA Agêntica</span> para construir soluções precisas,
                escaláveis e com visual no estilo Harvey Specter: preto absoluto, ouro e glassmorphism.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <a
            href="/curriculo-gustavo-ferreira.pdf"
            className="inline-flex items-center gap-2 border border-[#D4AF37] bg-black px-6 py-2.5 text-sm font-semibold text-[#D4AF37] shadow-[0_0_22px_rgba(212,175,55,0.45)] transition hover:bg-[#D4AF37] hover:text-black"
          >
            <span className="text-xs" aria-hidden="true">
              ⬇
            </span>
            Baixar Currículo
          </a>
          <button className="inline-flex items-center justify-center border border-white/10 bg-white/5 px-6 py-2.5 text-sm font-medium text-[#f5f5f5] backdrop-blur-md transition hover:border-[#D4AF37] hover:text-[#D4AF37]">
            Ver projetos
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

