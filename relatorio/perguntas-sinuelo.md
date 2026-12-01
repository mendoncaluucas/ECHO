# Perguntas para fechar o Relatório Final — parte do Restaurante Sinuelo

Lucas, o relatório final do PAC está escrito e compilando, mas há um bloco de informação
que só quem teve contato direto com o Sinuelo consegue responder. Nada disso está no
repositório, e a gente não pode inventar — resultado de pesquisa com o público inventado
é falta grave.

São 6 blocos. Os blocos 4 e 5 são os mais importantes: a seção "Avaliação do projeto pelo
público beneficiado" e o termo de anuência são o que diferencia um relatório de **extensão**
de um relatório de software. Sem eles o teto da nota cai, por mais bem feita que esteja a
parte técnica.

Responde do jeito que for mais fácil — tópico, áudio transcrito, o que der. Quanto mais
concreto (data, nome, número), melhor.

---

## 1. O estabelecimento

Isso vai na seção 2, que é um capítulo inteiro sobre o público beneficiado.

1. **Nome correto.** É "Restaurante Sinuelo" ou "Posto Sinuelo"? É um restaurante dentro de
   um posto de estrada, ou independente?
2. **Razão social e nome fantasia.**
3. **Endereço**: rua, bairro e cidade. E uma frase sobre o entorno (beira de rodovia? centro?
   qual rodovia?).
4. **Porte**: microempresa, pequeno ou médio? Quantos funcionários?
5. **Tipo de serviço**: self-service por quilo, à la carte, buffet, marmita?
6. **Fluxo médio de clientes por dia**, nem que seja estimativa sua ("uns 200 no almoço").
7. **Perfil predominante do cliente**: caminhoneiro, viajante de passagem, morador da região,
   trabalhador de empresa vizinha? Esse ponto muda bastante a leitura do projeto.
8. **Quem é o responsável** que acompanhou o projeto: nome, cargo e relação com você.

## 2. Como o contato aconteceu

Vai na seção 2 e alimenta a seção 4.

9. **Quem fez o contato inicial e em que data** (mês e ano já ajuda).
10. **Quantas visitas presenciais houve?** Em que datas, mesmo aproximadas?
11. **Quantas pessoas do restaurante participaram** de cada encontro, e quem?
12. **Existe registro desses encontros?** Ata, fotos, mensagens de WhatsApp, gravação,
    anotação de caderno — qualquer coisa serve como evidência.
13. **Como era antes do Echo?** A gestão usava planilha, caderno, algum sistema, nada?
    Como o cliente reclamava antes? Isso mede o alcance real da ação de extensão.
14. **O que a gerência falou na primeira conversa** sobre o problema, com as palavras dela.
    Uma ou duas frases. Esse relato é o que amarra a justificativa ao parceiro real.

## 3. O que foi validado com eles

15. Na validação do protótipo (o repositório registra junho/2026), **qual foi a data exata,
    quem participou e como foi conduzida**?
16. **A troca da identidade visual do restaurante pela identidade do Echo foi comunicada e
    aceita?** Esse é o único pedido da validação em que a equipe decidiu contra o cliente,
    então é melhor a gente saber antes da banca.
17. **Houve teste de aceitação com a gerência** — alguém do restaurante usando o sistema e
    dizendo se aprovava?
18. **Os prazos de retenção de dados** (hoje 365 dias para contato e comentário) foram
    combinados com eles ou com quem responde pelo jurídico do restaurante?

## 4. O sistema entrou em uso? (seção 5 depende disso)

19. **A plataforma passou a ser usada no salão?** Se sim: desde quando, quantos QR Codes
    foram afixados, em quantas mesas, por quantos dias?
20. **Quantas avaliações reais de cliente entraram?** (Hoje a base publicada tem 46
    ocorrências, mas são de demonstração e teste.)
21. **Se ainda não entrou em uso, por quê?** Falta de tempo, decisão do restaurante,
    pendência técnica? A resposta honesta aqui é melhor que o silêncio.
22. **A gerência chegou a tomar alguma decisão a partir do que leu nos painéis?**
    Mesmo que pequena — mudou escala, conversou com um funcionário, ajustou alguma coisa.

## 5. A avaliação do público — o bloco mais importante

A disciplina exige um capítulo com a **percepção do público beneficiado sobre o significado
social e educativo do projeto**, descrevendo a metodologia de coleta e os resultados.

23. **Houve alguma ficha, formulário ou questionário respondido pelo pessoal do Sinuelo?**
    Se sim: quantas perguntas, de que tipo, quando foi aplicada, quantas pessoas responderam,
    e você tem o material?
24. **Se não houve nada formal, o questionário já está pronto.** Está em
    [`questionario-avaliacao.md`](questionario-avaliacao.md), nesta mesma pasta: dez
    afirmações em escala de concordância e cinco perguntas abertas, cerca de 10 minutos
    de aplicação. Leva as instruções de como aplicar e o que anotar. É o que transforma
    a seção mais fraca do relatório na mais forte — e é a única pendência desta lista
    que tem prazo, porque depende de alguém do Sinuelo sentar e responder.
25. **O que eles acham que o projeto significou para o restaurante?** E para vocês como
    estudantes, na visão deles? É literalmente o que a seção pergunta.

## 6. Documentos

26. **Existe termo de parceria, carta de anuência ou autorização de uso do nome e da imagem
    do restaurante?** Para um projeto de extensão que trata dado de pessoa real e que invoca
    a LGPD no próprio texto, esse documento é importante. Se não existe, dá para providenciar
    uma autorização simples assinada.
27. **Material institucional**: cardápio, foto do salão, logotipo, qualquer coisa fornecida
    pelo restaurante que a gente possa anexar.

---

## Fora do Sinuelo — mas também com você

28. **As senhas padrão (`echo123`) já foram trocadas em produção?** O sistema está no ar e
    coleta e-mail de cliente, e a senha está documentada em repositório público.
29. **Qual o nome do projeto no Neon?** É o único dos três serviços cujo identificador não
    aparece em lugar nenhum.
30. **Existe o documento da proposta inicial do PAC**, com o objetivo geral e os objetivos
    específicos escritos? O repositório não guarda nenhum, e os enunciados do relatório foram
    reconstruídos a partir do que foi entregue. Se a proposta existir, é ela que vale.
31. **A descrição do repositório no GitHub** ainda diz "Next.js + TypeScript", e o front é
    Vite + React. Só quem tem admin consegue corrigir.
