# Plano de estudos para concursos de TI · atualização de 14/12/2026

## Prioridades e método

O alvo principal é TRF3, Analista Judiciário em Análise de Sistemas de Informação, código 001. IPREJUN Informática e Câmara de Osasco, Analista e Programador, estão no radar. A inscrição no TRF3 e o pagamento foram registrados anteriormente, com confirmação na Vunesp pendente de conferência na última nota. A inscrição nos demais depende de confirmação. O bloco da CETESB foi marcado como cancelado na agenda. As datas e condições devem ser verificadas na banca antes de decisões.

A prova do TRF3 está prevista para 31/01/2027. São 36 questões específicas, 24 gerais e um estudo de caso. A amostra de duas provas anteriores tem apenas 2 questões de SQL direto entre 40 específicas no TRF3 2023 e 1 entre 50 no TJSP 2025. Isso orienta a diversificação, sem prever a distribuição da próxima prova.

Praticar uma questão por vez. Deixar Raissa tentar antes da correção, permitir consulta às fichas e explicar mecanismos a partir da resposta. Registrar acertos, dúvidas, correções e a próxima pergunta. Não dar solução antes da tentativa.

## Organização proposta

A experiência prévia com desenvolvimento é ponto de partida. Testar cada área com questões da banca antes de decidir quanto aprofundar. Adaptar duração e frequência ao tempo disponível.

- Em uma sessão de 1h30, distribuir aproximadamente 20 minutos em SQL, 40 em outra matéria específica, 20 em conhecimentos gerais ou estudo de caso e 10 em correção e registro.
- Intercalar desenvolvimento e arquitetura com APIs REST, requisitos, SOLID, padrões e BPMN; dados com SQL, modelagem, normalização e ACID; governança e gestão com COBIT, ITIL e projetos; segurança e operação com testes, CI/CD, contêineres, identidade e redes.
- Manter português, raciocínio lógico e ética e praticar semanalmente um estudo de caso do TRF3. Incluir redes e infraestrutura para IPREJUN e Osasco conforme os cargos decididos e os editais.
- Após a prova do TRF3, ajustar o foco para as demais provas efetivamente escolhidas. Prazos, lotação, diploma e turnos devem ser conferidos nas fontes oficiais.

## Progresso de SQL

Três dos sete blocos do roteiro foram iniciados: junções e contagem; agregações; subconsultas. A razão 3/7, aproximadamente 43%, descreve blocos iniciados, de tamanhos diferentes. Não mede domínio ou nota provável. Práticas guiadas e com consulta não equivalem a um diagnóstico independente.

Revisar resultados de `JOIN`, `ON`, `WHERE` e `NULL`, especialmente registros mistos e linhas sem correspondência. Em agregação, retomar `COUNT(*)`, `COUNT(coluna)`, `DISTINCT`, `GROUP BY`, `HAVING`, `CASE`, `SUM`, `AVG` e `COALESCE`, inclusive zero linhas e valores nulos.

Seguir com `NOT IN` e seu comportamento diante de `NULL`, `EXISTS` e `NOT EXISTS`, subconsultas correlacionadas e CTEs. Depois diagnosticar operações de conjunto, funções de janela e comandos DDL, DML, DCL e TCL. Aplicar questões inéditas sem consulta para avaliar domínio, com número de acertos, total, tempo e condições registrados.

## Sessão de 14/12/2026

Raissa relatou cerca de uma hora de SQL, além da conversa sobre o plano. Não há duração precisa para a conversa nem registro de encerramento da sessão.

- Acertou o filtro no `ON` com contagem condicional e identificou que filtrar no `WHERE` elimina linhas fechadas antes das agregações.
- Acertou `COUNT(DISTINCT status)` com duplicatas e `NULL`. Diferenciou `COUNT(*)`, `COUNT(coluna)` e `SUM` com todas as linhas nulas após correção.
- Inicialmente calculou `AVG` com `NULL` dividindo por todas as linhas. Após explicação, interpretou `COALESCE` antes e depois da agregação. Para zero linhas, precisou corrigir a expectativa de que `AVG(COALESCE(...))` e `SUM` retornariam zero.
- Acertou `GROUP BY`, `HAVING` e filtro por status. Aprendeu a observar a coluna selecionada na subconsulta e explicou que `IN` testa presença sem multiplicar as linhas externas por valores duplicados. Comparou o comportamento com o `INNER JOIN` e `SELECT DISTINCT`.
- Escolheu `LEFT JOIN`, filtro no `ON` e `COUNT(c.id)` para listar unidades com zero chamados abertos.

## Ponto de retomada anterior

A questão abaixo foi respondida na continuação registrada mais adiante.

A pergunta de `NOT IN` ficou sem resposta. Há três unidades: Centro (1), Norte (2) e Sul (3). Centro e Norte têm chamados abertos. Sul não tem chamados. Todos os valores de `chamado.unidade_id` são preenchidos.

```sql
SELECT nome
FROM unidade
WHERE id NOT IN (
  SELECT unidade_id
  FROM chamado
  WHERE status = 'ABERTO'
);
```

Perguntar qual nome aparece e aguardar a tentativa. Em seguida praticar uma variação com `NULL` em `unidade_id`, explicando a lógica depois da resposta. Intercalar com uma primeira questão de APIs e arquitetura para diagnosticar o próximo bloco.

## Continuação da sessão · SQL e APIs

A questão de `NOT IN` foi retomada. Raissa identificou Sul quando a subconsulta retorna 1 e 2. Com um `NULL` adicional, inicialmente concluiu que Sul permaneceria. Após discutir a comparação desconhecida, propôs `unidade_id IS NOT NULL` na subconsulta.

Em APIs, explicou que uma segunda exclusão do mesmo recurso não muda o estado final e identificou corretamente a criação duplicada em um `POST` sem proteção de repetição. Entendeu o uso de duas chaves para duas operações e a reutilização da chave da operação repetida. Discutimos a distinção entre o aplicativo cliente e a pessoa usuária, e sua proposta de fila e recuperação automática.

Identificou `Content-Type: application/json`, `404` para recurso ausente, `500` para falha interna entre as alternativas, `400` para JSON inválido e `PATCH` para alteração parcial no exemplo. Na questão de `GET`, escolheu inicialmente a alternativa A por interpretar “chamado” como chamada à API; depois esclarecemos que era um registro de atendimento, e ela identificou B. Em `PUT`, reconheceu corretamente o estado idempotente e inicialmente sugeriu `400` para a repetição; esclarecemos que uma resposta de sucesso é possível. Também discutimos que `204` indica sucesso sem corpo e que `200` pode trazer representação.

Raissa considerou as questões de API fáceis e pediu **exercícios mais difíceis na próxima sessão**. Começar com um cenário inédito sobre concorrência e retentativas de POST com chave de idempotência, sem pressupor que o cliente saiba o resultado após perder a resposta. Investigar como o servidor identifica uma mesma operação, o que acontece com requisições simultâneas, como uma operação diferente é distinguida e como o resultado é recuperado. Formular uma pergunta por vez, aguardar a tentativa e calibrar a dificuldade pela resposta. Retomar SQL em outro bloco e manter o plano misto.

## Fontes

- [Edital e retificações do TRF3](https://www.trf3.jus.br/sege/concurso-servidores/2026/editais)
- [IPREJUN na Vunesp](https://www.vunesp.com.br/IPJU2601)
- [Câmara de Osasco na Avança SP](https://avancasp.selecao.net.br/informacoes/296/)
- Histórico de 07/12 e fichas de SQL em `practice/concursos/` no repositório.
