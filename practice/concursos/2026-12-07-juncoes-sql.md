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

**Situação.** Aguardando tentativa.
