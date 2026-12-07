# Prática de SQL em 7 de dezembro de 2026

Preparação para concurso de TI. Primeiro bloco de cinco questões respondido em cerca de 15 minutos. As seções registram os enunciados em resumo, as tentativas e as correções.

## Bloco 1

### 1. `RIGHT JOIN`

**Enunciado.** A tabela `solicitacao` tem Lia (10), Rui (20) e Nina (30). A tabela `aprovacao` tem P1 e P2 para a solicitação 20, e P3 para a solicitação 40. A consulta seleciona `s.nome, a.protocolo` de `solicitacao s RIGHT JOIN aprovacao a ON s.id = a.solicitacao_id`.

**Tentativa.** Duas linhas, `(Rui, P1)` e `(Rui, P2)`.

**Correção.** Os dois pares estão certos. Como `aprovacao` está à direita, P3 permanece mesmo sem solicitação correspondente. O resultado tem também `(NULL, P3)`.

### 2. `FULL OUTER JOIN`

**Enunciado.** Com as mesmas tabelas e colunas, substituir `RIGHT JOIN` por `FULL OUTER JOIN`.

**Tentativa.** Lia e Nina ficam com `NULL` no protocolo. Rui aparece com P1 e P2. P3 fica com `NULL` no nome. Durante a resposta, descartei a linha extra `(NULL, P1)` porque P1 já está associado a Rui.

**Correção.** As cinco linhas são `(Lia, NULL)`, `(Rui, P1)`, `(Rui, P2)`, `(Nina, NULL)` e `(NULL, P3)`. Uma linha recebe `NULL` do outro lado quando ficou sem par.

### 3. `CROSS JOIN` e `WHERE`

**Enunciado.** As salas A, B e C são combinadas com os turnos manhã e tarde. A consulta usa `CROSS JOIN` e depois `WHERE s.nome <> 'B'`.

**Tentativa.** Seis combinações antes do filtro. Depois do filtro, ficariam as duas combinações da sala B.

**Correção.** O total inicial está certo. `<>` significa “diferente de”, então o filtro mantém A e C, cada uma com manhã e tarde. São quatro linhas.

### 4. Junção com a própria tabela (*self-join*)

**Enunciado.** A tabela `servidor(id, nome, gestor_id)` tem Paula (1, sem gestor), Ivo (2, gestor 1) e Marta (3, gestor 2). A consulta seleciona `s.nome, g.nome` de `servidor s LEFT JOIN servidor g ON s.gestor_id = g.id`.

**Tentativa.** Três linhas, `(Paula, NULL)`, `(Ivo, 1)` e `(Marta, 2)`.

**Correção.** Os pares foram encontrados. Como o `SELECT` pede `g.nome`, a saída é `(Paula, NULL)`, `(Ivo, Paula)` e `(Marta, Ivo)`.

### 5. Divergências entre duas fontes

**Enunciado.** Retornar só solicitações sem aprovação e aprovações sem solicitação. Ambas as tabelas têm `id` como chave primária.

**Tentativa.** `FULL OUTER JOIN` e `WHERE s.id = NULL OR a.id = NULL`.

**Correção.** A junção e as colunas escolhidas estão certas. O teste é `WHERE s.id IS NULL OR a.id IS NULL`. A comparação com `= NULL` resulta em desconhecido, e o `WHERE` preserva apenas condições verdadeiras.

### Para revisar

Monte os pares pelo `ON`, acrescente as linhas sem par preservadas pelo tipo de junção, aplique o `WHERE` e confira quais valores o `SELECT` pede.

## Bloco 2

### 1. Multiplicidade em um `INNER JOIN`

**Enunciado.** A tabela `revisao` tem R1 e R2 para o processo 7. A tabela `anexo` tem A1, A2 e A3 para esse mesmo processo. As tabelas são ligadas com `INNER JOIN anexo a ON a.processo_id = r.processo_id` e a consulta seleciona `r.id, a.id`. Quantas linhas a consulta retorna? Quais anexos aparecem ao lado de R1?

