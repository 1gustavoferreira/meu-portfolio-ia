import type { FC } from "react";

const Footer: FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-[#262626] bg-black">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-6 text-xs text-[#737373] sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] sm:text-xs">
          © {year} • Gustavo Ferreira. Arquitetura de código desenhada para vencer.
        </p>
        <div className="flex flex-wrap gap-3 text-[11px] sm:text-xs">
          <span className="border border-[#262626] bg-black px-3 py-1 text-[#d4d4d4]">
            Preto absoluto • Ouro rico • Precisão máxima
          </span>
          <span className="text-[#a3a3a3]">
            Desenvolvimento orientado por <span className="text-[#D4AF37]">alta performance</span>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

