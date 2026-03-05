import type { FC, ReactNode } from "react";

type ProjectCardProps = {
  title: string;
  description: string;
  tag?: string;
  githubUrl: string;
  techs?: string[];
  icon?: ReactNode;
};

const ProjectCard: FC<ProjectCardProps> = ({
  title,
  description,
  tag = "Em breve",
  githubUrl,
  techs,
  icon,
}) => {
  return (
    <article className="group relative overflow-hidden border border-white/10 bg-white/5 p-[1px] backdrop-blur-md transition-transform duration-300 ease-out hover:-translate-y-1 hover:ring-1 hover:ring-[#D4AF37]/30">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.18),_transparent_55%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex h-full flex-col gap-4 bg-black/80 px-5 py-5 sm:px-6 sm:py-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center border border-white/10 bg-black/80 text-[#D4AF37]">
              {icon ?? (
                <span className="text-lg" aria-hidden="true">
                  ⚙️
                </span>
              )}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#f5f5f5] sm:text-base">
                {title}
              </h3>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#737373]">
                {tag}
              </p>
            </div>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-[#d4d4d4]">{description}</p>

        {techs && techs.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {techs.map((tech) => (
              <span
                key={tech}
                className="border border-white/10 bg-black/60 px-2 py-0.5 text-[11px] text-[#e5e5e5]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <footer className="mt-auto flex items-center justify-between pt-2 text-xs text-[#737373]">
          <span className="inline-flex items-center gap-1 border border-[#262626] bg-black px-2.5 py-1 text-[11px] font-medium text-[#d4d4d4]">
            <span className="h-1.5 w-1.5 bg-[#D4AF37]" />
            React • Tailwind • IA
          </span>
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 border border-[#D4AF37] bg-black px-3 py-1 text-[11px] font-medium text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black"
          >
            Ver no GitHub
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </a>
        </footer>
      </div>
    </article>
  );
};

export default ProjectCard;

