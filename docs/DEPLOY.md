# Deploy — Vercel · Render · Neon

Front na **Vercel**, API no **Render**, Postgres no **Neon**. Todos em plano gratuito.

> **A ordem importa.** O front precisa da URL da API para ser construído, e a API precisa da URL
> do front para gerar os QR Codes. Seguir na sequência abaixo evita rebuild duplicado.

---

## 1. Neon (banco)

Criar o projeto e guardar **as duas** connection strings que o Neon oferece:

| String | Onde é usada |
|---|---|
| **Pooled** (tem `-pooler` no host) | `DATABASE_URL` — as consultas da aplicação |
| **Direct** (sem `-pooler`) | `DIRECT_URL` — só as migrations |

São duas porque o `prisma migrate deploy` usa *advisory locks* do Postgres, que não sobrevivem
à passagem pelo pooler. O `schema.prisma` já está preparado para as duas.

---

## 2. Render (API)

**New → Web Service**, apontando para o repositório.

| Campo | Valor |
|---|---|
| Root Directory | `api` |
| Build Command | `npm ci && npm run build && npm run deploy:migrate` |
| Start Command | `npm start` |

O `build` roda `prisma generate` antes do `tsc`, e o `deploy:migrate` aplica as migrations —
por isso as migrations entram no **build**, não no start: no plano gratuito a instância hiberna, e
colocá-las no start faria rodar a cada despertar.

### Variáveis de ambiente

| Variável | Valor |
|---|---|
| `DATABASE_URL` | string **pooled** do Neon |
| `DIRECT_URL` | string **direct** do Neon |
| `JWT_SECRET` | **gerar um novo**, nunca reaproveitar o de desenvolvimento |
| `WEB_BASE_URL` | a URL da Vercel, sem barra no final |
| `CORS_ORIGIN` | a mesma URL da Vercel |
| `TRUST_PROXY` | `1` (quantos proxies há antes da API; ver abaixo como conferir) |

> **`TRUST_PROXY` e o limite de requisições.** No Render, a API recebe os pedidos de um proxy, e
> o IP do cliente vem no cabeçalho `X-Forwarded-For`. Os limites por IP (imagem do QR, abrir e
> enviar o formulário, login; ver `docs/CONTRATO-API.md`, Convenções) dependem de ler o IP certo:
> - **sem a variável (ou baixa demais):** todo pedido parece vir do proxy, e o limite cai sobre
>   todos juntos: 10 tentativas de login a cada 15 min e 20 feedbacks a cada 10 min **para o
>   restaurante inteiro**. No log do Render aparece `ERR_ERL_UNEXPECTED_X_FORWARDED_FOR`
> - **alta demais:** a API passa a acreditar no que o próprio cliente escreve no cabeçalho, e
>   qualquer um troca de "IP" para escapar do limite
>
> O Render não documenta quantos proxies há (relatos falam em 1 e em 3). **Como conferir depois do
> deploy**, com a imagem de um QR ativo (`<api>/qrcodes/<token>/imagem?formato=svg`):
> 1. No computador, `curl -sI "<url>"` duas vezes: o `RateLimit-Remaining` cai de 59 para 58
> 2. `curl -sI -H "X-Forwarded-For: 1.2.3.4" "<url>"`: tem de **continuar caindo** (57). Se
>    voltar a 59, o valor está alto demais: o cliente escolheu o próprio IP
> 3. Gaste o limite no computador (60 pedidos) e abra a mesma URL no celular, **no 4G** (outra
>    rede). Tem de aparecer o QR. Se aparecer "Muitos downloads seguidos", o valor está baixo
>    demais: os dois aparelhos estão contando juntos
>
> Se o passo 3 falhar com `1`, tente `2` (há relatos de mais de um proxy, como uma CDN na frente
> do Render) e repita os três passos. Trocar o valor no Render reinicia a API, sem mexer no
> código. Valor que não seja número de 0 a 5 (um `true`, por exemplo) **não derruba** a API: ela
> escreve `TRUST_PROXY ignorado` no log e segue como se a variável não existisse.

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

> `PORT` não precisa ser configurada: o Render injeta a dele e o `server.ts` já lê `process.env.PORT`.

> **`WEB_BASE_URL` é a variável mais perigosa deste deploy.** Se faltar, ela cai no padrão
> `http://localhost:5173` e **todo QR Code gerado em produção aponta para localhost**. QR Code é
> impresso e colado na mesa — um QR errado não se conserta com redeploy, se conserta reimprimindo.
> É também o endereço do link "Abrir no Echo" dos avisos por e-mail.

### E-mail (opcional)

Sem estas variáveis o envio fica desligado e o resto funciona igual (o sino continua avisando).

