# Escolher o próximo filme

## Exercise 1 — Pick the next movie

**Target time:** 15–20 minutes.

Add movie selection to [App.tsx](app/src/App.tsx). The page already displays three movie buttons.

- Before the first selection, show “No movie selected.”
- On click, show “Next up: <movie title>”.
- Clicking another movie replaces the previous selection.

Before editing, say what the component needs to remember. Afterward, explain in English what you saw on initial load, after choosing one movie, and after choosing another.

A [tentativa do exercício 1](attempt-exercise-01.tsx) registra a seleção que funcionou no navegador segundo Raissa. A versão exibe o título selecionado. O prefixo `Next up:` do enunciado ficou pendente.

## Exercise 2 — Add a movie

**Target time:** 15–20 minutes.

Add a form with one title input and an **Add movie** button in [App.tsx](app/src/App.tsx).

- On submit, append a movie with a unique ID and the trimmed title. Clear the field after a successful addition.
- Ignore empty or whitespace-only input. Submission should keep the page open and work with Enter.
- Keep the current selection when adding a movie. The new movie should be selectable like the others.

Before coding, say which values the component needs to remember. Afterward, explain in English how you checked a valid title and a whitespace-only submission.

### Revisão da primeira tentativa

A [tentativa](attempt-exercise-02.tsx) conectou um input controlado a `onChange` e o formulário a um handler de `onSubmit`, mantendo a seleção em estado separado. Ainda falta cancelar o envio padrão e atualizar a lista por um setter de estado. O `push` modifica a constante de módulo e não pede um novo render.

Depois de fechar esse fluxo, validar o título com `trim()`, limpar o campo após sucesso e conferir que dois filmes com o mesmo título recebem IDs diferentes. Usar `string` para o estado do campo. Se o helper de geração de ID permanecer, seu parâmetro precisa de tipo explícito. Revisão por leitura.

Na revisão seguinte, o formulário já cancela o envio padrão e acrescenta o filme por uma atualização funcional de estado. A seleção continua independente. Ainda falta aplicar `trim()` antes da validação e salvar o título normalizado, rejeitar títulos vazios e limpar o campo após sucesso. A busca atual rejeita títulos idênticos e IDs que já existem. A checagem do TypeScript apontou `TS7006` no parâmetro de `stringToSnakeCase`.

## Exercise 3 — Remove a movie

Add a remove button for each movie. Removing a movie should preserve the current selection when another movie was selected. If the selected movie is removed, show “No movie selected.”

### Revisão da primeira tentativa

A [tentativa](attempt-exercise-03.tsx) liga o clique de cada botão ao filme certo. A checagem de tipos encontrou dois problemas no helper: `find` pode devolver `undefined`, e `moviesList` não está no escopo do helper, cujo parâmetro se chama `movieList`. Corrigir só o nome ainda deixaria um erro de lógica. `splice` altera a lista original e devolve os itens removidos.

Filtrar por ID produz uma nova lista com os filmes restantes. O handler também precisa limpar a seleção se o ID removido for o do filme selecionado. Para conferir, selecionar Arrival, remover Perfect Days e depois remover Arrival.

### Versão final

O botão passa o ID para `removeMovie`. O handler atualiza a lista com `filter` e limpa a seleção somente quando os IDs coincidem. O formulário também encerra cedo para títulos vazios ou duplicados. A versão em `App.tsx` passou em `pnpm exec tsc --noEmit`. Raissa relatou que concluiu a remoção. A revisão confirmou os dois caminhos de seleção pela leitura do código.

## Rodar o exercício

Na pasta `app`, execute `pnpm install` e `pnpm dev`. Abra [localhost:5178](http://localhost:5178/) e salve o arquivo para ver as alterações com o hot reload.
