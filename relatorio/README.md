# Relatório Final — PAC Extensionista (projeto Echo)

Projeto LaTeX do Relatório Final do PAC Extensionista. Centro Universitário
Católica de Santa Catarina, Joinville, curso de Engenharia de Software, 2026.

Estado atual: **compila sem erro, 32 páginas**.

---

## Como compilar

Em PowerShell, com o MiKTeX no PATH:

```powershell
latexmk -lualatex -interaction=nonstopmode main.tex
```

Em shell bash, exporte o PATH antes:

```bash
export PATH="$PATH:/c/Users/viche/AppData/Local/Programs/MiKTeX/miktex/bin/x64"
latexmk -lualatex -interaction=nonstopmode main.tex
```

Para limpar os arquivos auxiliares: `latexmk -c` (ou `latexmk -C` para apagar
também o PDF).

### Motor que ficou valendo: **LuaLaTeX**

O relatório é compilado com **LuaLaTeX + fontspec + Arial real**. A Arial está
instalada no Windows e o `fontspec` a carrega direto de `C:/Windows/Fonts/arial.ttf`,
o que elimina qualquer discussão sobre a fonte não ser a exigida pela NBR 14724.

Existe um caminho alternativo, testado e funcional, com **pdfLaTeX + TeX Gyre
Heros** (Helvetica estendida, métrica praticamente idêntica à Arial):

```bash
latexmk -pdf -interaction=nonstopmode main.tex
```

A troca é automática: o `pac-catolicasc.sty` detecta o motor com o pacote
`iftex` e escolhe a fonte sozinho. **Uma diferença visível:** no caminho
alternativo os marcadores de pendência saem em negrito colorido, sem o fundo
amarelo, porque o destaque com fundo que atravessa quebra de linha depende do
pacote `lua-ul`, exclusivo do LuaLaTeX. Entregue o PDF gerado com LuaLaTeX.

---

## Organização dos arquivos

```
relatorio/
├─ main.tex                 # monta o documento e define os dados do trabalho
├─ pac-catolicasc.sty       # TODA a formatação vive aqui
├─ README.md                # este arquivo
├─ figuras/
│  └─ logo-catolica.png     # logotipo da capa
└─ secoes/
   ├─ 01-introducao.tex
   ├─ 02-publico-beneficiado.tex
   ├─ 03-objetivos.tex
   ├─ 04-atividades-realizadas.tex
   ├─ 05-avaliacao-publico.tex
   ├─ 06-consideracoes-finais.tex
   ├─ 07-engajamento-colegas.tex
   ├─ 08-referencias.tex
   ├─ 09-apendices.tex
   └─ 10-anexos.tex
```

Os arquivos em `secoes/` contêm **apenas texto**. Nenhum comando de formatação
deve ser escrito ali: se algo precisa mudar de aparência, muda no
`pac-catolicasc.sty`.

### O que mudar e onde

| Para mudar | Edite |
|---|---|
| Data da entrega | `main.tex`, comando `\datadaentrega` (um único lugar) |
| Nomes da equipe | `main.tex`, comando `\integrantes` |
| Logotipo | substitua `figuras/logo-catolica.png`; para o tamanho, a largura em `\logoinstitucional` no `.sty` |
| Margens, fonte, espaçamento, títulos | `pac-catolicasc.sty` |
| Remover apêndices ou anexos | comente a linha `\input{...}` correspondente em `main.tex` |

### Comandos próprios disponíveis

| Comando | Para que serve |
|---|---|
| `\pendente{texto}` | marcador inline, fundo amarelo, para o que depende da equipe |
| `\begin{blocopendente}...\end{blocopendente}` | marcador de bloco, para parágrafo inteiro que ainda não existe |
| `\figurapendente{título}{o que a figura deve mostrar}` | reserva o lugar de uma ilustração |
| `\begin{citacao}...\end{citacao}` | citação direta longa: recuo 4 cm, 10 pt, espaço simples, sem aspas |
| `\fonteilust{...}` | fonte da ilustração, logo abaixo dela |
| `\notailust{...}` | nota da ilustração, depois da fonte |
| `\begin{quadro}...\end{quadro}` | quadro (dado textual, bordas fechadas), com `\caption` acima |
| `\corpoquadro` | põe o conteúdo do quadro em 10 pt com espaço simples |
| `\secaosemnumero{TÍTULO}` | seção sem indicativo numérico, centralizada e listada no sumário |
| `\etal`, `\apud` | expressões latinas em itálico, como pede a NBR 10520:2023 |

---

