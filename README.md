# Echo

[![CI](https://github.com/mendoncaluucas/ECHO/actions/workflows/ci.yml/badge.svg)](https://github.com/mendoncaluucas/ECHO/actions/workflows/ci.yml)

> Transformamos silêncio em dado acionável.

**Echo** é uma plataforma web de coleta de feedback via **QR Code** para restaurantes de alto fluxo. O cliente avalia a experiência direto da mesa — sem app e sem cadastro — e a gestão recebe as manifestações organizadas, em tempo real e prontas para virar decisão.

Projeto desenvolvido no **PAC** do curso de Engenharia de Software do Centro Universitário Católica de Santa Catarina (Joinville), com estudo de caso no **Restaurante Sinuelo** (Araquari–SC).

🔗 **No ar:** https://echo-ten-pied.vercel.app

---

## O problema

Em restaurantes de alto fluxo, boa parte do feedback dos clientes se dissipa antes de chegar à gestão. A maioria dos clientes insatisfeitos simplesmente não volta — e nunca diz o porquê. Os canais tradicionais falham:

- **Caixinha de sugestões** — ignorada e raramente lida.
- **Formulário em papel** — some, atrasa e ninguém tabula.
- **Avaliação pública** — chega tarde, exposta e mancha a reputação.
- **Pergunta do garçom** — constrangedora e enviesada.

Resultado: a gestão decide no escuro, sem dado confiável e em tempo hábil de agir.

## A solução

| Recurso | Descrição |
|---|---|
| **QR Code na mesa** | Acesso mobile-first, sem app e sem cadastro. |
| **Avaliação por categoria** | Higiene, Atendimento e Alimento em menos de 2 minutos. |
| **Anônimo e em conformidade** | Anonimato opcional e LGPD desde a concepção. |
| **Feedback instantâneo** | Chega privado e estruturado, antes do cliente ir embora. |

## Perfis de acesso

- **Cliente** — QR Code → formulário por categoria → confirmação.
- **Coordenador** — painel de ocorrências, status e notificações com contador no sino.
- **Gerente** — dashboard com KPIs, gráficos por setor e exportação em CSV e PDF (pela impressão do navegador).
- **Administrador** — usuários, QR Codes por área, auditoria e conformidade LGPD.

## Estrutura do projeto

```
ECHO/
├─ api/        # Backend — Node.js + Express + Prisma + PostgreSQL
├─ web/        # Frontend — React + Vite + TypeScript
└─ docs/       # Contrato da API, modelo de dados, deploy e roadmap
```

## Tecnologias

**API (`api/`)**

- **Node.js 22** + **Express 4** + **TypeScript**
- **Prisma 5** sobre **PostgreSQL 16**, com 15 migrations
- **JWT** para sessão e **RBAC** por papel; `helmet` nos cabeçalhos e `express-rate-limit` nos endpoints públicos
- **Vitest** + **supertest**: 380 testes de integração contra banco real

**Front (`web/`)**

- **React 18** + **Vite 6** + **TypeScript**
- **Tailwind CSS 4** e componentes **shadcn/ui** (Radix UI)
- **React Router** para navegação e **Recharts** para os indicadores
- **Vitest** + **Testing Library** em jsdom: 163 testes de componente

**Segurança e conformidade** — autenticação por tokens (JWT), controle de acesso por papéis (RBAC), limites de requisição por IP, log de auditoria, política de retenção de dados e página de privacidade, orientadas pelo **OWASP Top 10 (2021)** e pela **LGPD**.

## Como rodar

O projeto tem duas partes, cada uma com o seu guia:

| Parte | Guia | Observação |
|---|---|---|
| **API** (`api/`) | [`api/README.md`](api/README.md) | Precisa de Docker e de um `.env` — a lista de variáveis está lá |
| **Front** (`web/`) | [`web/README.md`](web/README.md) | Sobe em `http://localhost:5173` |

Comece pela API: o front depende dela para login, ocorrências e dashboard.

```bash
cd api
npm install
cp .env.example .env    # PowerShell: Copy-Item .env.example .env
npm run db:up
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

> Publicar em produção (Vercel · Render · Neon): [`docs/DEPLOY.md`](docs/DEPLOY.md).

## Status

✅ **Sistema funcional e publicado.** As 12 telas da gestão conversam com a API; nenhuma é mock. 13 grupos de endpoints, 543 casos de teste automatizados, CI verde em todo PR, deploy em Vercel + Render + Neon.

> O ambiente publicado é a **vitrine da apresentação**, com dados de demonstração. Antes do uso real pelo Sinuelo faltam: trocar as senhas do seed, limpar os dados de demonstração, migrar o e-mail para o provedor do restaurante e validar os prazos de retenção. Ver [`docs/PROXIMOS-PASSOS.md`](docs/PROXIMOS-PASSOS.md).

## Entregas do PAC VI

- [x] **Backend, versionamento e integração com o front** — Express + Prisma, 15 migrations, CI no GitHub Actions (PRs #1–#13)
- [x] **Plano de testes** — 380 testes de integração na API e 163 de componente no front
- [x] **Fluxo do cliente ponta a ponta** — QR Code → formulário por categoria → confirmação
- [x] **Autenticação e perfis de acesso** — JWT + RBAC, sessão com tempo configurável, troca de senha derrubando as outras sessões
- [x] **Painéis com dados reais** — Coordenador, Gerente e Administrador; nenhuma tela mock
- [x] **Ajustes da validação com o Sinuelo** — identidade visual, múltiplas categorias, retorno ao cliente por e-mail, respostas prontas, relatórios históricos e setor por usuário
- [x] **Conformidade LGPD** — retenção com rotina diária, página de privacidade e atendimento a pedido do titular
- [x] **Endurecimento de segurança** — limites por IP, cabeçalhos de segurança e invalidação de sessão

45 PRs, todos com CI verde. O protótipo de alta fidelidade que deu origem à interface foi validado com o Restaurante Sinuelo em junho/2026, e cada ajuste pedido por eles virou entrega acima.

## Licença

Distribuído sob a licença do arquivo [`LICENSE`](LICENSE).

## Equipe

- Alisson Gabriel Anderle
- Henrique Cordeiro de Oliveira
- Lucas Rogério Mendonça
- Nicholas Scoz dos Santos
- Victor Henrique Kunz
- Vinicius Steuernagel

---

<p align="center"><em>“Transformamos silêncio em dado acionável, e clientes insatisfeitos em clientes que voltam.”</em></p>
