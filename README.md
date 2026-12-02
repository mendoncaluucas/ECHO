# Echo

> Transformamos silêncio em dado acionável.

**Echo** é uma plataforma web de coleta de feedback via **QR Code** para restaurantes de alto fluxo. O cliente avalia a experiência direto da mesa — sem app e sem cadastro — e a gestão recebe as manifestações organizadas, com aviso na hora e prontas para virar decisão.

Projeto desenvolvido no **PAC** do curso de Engenharia de Software do Centro Universitário Católica de Santa Catarina (Joinville), com estudo de caso no **Restaurante Sinuelo** (Araquari–SC).

**No ar:** [echo-ten-pied.vercel.app](https://echo-ten-pied.vercel.app)

---

## O problema

Em restaurantes de alto fluxo, boa parte do feedback dos clientes se dissipa antes de chegar à gestão: até dois terços dos clientes insatisfeitos não comunicam o problema à empresa e simplesmente vão consumir em outro lugar (Stephens, 2006). Os canais tradicionais falham:

- **Caixinha de sugestões** — ignorada e raramente lida.
- **Formulário em papel** — some, atrasa e ninguém tabula.
- **Avaliação pública** — chega tarde, exposta e mancha a reputação.
- **Pergunta do garçom** — constrangedora e enviesada.

Resultado: a gestão decide no escuro, sem dado confiável e em tempo hábil de agir.

## A solução

| Recurso | Descrição |
|---|---|
| **QR Code na mesa** | Acesso pelo celular, sem app e sem cadastro. |
| **Avaliação por categoria** | Higiene, Atendimento e Alimento em menos de 2 minutos. |
| **Anônimo por padrão** | Nome e e-mail só de quem pede resposta; LGPD desde a concepção. |
| **Aviso na hora** | A equipe é avisada no sistema e, se quiser, por e-mail. |

## Perfis de acesso

- **Cliente** — QR Code → avaliação por categoria → confirmação. Sem login.
- **Coordenador** — fila de ocorrências, tratativa com status, notificações e resposta ao cliente por e-mail.
- **Gerente** — o do coordenador, mais painel de indicadores, relatórios mês a mês e exportação em CSV e PDF.
- **Administrador** — tudo, mais usuários, áreas, QR Codes, respostas prontas, prazos de retenção (LGPD) e log de atividades.

## Estrutura do projeto

```
ECHO/
├─ api/    # API REST — Node.js, Express, Prisma e PostgreSQL
├─ web/    # Interface — React, Vite e TypeScript
└─ docs/   # Contrato da API, modelo de dados, publicação e plano do projeto
```

## Tecnologias

- **Interface (`web/`):** React 18, Vite 6 e TypeScript; Tailwind CSS 4 e componentes shadcn/ui (Radix UI); React Router e Recharts.
- **API (`api/`):** Node.js 22, Express, Prisma e PostgreSQL; login com JWT, senhas com bcrypt e controle de acesso por papel, conferido no banco a cada requisição.
- **Publicação:** interface na Vercel, API no Render, banco no Neon e e-mails pelo Resend.
- **Qualidade:** testes automatizados na API (contra PostgreSQL real) e na interface, rodando no GitHub Actions a cada pull request.
- **Segurança e LGPD:** orientadas pelo **OWASP Top 10 (2021)** e pela **LGPD** — limites de requisição, cabeçalhos de segurança na API e no site, sessões encerradas na troca de senha, anonimato por padrão, retenção automática dos dados do cliente e atendimento ao pedido do titular.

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

> As contas criadas pelo seed servem só para desenvolvimento local. Publicar em produção (Vercel · Render · Neon): [`docs/DEPLOY.md`](docs/DEPLOY.md).

## Status

**Publicado e funcionando de ponta a ponta** — protótipo validado com o Restaurante Sinuelo em junho de 2026 e plataforma implementada de agosto a novembro de 2026. Falta a operação no salão: QR Codes afixados nas mesas e avaliações de clientes reais.

## Roadmap

- [x] API, banco de dados e integração com a interface
- [x] Fluxo do cliente: QR Code → avaliação → confirmação, ponta a ponta
- [x] Login e perfis de acesso (JWT + controle por papel)
- [x] Painéis de Coordenador, Gerente e Administrador com dados reais
- [x] Pedidos da validação: avaliação por várias categorias, retorno ao cliente por e-mail, respostas prontas, notificações e relatórios ampliados
- [x] LGPD: retenção automática, página de privacidade e pedido do titular
- [x] Plano de segurança: limites, cabeçalhos e sessões
- [ ] Entrega ao Sinuelo: dados reais, QR Codes impressos, e-mail do próprio restaurante e prazos de retenção validados com eles
- [ ] Vários setores por usuário

O plano detalhado está em [`docs/ROADMAP.md`](docs/ROADMAP.md) e [`docs/PROXIMOS-PASSOS.md`](docs/PROXIMOS-PASSOS.md).

## Equipe

- Henrique Cordeiro de Oliveira
- Lucas Rogério Mendonça
- Nicholas Scoz dos Santos
- Victor Henrique Kunz
- Vinicius Steuernagel

---

<p align="center"><em>“Transformamos silêncio em dado acionável, e clientes insatisfeitos em clientes que voltam.”</em></p>