## Formatação implementada

Verificado no PDF gerado, não apenas no código:

- A4 (210 × 297 mm), impressão só no anverso.
- Margens: esquerda 3 cm, superior 3 cm, direita 2 cm, inferior 2 cm — medido 29,9 mm à esquerda.
- Arial 12 no corpo; 10 pt em citações longas, notas, legendas, quadros e paginação.
- Entrelinhas 1,5 no corpo; simples nas referências, nos quadros, nas citações longas e na natureza do trabalho.
- Recuo de parágrafo 1,25 cm, inclusive no primeiro parágrafo de cada seção.
- Zero espaço extra entre parágrafos.
- Cada seção primária começa em folha nova.
- Numeração arábica no canto superior direito, com a linha de base a **20,0 mm do topo** e a **20,0 mm da direita** — medido no PDF.
- Capa não contada; contagem começa na ficha de aprovação; impressão da numeração começa na primeira folha da introdução, que saiu como folha 4.
- Indicativos de seção sem ponto depois do número.
- Títulos: primária em maiúsculas e negrito; secundária em maiúsculas sem negrito; sem indicativo (apêndices e anexos) em maiúsculas, negrito e centralizado.
- Sumário com entradas numeradas, subseções recuadas, linha pontilhada e número de folha à direita.
- Referências em ordem alfabética, espaço simples, alinhadas à esquerda, dois "enter" entre elas.
- Nenhuma caixa estourada (`Overfull hbox`) no documento.

---

## Decisões de norma tomadas durante a redação

Estas decisões estavam abertas na pesquisa de normas e foram fechadas aqui.
Se o professor discordar de alguma, a correção é pontual.

1. **"8 REFERÊNCIAS" é seção numerada.** A ABNT trata Referências como
   elemento pós-textual sem indicativo numérico; o modelo da disciplina numera.
   Seguiu-se o modelo, porque é por ele que o trabalho é corrigido.
2. **Dois "enter" entre referências**, como pede o modelo, e não o espaço
   simples único da ABNT. Mesmo motivo.
3. **Edições vigentes das normas** nas referências: NBR 14724:2024,
   NBR 6023:2025, NBR 10520:2023. Citar a NBR 14724:2011 em 2026 seria citar
   norma cancelada. **Confirme com o professor** se ele espera as edições antigas.
4. **Sistema de chamada autor-data**, não numérico.
5. **Referências escritas à mão**, em ambiente próprio, sem BibTeX. É o que
   permite controlar o "dois enter" exigido pelo modelo.
6. **Ordenação das três normas da ABNT por número** (6023, 10520, 14724) e não
   por ordem alfabética da string ("NBR 10520" viria antes de "NBR 6023"). A
   ordenação numérica é a prática dos manuais e lê melhor.
7. **OWASP Top 10 na edição de 2021**, com ressalva explícita no texto de que
   essa era a edição vigente quando o projeto foi concebido, citada pela URL
   versionada. O OWASP já publicou a edição de 2025.
8. **O mapeamento OWASP A01–A10 é declarado no texto como interpretação dos
   autores.** O repositório do projeto adota as diretrizes, mas não produziu
   mapeamento categoria por categoria; apresentá-lo como se fosse documentação
   do projeto seria impreciso.
9. **O dado "96% dos clientes insatisfeitos não voltam" não entrou.** Não tem
   fonte primária rastreável. Foi substituído por Stephens (2006), Voorhees,
   Brady e Horowitz (2006), XM Institute (2024), Reichheld e Sasser (1990) e
   CCMC/CSL (2020) — todas verificadas. **Vale corrigir também o README da raiz
   do projeto**, que ainda carrega o número.
10. **Objetivos reconstruídos a partir do que foi entregue**, e não da intenção
    inicial. O objetivo específico (c) ficou como "verificação de qualidade,
    segurança e proteção de dados", em vez de "avaliar com o público", porque a
    operação no salão do Sinuelo não se confirmou. Isso mantém a seção 4 honesta
    e deixa a seção 5 livre para relatar o que houve de fato.
11. **A seção 7 usa subseções (7.1 a 7.4), uma por projeto.** O modelo pede um
    parágrafo por projeto, e cada subseção tem exatamente um. As subseções
    existem para o professor ver a correspondência de imediato. Se preferir
    quatro parágrafos corridos, basta apagar as quatro linhas `\subsection`.
12. **Seis integrantes em ordem alfabética pelo primeiro nome**, na capa e na
    ficha, como no README do projeto.
