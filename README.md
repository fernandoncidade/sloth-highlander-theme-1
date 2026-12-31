<div align="center">

<img src="icon.jpg" alt="Sloth Highlander Theme" width="144" />

# Sloth Highlander Theme

**Suíte completa de 10 temas escuros e de alto contraste para Visual Studio Code**

*Homenagem ao carismático Sloth e à atmosfera do navio pirata Inferno, do clássico The Goonies — agora em três coleções: **Classic Originals**, **Modern Edition** e **Fusion Polyglot Edition**.*

[![Version](https://img.shields.io/badge/Version-0.0.4-4DA3FF?style=flat-square)](CHANGELOG.md)
[![Themes](https://img.shields.io/badge/Themes-10%20Variants-FFD166?style=flat-square)](#as-3-coleções-10-temas)
[![VS Code](https://img.shields.io/badge/VS%20Code-%5E1.85.0-007ACC?style=flat-square&logo=visual-studio-code)](https://code.visualstudio.com/)
[![WCAG 2.1](https://img.shields.io/badge/WCAG%202.1-AA%20%2F%20AAA-4CE68A?style=flat-square)](https://www.w3.org/TR/WCAG21/)
[![License](https://img.shields.io/badge/License-MIT-C28EFF?style=flat-square)](LICENSE)

</div>

---

## As 3 coleções (10 temas)

Escolha entre a nostalgia fiel da `v0.0.3`, o equilíbrio elegante da edição moderna ou a máxima diferenciação cromática da edição **Fusion Polyglot**.

### 1. Classic Originals *(3 temas preservados fielmente da v0.0.3)*

Mantidos exatamente como publicados originalmente para total compatibilidade com quem já usa e ama os clássicos.

| Tema | ID | Tipo |
|---|---|---|
| **Sloth Highlander 1 — Original** | `sloth-highlander-theme-1` | Dark clássico (obsidiana alto contraste neon) |
| **Sloth Highlander 2 — Original** | `sloth-highlander-theme-2` | Dark clássico (índigo twilight) |
| **Sloth Highlander 3 — Original** | `sloth-highlander-theme-3` | Dark clássico (híbrido clássico) |

### 2. Modern Edition *(4 temas WCAG 2.1 AA/AAA com design contínuo)*

Hierarquia tonal coesa (`void`, `mantle`, `base`, `surface`, `overlay`), `editorGutter.background` alinhado ao editor, Semantic Highlighting completo e mais de 550 tokens modernos de UI.

| Tema | ID | Fundo | Destaque | WCAG 2.1 |
|---|---|---|---|---|
| **Abyssal Galleon** | `sloth-highlander-abyssal-galleon` | `#0B0E14` | `#4C9AFF` / `#F2C14E` | **AA** (tokens ≥ 4.5:1) |
| **Midnight Cove** | `sloth-highlander-midnight-cove` | `#121521` | `#C699FF` / `#FF7EB6` | **AA** (tokens ≥ 4.5:1) |
| **Pirate's Ember** | `sloth-highlander-pirates-ember` | `#15121A` | `#F5C962` / `#F78E59` | **AA** (tokens ≥ 4.5:1) |
| **Abyssal High Contrast** | `sloth-highlander-theme-hc` | `#05070B` | `#70B8FF` / `#FFD666` | **AAA** (tokens ≥ 7.0:1) |

### 3. Fusion Polyglot Edition *(3 novos temas — Originais + Modernos + Espectro Máximo)*

Combina a personalidade energética e o fundo profundo dos originais com o acabamento de UI moderno e um **espectro de 26+ canais cromáticos distintos** para que o desenvolvedor identifique cada elemento instantaneamente — todos auditados em **WCAG 2.1 AA** (texto primário ≥ 16:1).

| Tema | ID | Fundo | Identidade | WCAG 2.1 |
|---|---|---|---|---|
| **Fusion 1 — Obsidian Spectrum** | `sloth-highlander-fusion-1` | `#06070D` | Obsidiana profunda do Original 1 + espectro elétrico equilibrado | **AA** (17.9:1 texto) |
| **Fusion 2 — Twilight Spectrum** | `sloth-highlander-fusion-2` | `#0D0E16` | Índigo twilight icônico do Original 2 + separação total de classes/funções/fórmulas | **AA** (17.7:1 texto) |
| **Fusion 3 — Inferno Spectrum** | `sloth-highlander-fusion-3` | `#0F0D16` | Energia quente do Original 3 + mogno-índigo moderno de conforto visual | **AA** (16.7:1 texto) |

---

## Matriz de distinção semântica (Modern & Fusion)

Os 7 temas compilados separam rigorosamente cada categoria de código e texto com cores e estilos tipográficos exclusivos:

| Elemento | Fusion 1 | Fusion 2 | Fusion 3 | Estilo |
|---|---|---|---|---|
| **Funções & chamadas** | `#4DA6FF` Azul Real | `#50FA8B` Menta | `#62B6FF` Safira | Regular (**bold** na declaração) |
| **Métodos & construtores** | `#7ECEFF` Cerúleo | `#7EFFB0` Espuma | `#8CD0FF` Geleira | Regular (**bold** na declaração) |
| **Classes & structs** | `#FFD166` Ouro | `#FFD866` Ouro | `#F7CA57` Dobrão | Regular (**bold** na declaração) |
| **Tipos & primitivos / enums** | `#2CE6D6` Turquesa | `#6CE8FF` Ciano | `#45E3D6` Caribe | Regular (*itálico* stdlib) |
| **Interfaces, traits & protocolos** | `#5FF5B5` Água-marinha | `#5CF2D6` Jade | `#6EF2C2` Verde-mar | *Itálico* |
| **Namespaces, módulos & crates** | `#9BB5FF` Pervinca | `#9EAAFF` Lavanda | `#A6B6FF` Índigo | Regular |
| **Constantes, booleanos & null** | `#C28EFF` Ametista | `#BD93F9` Violeta | `#C494FF` Púrpura | Regular |
| **Números, literais & unidades** | `#FF8A4C` Tangerina | `#FF9259` Laranja | `#FF8552` Coral | Regular |
| **Strings, templates & heredocs** | `#57E88B` Esmeralda | `#EBF57A` Canário | `#7BE88C` Ilha | Regular |
| **Expressões regulares (Regex)** | `#3BE8FF` Ciano | `#4CE0FF` Ciano | `#54E6FF` Cristal | Regular (grupos em destaque) |
| **Escapes & format specifiers** | `#FFE066` Sol | `#FF94D2` Rosa | `#FFE066` Raio | Regular |
| **Equações & fórmulas matemáticas** | `#E8F75C` Lima-Ouro | `#B8FF6B` Lima | `#EBF763` Lanterna | Regular |
| **Keywords & storage** | `#EA7AF4` Orquídea | `#FF79C6` Neon | `#D896FF` Ametista | Regular |
| **Fluxo de controle & `this`/`self`** | `#FF6384` Carmesim | `#FF6384` Rubi | `#FF697D` Bandana | Regular (*itálico* em `self`) |
| **Operadores** | `#5CE1FF` Céu | `#74C7FF` Azul | `#F5B870` Latão | Regular |
| **Parâmetros & generics** | `#FFB366` Damasco | `#FFB469` Manga | `#FFA85C` Âmbar | *Itálico* |
| **Propriedades & campos** | `#8FC4FF` Celeste | `#B8C9FF` Cobalto | `#E8CFA8` Areia | Regular |
| **Decorators, macros & `#include`** | `#F484D2` Lilás | `#DF9EFF` Lavanda | `#FF8AC6` Tocha | *Itálico* (**bold** macros) |
| **Tags HTML/XML vs Componentes** | `#FF708D` / `#FFD166` | `#FF7096` / `#FFD866` | `#FF7085` / `#F7CA57` | Distinção nativa vs JSX/Vue/Svelte |
| **Texto comum / prosa** | `#DCE6F5` | `#E2E6F7` | `#E5DDD4` | Regular |
| **Comentários vs Doc Comments** | `#7D92B2` / `#92A9C7` | `#8693BF` / `#9AA8D4` | `#968B87` / `#ABA09C` | *Itálico* (WCAG AA!) |

---

## Cobertura poliglota completa

Suporte amplo e calibrado para **todas as principais famílias de linguagens**:

- **Web & Frontend**: JavaScript, TypeScript, JSX, TSX, HTML, XML, SVG, Vue, Svelte, Astro, CSS, SCSS, Sass, Less, Stylus, PostCSS.
- **Sistemas & Baixo Nível**: C, C++, Rust (traits, macros, lifetimes, `unsafe`), Go, Zig, Swift, Objective-C, **Assembly** (opcodes, registradores, labels, diretivas), **Shaders** (GLSL, HLSL, WGSL), **Hardware** (Verilog, SystemVerilog, VHDL) e **Smart Contracts** (Solidity, Move).
- **Enterprise, Dinâmicas & Mobile**: Java, Kotlin, Scala, C#, F#, VB, Dart/Flutter, Python (docstrings, dunder methods, decorators), Ruby, PHP, Perl, Lua, Elixir, Erlang.
- **Funcionais & Provas**: Haskell, OCaml, Clojure, Lisp, Elm, Lean.
- **Científicas, Equações & Fórmulas**: **LaTeX / TeX**, **Markdown / KaTeX / MathJax**, **Typst**, R, MATLAB, Julia, Fortran, Wolfram Language e fórmulas de planilhas (Excel).
- **Dados, Consultas & Config**: **SQL** (DDL, DML, joins, aggregates), GraphQL, Prisma, KQL, PromQL, JSON (6 níveis de chaves), YAML (âncoras e aliases), TOML, INI e `.env`.
- **Shell, DevOps & IaC**: Bash, Zsh, PowerShell, Batch, Dockerfile, Terraform/HCL, Bicep, Nix, Makefile e CMake.
- **Documentação, Diff & Logs**: Markdown (H1–H6, bold, italic, bold-italic, strikethrough, inline code, blocos cercados, equações, links, listas, blockquotes, tabelas, frontmatter), reStructuredText, AsciiDoc, Diff/Patch e Logs (`ERROR`, `WARN`, `INFO`, `DEBUG`, timestamps).

## Recursos modernos de UI do VS Code

- **Canvas contínuo sem costuras** (`editorGutter.background === editor.background`)
- **Sticky Scroll** (editor, sidebar, painel e terminal)
- **Inlay Hints** com cores semânticas para tipos e parâmetros
- **Bracket Pair Colorization & Guides** (níveis `1–6`)
- **Command Center**, **Chat / Inline Chat**, **Multi-Diff Editor**, **Merge Editor**, **Notebooks**, **Testing** e **Profiles**
- **Terminal integrado** com todas as 15 cores ANSI visíveis verificadas em WCAG 2.1 AA/AAA

## Instalação

1. Abra o **VS Code** e pressione `Ctrl+Shift+X` para abrir **Extensões**.
2. Pesquise por **Sloth Highlander Theme** (publisher `fernandoncidade1`) e clique em **Instalar**.
3. Pressione `Ctrl+K Ctrl+T` e selecione qualquer uma das **10 variantes**.

### Configurações recomendadas (`settings.json`)

```json
{
  "workbench.colorTheme": "Sloth Highlander Fusion 1 — Obsidian Spectrum",
  "editor.semanticHighlighting.enabled": true,
  "editor.bracketPairColorization.enabled": true,
  "editor.guides.bracketPairs": "active",
  "editor.guides.indentation": true,
  "editor.stickyScroll.enabled": true,
  "editor.fontLigatures": true
}
```

## Arquitetura e desenvolvimento

Compilação e testes usam **exclusivamente APIs nativas do Node.js (`>= 22`)** — zero dependências de produção.

```text
src/
  color-utils.mjs     # Ciência de cores pura (WCAG 2.1, luminância, contraste, alpha blend)
  palettes.mjs        # CLASSIC_ORIGINALS + 4 paletas Modern + 3 paletas Fusion
  schema-builder.mjs  # Gerador determinístico (UI moderna, semanticTokenColors, tokenColors poliglotas)
  build.mjs           # Compilador CLI (--check para verificação em CI)
tests/
  theme.test.mjs      # Suíte node:test (manifesto 10 temas, originais, determinismo, poliglota, WCAG, segurança)
themes/               # 3 originais preservados + 7 variantes compiladas
```

```bash
npm run build           # Compila as 7 variantes modernas e Fusion em themes/
npm run build:check     # Verifica sincronização determinística e integridade dos 3 originais
npm test                # Executa a suíte completa (manifesto, WCAG 2.1, poliglota, segurança)
npm run audit:security  # Executa npm audit --audit-level=low
npm run package:check   # Lista exatamente os arquivos incluídos no .vsix
npm run package         # Gera sloth-highlander-theme-1-0.0.4.vsix
npm run verify          # Executa build:check + test + audit:security
```

## Segurança

Consulte [SECURITY.md](SECURITY.md) para detalhes sobre arquitetura **zero-code-execution** (sem `main`/`browser`/`activationEvents`), reporte privado via GitHub Security Advisories e endurecimento da cadeia de suprimentos (`.npmrc`, `overrides`, `.vscodeignore` restritivo, GitHub Actions pinadas por SHA completo e Dependabot semanal).

## Licença

Distribuído sob a licença [MIT](LICENSE) — © Fernando Nillsson Cidade.