| Variável | Valor |
|---|---|
| `RESEND_API_KEY` | chave criada em resend.com → API Keys (permissão "Sending access") |
| `EMAIL_DESTINO_TESTE` | **na entrega acadêmica:** o e-mail da sua conta no Resend |
| `EMAIL_REMETENTE` | só com domínio verificado, ex.: `Echo <avisos@seudominio.com.br>` |

> **Sem domínio próprio, o Resend só entrega para o dono da conta.** O remetente padrão
> (`onboarding@resend.dev`) recusa qualquer outro destinatário com `403`. Por isso o
> `EMAIL_DESTINO_TESTE`: com ele, **todo** e-mail vai para esse endereço, com o assunto
> `[Teste · para gerente@sinuelo.com] …` e uma faixa dizendo para quem iria. Também impede que os
> e-mails do seed (`@sinuelo.com`) recebam alguma coisa. Plano gratuito: 100 e-mails por dia.
>
> Ao ligar, a API escreve no log do Render uma linha dizendo como o e-mail está (desligado, em
> teste, ou de qual remetente), sem a chave.

> **Na entrega ao Sinuelo**, com o serviço de e-mail deles: tirar o `EMAIL_DESTINO_TESTE` e trocar
> o provedor em `api/src/email.ts` (a interface `ProvedorDeEmail` isola isso). **Atenção:** o plano
> gratuito do Render **bloqueia a saída SMTP** (portas 25, 465 e 587, desde setembro de 2025). Um
> serviço por SMTP só funciona no plano pago; por API HTTPS, como o Resend, funciona no gratuito.

### Primeiro acesso

O banco sobe vazio. Para criar restaurante, áreas, categorias e usuários, rodar o seed uma vez
apontando para o Neon (`npx prisma db seed` com a `DATABASE_URL` de produção no ambiente).

> **Troque as senhas depois.** O seed cria três usuários com a senha `echo123`, o que serve para
> desenvolvimento mas não para um sistema acessível publicamente que coleta e-mail de cliente.

---

## 3. Vercel (front)

**New Project**, importando o repositório.

| Campo | Valor |
|---|---|
| Root Directory | **`web`** |
| Framework Preset | Vite (detectado após ajustar o Root Directory) |
| Build / Output / Install | deixar no padrão |

### Variável de ambiente

| Variável | Valor |
|---|---|
| `VITE_API_URL` | `https://<sua-api>.onrender.com/api` — com `/api` no final |

> O Vite **assa** as variáveis `VITE_*` durante o build. Salvar a variável não reconstrói o site:
> é preciso **disparar um redeploy** depois de adicioná-la. Sem isso o bundle continua apontando
> para `localhost:3333` e o login parece quebrado sem motivo aparente.

### Cabeçalhos de segurança

Ficam no `web/vercel.json` e valem para todo o site: política de conteúdo (CSP), `nosniff`,
`X-Frame-Options`, `Referrer-Policy` e `Permissions-Policy`.

> **O endereço da API está escrito na CSP**, em `connect-src` (os dados) e em `img-src` (a imagem
> do QR). **Trocou a API de endereço, troque nos dois lugares** do `web/vercel.json`, além do
> `VITE_API_URL`. Se esquecer, o navegador recusa em silêncio: o login diz que não conectou e a
> tela de QR Codes fica sem imagem. O console do navegador mostra "violates the following Content
> Security Policy directive".

Para testar a CSP, a prévia da Vercel não serve: o `CORS_ORIGIN` da API só aceita o endereço de
produção, e na prévia nenhuma tela recebe dados. O teste é localmente: `npm run build` e servir o
`dist` com os mesmos cabeçalhos, com a API local no lugar da de produção.

### Deployment Protection

Projeto novo na Vercel vem com **Vercel Authentication** ligada, o que redireciona todo visitante
para a tela de login da Vercel. Precisa ser **desligada em Production** (Settings → Deployment
Protection), senão o cliente escaneia o QR da mesa e cai num login que não é dele.

Os *previews* podem continuar protegidos sem prejuízo.

---

## Conferir depois de subir

1. `GET https://<api>.onrender.com/api/health` responde `{"status":"ok"}`
2. A home da Vercel abre
3. `/feedback?t=MESA12` abre o formulário **e carrega as categorias** (isso prova que o front alcança a API)
4. Login da gestão funciona
5. Gerar um QR em `/qr-generator` e conferir que a URL exibida aponta para o domínio da Vercel — **não** para localhost
6. Endereço inexistente mostra "Página não encontrada", não tela em branco
7. A tela de QR Codes mostra as imagens, e o console do navegador não acusa bloqueio da CSP

---

## Limitação conhecida: hibernação

O plano gratuito do Render hiberna a instância após um período sem acesso, e o primeiro
acesso seguinte leva dezenas de segundos. Para este produto isso pesa mais que o normal: o cliente
está sentado à mesa com o celular na mão. Dá para mitigar mantendo a instância acordada com um
ping periódico, ao custo de consumir a cota mensal gratuita — decisão a tomar antes de usar em
atendimento real.