13. **Só a linha de assinatura do professor** na ficha de aprovação, como no
    modelo. Não foram criadas linhas para os acadêmicos.
14. **A divisão do trabalho é descrita por função, não por volume de commits.**
    Decisão confirmada com a equipe.

### Referências que ficaram de fora, de propósito

Parasuraman, Zeithaml e Berry (1988) e Kotler e Keller (2019) foram descartadas:
a existência das obras se confirma, mas a paginação de uma e o ano da outra
divergiram entre as fontes consultadas. Beck *et al.* (2001) e Schwaber e
Sutherland (2020) também ficaram fora, porque a equipe não adotou método ágil
nomeado e citá-los sugeriria o contrário.

---

## PENDÊNCIAS — o que falta preencher

São **41 marcadores** no PDF, todos visíveis: 23 marcadores inline
(`\pendente`), 14 blocos (`blocopendente`) e 4 reservas de figura
(`\figurapendente`). Depois de preencher cada um, apague o comando
`\pendente{...}` ou o bloco `blocopendente` correspondente. Para conferir se
sobrou algum:

```bash
grep -rn "pendente" secoes/
```

### Bloqueantes — sem elas o relatório não fecha

| # | Onde | O que falta |
|---|---|---|
| 1 | 5.1 | O instrumento da avaliação pelo público: houve ficha? Quantas questões, de que tipo, aplicada quando e a quem, quantos responderam. Se não houve ficha, o que houve no lugar. |
| 2 | 5.1 | Data e formato da aplicação (presencial, remoto, por escrito) e quem conduziu a coleta. |
| 3 | 5.2 | Os resultados da coleta, com o número de respondentes declarado. Se não houve coleta formal, declarar a limitação com todas as palavras. |
| 4 | 5.3 | As percepções do público sobre o significado social e educativo, com falas registradas se houver. |
| 5 | 6 | Questão 1 — o objetivo geral foi alcançado? Quais resultados junto ao público? |
| 6 | 6 | Questão 2 — pontos fortes e pontos frágeis. O modelo pede os dois. |
| 7 | 6 | Questão 3 — como corrigir os pontos frágeis, ponto a ponto. |
| 8 | 6 | Questão 4 — principais aprendizados e dificuldades. |
| 9 | 6 | Questão 5 — como foi o PAC enquanto equipe. |
| 10 | 7.1 a 7.4 | A impressão de cada uma das quatro apresentações ao vivo (UniCatólica, Torque Gestão, Studio Keer, AutOS). O conteúdo técnico já está escrito; falta o que só quem assistiu viu. O modelo avisa que resposta genérica não é aceita. |

> **Observação sobre a seção 6:** os rótulos em negrito "Questão 1" a
> "Questão 5" existem só para orientar. **Apague-os depois de escrever**: o
> modelo pede cinco parágrafos corridos, sem subtítulos.

### Sobre o parceiro

| # | Onde | O que falta |
|---|---|---|
| 11 | 1 | A dor que a própria gerência do Sinuelo descreveu na primeira conversa, com as palavras dela. |
| 12 | 2 | Caracterização do Sinuelo: razão social, nome fantasia, porte, número de funcionários, tipo de serviço, fluxo de clientes por dia, perfil do público. |
| 13 | 2 | Endereço, bairro e caracterização do entorno. |
| 14 | 2 | Como o público foi acessado: quem fez o contato, quando, quantas visitas, quantas pessoas do restaurante participaram, se há registro; e o nome e o cargo de quem acompanhou o projeto. |
| 15 | 2 | Nível de maturidade digital da gestão antes do projeto. |
| 16 | 2 | Se a plataforma passou a ser usada no salão: desde quando, quantos QR Codes, quantos dias, quantas avaliações reais. |
| 17 | 4.1 | As reuniões de levantamento: quantas, datas, participantes de cada lado, o que foi perguntado, como foi registrado. |
| 18 | 4.1 | Se a troca da identidade visual do Sinuelo pela identidade do Echo foi comunicada e aceita. É o único pedido em que a equipe decidiu contra o cliente. |

### Sobre o projeto e a equipe

