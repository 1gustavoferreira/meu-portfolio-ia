## meu-portfolio-ia — Portfólio com IA & Tema Harvey Specter

**Autor**: Gustavo Ferreira  
**Experiência**: 2 anos na QTI com PHP/Laravel, evoluindo para soluções orientadas a IA.

### Tecnologias & Badges

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-563D7C?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-0F172A?style=for-the-badge&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org/)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-000000?style=for-the-badge&logo=github&logoColor=white)](https://pages.github.com/)

Este projeto é um **portfólio profissional** desenhado para comunicar:

- **Precisão de código** (PHP/Laravel, React, Node).
- **Capacidade de orquestrar IA na prática**.
- **Maturidade visual** com um tema inspirado em Harvey Specter:
  - Fundo **preto absoluto** (`#000000`).
  - Texto em **cinza claro** (`#e5e5e5`).
  - Destaques em **ouro rico** (`#D4AF37`).
  - Glassmorphism em elementos-chave para reforçar sofisticação.

---

### Engenharia de Prompt & IA Agêntica

Este portfólio foi **desenvolvido utilizando Engenharia de Prompt e IA Agêntica**, o que demonstra:

- **Capacidade de colaborar com agentes de IA** para criar componentes, revisar arquitetura e acelerar o desenvolvimento.
- **Habilidade em escrever prompts claros, objetivos e orientados a resultado**, garantindo que a IA realmente some ao processo.
- **Adoção de tecnologias de ponta** para automatizar partes do fluxo de trabalho (design, cópia, estruturação de código e CI/CD).

Cada commit é pensado como um experimento:  
**o que posso aprender, simplificar ou melhorar na próxima iteração?**

---

### Estrutura principal do projeto

- `src/components/Hero.tsx`  
  Seção de abertura com foco em **autoridade técnica**:
  - Destaque para **Gustavo Ferreira**.
  - Menção direta aos **2 anos de experiência na QTI com PHP/Laravel**.
  - Contexto de evolução para **Engenharia de Prompt** e **IA Agêntica**.

- `src/components/ProjectCard.tsx`  
  Cards enxutos para exibir projetos com:
  - Nome do projeto.
  - Descrição objetiva.
  - Tecnologias utilizadas.
  - Link direto para o GitHub.

- `src/components/Footer.tsx`  
  Rodapé minimalista que reforça o tema:
  - Preto absoluto.
  - Ouro rico.
  - Mensagem de **arquitetura de código desenhada para vencer**.

- `src/data/projects.json`  
  Fonte de verdade para os projetos: facilita manter o portfólio **organizado e escalável**.

---

### Como rodar localmente

```bash
npm install
npm run dev
```

Depois, acesse o endereço indicado pelo Vite (geralmente `http://localhost:5173`).

---

### Deploy com GitHub Pages (CI/CD)

Este projeto está pronto para **deploy automático via GitHub Actions + GitHub Pages**:

- Workflow configurado em `.github/workflows/deploy.yml`.
- A cada `push` na branch `main`:
  - Instala as dependências.
  - Roda `npm run build`.
  - Publica o conteúdo de `dist` no GitHub Pages.

Isso permite manter o portfólio sempre atualizado sem esforço manual de deploy.

---

### Link do GitHub

- **Perfil**: [github.com/1gustavoferreira](https://github.com/1gustavoferreira)

---

### Próximos passos sugeridos

- Conectar os projetos listados a **repositórios públicos reais**.
- Adicionar **cases de sucesso** com:
  - Problema.
  - Estratégia técnica.
  - Resultado mensurável.
- Documentar, neste mesmo repositório, **experimentos de IA, prompts usados e aprendizados**.

Este repositório não é apenas um site pessoal.  
É uma **vitrine de como aliar código sólido, IA e design profissional** para gerar valor de verdade.

