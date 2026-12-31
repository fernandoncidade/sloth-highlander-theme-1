# Política de Segurança

## Versões suportadas

Apenas a versão mais recente publicada desta extensão recebe correções de segurança e atualizações de dependências de desenvolvimento.

| Versão | Suportada |
|---|---|
| `main` / `0.0.x` (mais recente) | Sim |
| Versões anteriores | Não |

## Como reportar uma vulnerabilidade

Por favor, **não** abra issues públicas para vulnerabilidades de segurança.

Utilize o recurso privado de reporte de vulnerabilidades do GitHub:
- **GitHub Security Advisories**: acesse a aba **Security → Advisories → Report a vulnerability** no repositório [fernandoncidade/sloth-highlander-theme-1](https://github.com/fernandoncidade/sloth-highlander-theme-1/security/advisories).

Inclua, quando possível:
1. Descrição clara do problema e do impacto potencial.
2. Passos mínimos para reprodução.
3. Versão afetada (ou hash do commit).

## Arquitetura de execução zero (Zero-Code-Execution)

Esta extensão é **estritamente declarativa**:
- Não define `main`, `browser` nem `activationEvents` no `package.json`.
- Não executa código JavaScript no processo do VS Code (extension host) nem em webviews.
- Não possui dependências de produção (`dependencies` vazio).
- Apenas `@vscode/vsce` está listado em `devDependencies` para validação e empacotamento `.vsix`.

## Endurecimento da cadeia de suprimentos (Supply Chain Hardening)

- **`.npmrc` endurecido**: `ignore-scripts=true` (bloqueia execução arbitrária de scripts de ciclo de vida durante instalações) e `audit=true`.
- **Overrides de segurança**: `overrides.minimatch` força versão corrigida em toda a árvore transitiva.
- **Compilador e testes nativos**: `src/` e `tests/` usam exclusivamente APIs nativas do Node.js (`>= 22`), evitando novas dependências externas.
- **`.vscodeignore` restritivo**: impede que arquivos de desenvolvimento, metadados de IDE, arquivos `.vsix`, `package-lock.json` e documentos privados sejam incluídos no pacote publicado.
- **GitHub Actions endurecido**: permissões mínimas (`contents: read`), `persist-credentials: false`, actions pinadas por commit SHA completo, auditoria `npm audit --audit-level=low` e `dependency-review-action` em pull requests.
- **Dependabot**: monitoramento semanal para `npm` e `github-actions` com agrupamento de atualizações `minor`/`patch`.