**Tentativa.** O `INNER JOIN` mantém os pares válidos. A tentativa considerou que cada anexo precisaria pertencer diretamente a uma revisão, e que uma revisão sem anexo ficaria fora.

**Correção.** O `ON` relaciona as linhas pelo processo, então cada revisão do processo 7 combina com cada um dos três anexos. São seis pares. Ao lado de R1 aparecem A1, A2 e A3. Uma revisão só fica fora se nenhuma linha da tabela de anexos satisfizer o `ON`.

### 2. Junção pelo vínculo com a revisão

**Enunciado.** As revisões são R1 e R2, ambas do processo 7. Os anexos A1 e A2 referenciam R1 em `revisao_id`. A3 pertence ao processo 7 e tem `revisao_id = NULL`. A consulta seleciona `r.id, a.id` de `revisao r LEFT JOIN anexo a ON a.revisao_id = r.id`. Quais pares aparecem?

**Tentativa.** O `LEFT JOIN` preserva todas as revisões e descarta A3, que está sem vínculo. A lista final proposta foi `(R1, A1)` e `(R1, A2)`.

**Correção.** A lista final precisa incluir a revisão R2, como indicava o raciocínio inicial. São três pares: `(R1, A1)`, `(R1, A2)` e `(R2, NULL)`.

### 3. Troca do lado preservado

**Enunciado.** Reutilizar os dados da questão 2 e substituir o `LEFT JOIN` por `RIGHT JOIN`, mantendo a ordem das tabelas, o `ON` e o `SELECT`. Quais pares `(revisao, anexo)` aparecem?

**Tentativa.** Três linhas, com A1 e A2 associados a R1 e A3 associado a `NULL`.

**Correção.** Os três pares estão certos. A3 permanece porque `anexo` é o lado direito. R2 fica fora porque está à esquerda e nenhum anexo satisfaz o `ON` para ela.

### 4. Filtro no `ON` de um `FULL OUTER JOIN`

**Enunciado.** Com os dados da questão 2, usar `FULL OUTER JOIN` e a condição `ON a.revisao_id = r.id AND a.id <> 'A2'`. Quais pares `(revisao, anexo)` aparecem?

**Tentativa.** Incluir R1 com A1, R2 sem par e A3 sem par. A lista repetiu o par de A1 com a ordem invertida e excluiu A2.

**Correção.** O resultado é `(R1, A1)`, `(R2, NULL)`, `(NULL, A2)` e `(NULL, A3)`. O `ON` impede o par com A2. Como o `FULL OUTER JOIN` preserva linhas sem par dos dois lados, A2 ainda aparece. Cada par válido gera uma linha com a ordem de colunas definida no `SELECT`.

### 5. O mesmo filtro no `WHERE`

**Enunciado.** Com os mesmos dados, usar `FULL OUTER JOIN anexo a ON a.revisao_id = r.id` e aplicar `WHERE a.id <> 'A2'`. Quais pares `(revisao, anexo)` aparecem?

**Tentativa.** Reaproveitar a resposta anterior, excluindo A2. O raciocínio identificou que o `WHERE` filtra depois da junção e, nesse caso, A2 não é preservado.

**Correção.** Antes do filtro, a junção produz `(R1, A1)`, `(R1, A2)`, `(R2, NULL)` e `(NULL, A3)`. O `WHERE` remove `(R1, A2)` porque a comparação é falsa. Também remove `(R2, NULL)` porque `NULL <> 'A2'` resulta em desconhecido (*unknown*). Ficam `(R1, A1)` e `(NULL, A3)`. A3 passa porque o valor testado é `a.id = 'A3'`. Nessa linha, o `NULL` está em `r.id`.

### Para revisar

- Ligue as linhas pelas colunas que aparecem no `ON`. Duas revisões e três anexos ligados só pelo mesmo processo produzem seis pares.
- Em uma junção externa (*outer join*), escreva as linhas sem par com `NULL` no lado que faltou. Depois aplique o `WHERE` à tabela resultante.
- Para conferir um filtro, identifique a coluna exata. A comparação com `NULL` usando `=` ou `<>` é desconhecida. Use `IS NULL` para testar se o valor está ausente.