| # | Onde | O que falta |
|---|---|---|
| 19 | 3.2 | Conferir os três objetivos específicos contra o documento de proposta entregue no início do PAC, se ele existir. |
| 20 | 4.2 | Qual integrante assumiu cada função (interface de programação, interface de usuário, banco, documentação, relacionamento com o cliente, verificação e validação, apresentações) e quem é a pessoa citada na documentação do modelo de dados como parte do time de banco e que não consta da lista de integrantes. |
| 21 | 4.3 | Se existe plano de testes formal fora do repositório e se houve teste de aceitação com a gerência. |
| 22 | 4.3 | Estado dos itens de segurança na data da entrega: senhas padrão trocadas em produção? Cabeçalhos de segurança da interface configurados? Dependência de roteamento atualizada? Verificação final de confiança em intermediário feita? Dados de demonstração limpos? |
| 39 | 4.2 | O ritmo de trabalho que o repositório não registra: frequência das reuniões da equipe, distribuição das tarefas e apresentações intermediárias ao orientador. |
| 40 | 4.3 | O endereço público da API no Render e o nome do projeto no Neon, e se a rota de verificação de saúde responde na data da entrega. Nenhum dos dois está nos arquivos do projeto. |
| 41 | 4.3 | Quais prazos de retenção o ambiente publicado usa hoje e se foram validados com a gerência ou com o jurídico do restaurante. |

### Figuras a inserir

| # | Onde | Figura |
|---|---|---|
| 23 | 4.1 | Figura 1 — fluxo do cliente no protótipo validado, em largura de celular (375 px). |
| 24 | 4.1 | Figura 2 — painel do gerente, com os gráficos de nota por categoria. |
| 25 | 4.2 | Figura 3 — arquitetura da plataforma (navegador, Vercel, Render, Neon, serviço de e-mail). |
| 26 | 4.2 | Figura 4 — modelo entidade-relacionamento atualizado. O diagrama versionado no projeto está desatualizado: falta resposta, resposta pronta e configuração. |

Salve os arquivos em `figuras/` e troque `\figurapendente{...}{...}` por:

```latex
\begin{figure}[H]
\caption{Fluxo do cliente no protótipo validado}
\centering
\includegraphics[width=0.8\linewidth]{nome-do-arquivo}
\fonteilust{Elaborado pelos autores.}
\end{figure}
```

### Apêndices e anexos

| # | Onde | O que falta |
|---|---|---|
| 27 | Apêndice A | O instrumento de avaliação aplicado ao público, na íntegra. |
| 28 | Apêndice B | Roteiro das reuniões com o Sinuelo, com datas. |
| 29 | Apêndice C | Diagrama entidade-relacionamento atualizado. |
| 30 | Apêndice D | Contrato da interface de programação, consolidado ou em quadro resumo. |
| 31 | Apêndice E | Capturas de tela da plataforma em produção. |
| 32 | Anexo A | Autorização, carta de anuência ou termo de parceria do Sinuelo. |
| 33 | Anexo B | Material institucional fornecido pelo restaurante. |

Se um apêndice ou anexo não tiver conteúdo, **apague-o**. O modelo permite
excluir essas folhas, e apêndice vazio pesa contra.

### Verificações e dados da capa

| # | Onde | O que falta |
|---|---|---|
| 34 | capa e ficha | A data exata da entrega, em `\datadaentrega` no `main.tex`. Hoje está como `XX de XXXXXXXX de 2026`. |
| 35 | 1 | Abrir a página da POF 2017-2018 no navegador e conferir o percentual de 32,8%. A página do IBGE bloqueou a consulta automatizada. |
| 36 | ficha | Confirmar com o professor se a ficha de aprovação precisa ser assinada e digitalizada ou se entra em branco no PDF. |
| 37 | geral | Pedir ao professor, ou à biblioteca de Joinville (`biblio.joi@catolicasc.org.br`), o Manual de Normatização da Católica SC. Ele não foi localizado publicamente. Se existir, ele se sobrepõe às convenções adotadas aqui. |
| 38 | geral | Confirmar com o professor se ele espera as edições vigentes das normas ABNT (2024/2025/2023) ou as antigas (2011/2018/2002). |

---

## Revisão de 26/11/2026 — o que foi corrigido depois da redação

Passagem de revisão sobre fatos, citações, normas e escrita. O que mudou:

**Fatos** (conferidos um a um contra o levantamento do repositório):

1. **Telas.** A seção 4.2 dizia "13 de gestão e 4 públicas"; a contagem do
   projeto é **12 de gestão e 5 públicas** (incluída a página de erro), com o
   total de 17 inalterado.
2. **Pedidos da validação.** O texto falava em "seis pedidos" e o quadro lista
   **sete** (o de notificações para a gestão vem do roteiro, não da lista do
   README). Corrigido para sete, com a conta 5 + 1 + 1 fechando.
