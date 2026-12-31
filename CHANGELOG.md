# Change Log

Todas as alterações notáveis na extensão **Sloth Highlander Theme** (`sloth-highlander-theme-1`) são documentadas neste arquivo.

O formato segue [Keep a Changelog 1.1.0](https://keepachangelog.com/pt-BR/1.1.0/) e este projeto adota [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [Unreleased]

## [0.0.4] - 2026-12-30

### Added
- **3 novos temas Fusion Polyglot Edition** combinando o DNA visual dos originais com o acabamento moderno e espectro cromático de alta distinção (`26+` canais semânticos):
  - **Sloth Highlander Fusion 1 — Obsidian Spectrum** (`sloth-highlander-fusion-1`)
  - **Sloth Highlander Fusion 2 — Twilight Spectrum** (`sloth-highlander-fusion-2`)
  - **Sloth Highlander Fusion 3 — Inferno Spectrum** (`sloth-highlander-fusion-3`)
- **Preservação integral dos 3 temas originais** da `v0.0.3` (`Sloth Highlander 1/2/3 — Original`), restaurados fielmente do `git HEAD`.
- **4 temas da Edição Moderna** com nomes próprios e contraste verificado WCAG 2.1 AA/AAA:
  - **Sloth Highlander — Abyssal Galleon** (`sloth-highlander-abyssal-galleon`)
  - **Sloth Highlander — Midnight Cove** (`sloth-highlander-midnight-cove`)
  - **Sloth Highlander — Pirate's Ember** (`sloth-highlander-pirates-ember`)
  - **Sloth Highlander — Abyssal High Contrast** (`sloth-highlander-theme-hc`, `hc-black`, WCAG AAA ≥ 7.0:1)
- **Cobertura poliglota ampliada** nos 7 temas compilados (`50+` regras em `semanticTokenColors` e `80+` regras em `tokenColors`):
  - Destaque dedicado para **equações, fórmulas matemáticas e computação científica** (LaTeX/TeX, Markdown/KaTeX/MathJax, Typst, R, MATLAB, Julia, Fortran, Wolfram, Excel).
  - Separação explícita entre **funções**, **métodos/construtores**, **classes/structs**, **tipos/enums**, **interfaces/traits**, **namespaces/módulos/crates**, **constantes/booleanos**, **números/unidades**, **strings**, **texto/prosa**, **comentários** vs **doc comments**, **regex**, **escapes**, **operadores**, **parâmetros**, **propriedades**, **decorators/macros/preprocessor/lifetimes** e **tags HTML vs componentes JSX/Vue/Svelte/Astro**.
  - Suporte para Assembly, Shaders (GLSL/HLSL/WGSL), Hardware (Verilog/SystemVerilog/VHDL), Solidity/Move, SQL, GraphQL, Prisma, KQL, PromQL, JSON (6 níveis), YAML (anchors/aliases), TOML, INI/`.env`, Bash/Zsh/PowerShell/Batch, Dockerfile, Terraform/HCL, Bicep, Nix, Makefile/CMake, Haskell/OCaml/Clojure/Lisp/Elm/Lean, Markdown completo, reStructuredText, AsciiDoc, Diff e Logs.
- **Arquitetura determinística de compilação** em `src/` (`color-utils.mjs`, `palettes.mjs`, `schema-builder.mjs`, `build.mjs`) e **suíte de testes** `tests/theme.test.mjs` usando apenas APIs nativas do Node.js (`>= 22`).
- **Tokens modernos de UI do VS Code** (`552` chaves em `dark`, `554` em `hcDark`): Sticky Scroll, Inlay Hints, Bracket Pair Colorization/Guides, Command Center, Chat/Inline Chat, Multi-Diff Editor, Testing, Notebooks e perfis.
- **Engenharia e governança**: `.npmrc`, `.editorconfig`, `.nvmrc`, `SECURITY.md`, `.github/dependabot.yml` e workflow `.github/workflows/ci.yml`.

### Changed
- Versão atualizada para **`0.0.4`** em `package.json` e `package-lock.json`.
- `package.json` preparado para publicação no Visual Studio Marketplace com `displayName`, `description`, `galleryBanner`, `qna`, `keywords`, `scripts` padronizados e `id` em cada um dos 10 temas de `contributes.themes`.
- `README.md` completamente reescrito para o Visual Studio Marketplace, documentando as 3 coleções (10 temas), matriz de distinção semântica, cobertura poliglota, configurações recomendadas e arquitetura.
- `@vscode/vsce` atualizado para `^4.1.1`.

### Fixed
- Eliminados problemas de contraste e visibilidade nos temas modernos e Fusion (incluindo blocos de código cercados em Markdown e warnings semânticos em amarelo/âmbar).
- Alinhado `editorGutter.background` com `editor.background` nos 7 temas compilados para eliminar costura visual.
- Removido campo não-padrão `id` da raiz de `package.json`.

### Security
- Corrigidos todos os alertas de segurança do Dependabot (`brace-expansion`, `@azure/msal-node`, `fast-uri`, `undici`, `glob`, `minimatch`, `css-what`, `domutils`) e alertas adicionais do `npm audit` (`js-yaml`, `parse5`, `qs`, `semver`) — `0` vulnerabilidades.
- Endurecido `.vscodeignore` para impedir vazamento de `.idea/**`, `library/**`, `src/**`, `tests/**`, `.github/**`, `*.vsix`, `*.eml`, `*.msg`, `*.pdf`, `.npmrc`, `SECURITY.md`, `icon1.jpg` e `package-lock.json` no pacote `.vsix`.
- Adicionado `.npmrc` com `ignore-scripts=true` e `audit=true`, `overrides.minimatch` em `package.json` e CI com actions pinadas por SHA completo, permissões mínimas e `dependency-review-action`.

## [0.0.3] - Historical

- Lançamento inicial `v0.0.3`.