3. **Endereço da API.** O relatório trazia uma URL do Render que **não existe em
   nenhum arquivo do projeto** — a documentação de publicação usa só
   marcadores. A URL saiu e virou marcador de pendência. A URL da interface de
   usuário (`echo-ten-pied.vercel.app`) ficou: essa está registrada.
4. **Verificação de saúde.** Saiu a afirmação de que a rota "responde com
   situação normal e identificação do serviço", que supõe uma consulta ao
   ambiente publicado. O texto agora diz apenas que a rota existe, e a
   conferência virou pendência.
5. **Prazos de retenção em produção.** Saiu a frase que afirmava que o ambiente
   publicado opera "com um ano" para nome, e-mail, resposta e comentário. Ficou
   o padrão do sistema (90/365/90), que é o que o projeto registra, mais uma
   pendência para a configuração real e para a validação jurídica.
6. **Limites de requisição.** A lista de sete limites tinha oito itens (o
   *login* aparecia duas vezes e o teto de e-mails entrava "além" da
   conta). Reescrita para fechar em sete.
7. **Marcos.** O PR \#38 (página de privacidade) estava na faixa de 15 a 23/10;
   ele é de 25/10. As duas linhas do quadro foram ajustadas.
8. **Categorias avaliáveis.** A seção 2 afirmava que higiene, atendimento e
   alimento foram "o que a gerência indicou como prioridade". O projeto registra
   as três categorias, não a origem da escolha; a atribuição saiu.
9. **Método de trabalho.** Saíram as afirmações de que o ciclo "mostrar ao
   cliente" se repetiu do começo ao fim, de que as reuniões com o orientador
   funcionaram como segunda frente de validação e de que nenhuma funcionalidade
   foi construída sobre suposição não confirmada. Nada disso está registrado —
   há uma única validação datada, em junho de 2026. O trecho ficou com o que o
   versionamento sustenta e ganhou marcador de pendência.
10. **Localização.** "Litoral norte de Santa Catarina" virou "norte de Santa
    Catarina": o projeto registra apenas a cidade.

**Normas:**

11. Título, conteúdo e fonte de quadros e figuras estavam em **10,95 pt**
    (`\small` numa classe de 12 pt). Passaram a 10 pt exatos, como pede a
    NBR 14724. Hoje o PDF inteiro usa só dois corpos: 12 e 10.
12. O título da capa estava em 14,4 pt (`\large`). Voltou para 12 pt, em
    negrito — o destaque é o negrito, não o tamanho.
13. `secnumdepth` fixado em 3, para que uma eventual seção terciária (4.1.1)
    receba indicativo numérico. A classe `report` numera só até a secundária.

**Escrita:**

14. **Terminologia.** "Interface de programação" aparecia 19 vezes na seção 4.
    O termo é apresentado uma vez, como "interface de programação de aplicações
    (API)", e passa a **API** daí em diante; "*pull request*" é
    apresentado e passa a **PR**. As ocorrências soltas de "front" foram
    trocadas por "interface de usuário", que é o termo usado no resto do texto.
15. **Termos estrangeiros** em itálico, como pede a NBR 14724:
    *commits*, *sprints*, *endpoints*. "Off-white" virou
    "branco-gelo"; "elicitação" virou "levantamento de requisitos".
16. **Parágrafos longos** divididos na introdução, na seção 2 e na seção 4, para
    chegar perto das 3 a 4 linhas que o modelo pede. A seção 7 mantém um
    parágrafo por projeto, como o modelo exige.
17. Frases que anunciavam sem entregar ("o público beneficiado se encontrava no
    estágio a seguir") e juízos que pertencem à seção 6 ("a troca valeu a pena")
    foram removidos.
18. Dois marcadores pediam a mesma informação em seções diferentes (datas e
    participantes das reuniões, em 2 e em 4.1). O de 4.1 passou a pedir só o
    conteúdo das reuniões e remete à seção 2.

Não foi encontrada nenhuma menção ao dado de "96%" no texto do relatório — só um
comentário no código-fonte da seção 1 registrando que ele foi descartado, o que
não aparece no PDF.

---

## Checklist antes de entregar

- [ ] Todos os 41 marcadores preenchidos e os comandos `\pendente` apagados
- [ ] Rótulos "Questão 1" a "Questão 5" da seção 6 apagados
- [ ] As quatro figuras inseridas
- [ ] Apêndices e anexos sem conteúdo removidos
- [ ] Data da entrega preenchida no `main.tex`
- [ ] Toda obra citada no texto está na seção 8, e vice-versa
- [ ] Compilado duas ou três vezes, para o sumário refletir a paginação final
- [ ] PDF gerado com **LuaLaTeX**
