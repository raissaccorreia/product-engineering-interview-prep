# Lista de leituras

## Exercise 1 — Select a book

**Target time:** 15–20 minutes.

In [App.tsx](app/src/App.tsx), create a list with three books. Each book has a unique ID and a title.

- Show each title as a button.
- Before a choice, show “No book selected.”
- Clicking a book shows “Selected: ” followed by its title. Clicking another book replaces the selection.
- Use the book ID as the list key.

Before coding, say what the component needs to remember. Afterward, explain in English how you checked the initial state and the two selections.

### Revisão

A implementação define três livros com IDs, exibe botões com `key` e guarda a seleção como `Book | null`. O JSX apresenta o estado inicial e o título selecionado. Raissa relatou que concluiu a interação. A revisão do código e `pnpm exec tsc --noEmit` passaram. A troca de seleção não foi verificada no navegador pelo revisor. O estado da lista será útil se um incremento futuro alterar os livros. O `map` sobre uma lista vazia já devolve uma lista vazia.

## Exercise 2 — Mark a book as read

Add a `read` boolean to each book, initially false. Show “Mark as read” next to unread books. Clicking it marks only that book as read and shows “Read”; selecting books must still work.

### Revisão em andamento

O `map` identifica o livro pelo ID e usa object spread para criar o objeto atualizado, preservando os demais. O TypeScript passou. Falta exibir “Read” depois do clique, pois o botão atual apenas desaparece. Uma atualização funcional de `setBookList` permite calcular a nova lista a partir do estado anterior. A seleção guarda o objeto original, portanto seu campo `read` pode ficar desatualizado depois da alteração. O título exibido continua correto neste incremento.

Na versão final, o JSX mostra “Read” quando `b.read` é verdadeiro e mantém o botão para os demais livros. A revisão foi feita por leitura do código e o TypeScript passou.

## Exercise 3 — Remove a book

**Target time:** 15–20 minutes.

Add a **Remove** button to each book in `app/src/App.tsx`.

- Clicking it removes only that book from the list.
- If the removed book was selected, show “No book selected.” If another book was selected, keep that selection.
- When the last book is removed, show the existing empty-list message.
- Keep the read and selection interactions working.

Before coding, briefly state what the list and selection should contain after a removal. Afterward, explain your approach and the cases you checked in English.

### Revisão da primeira tentativa

A [tentativa](attempt-exercise-03.tsx) usa `find` para verificar se o livro selecionado ainda está na lista. A leitura de que `find` retorna `undefined` quando não encontra o item está correta. A seleção no estado, porém, continua guardada mesmo quando deixa de ser exibida.

O TypeScript sinalizou que `indexOf` recebe um item, enquanto o código passou uma função. `findIndex` recebe uma função de comparação. Além disso, `splice(index, 0)` remove zero itens e devolve um array vazio. Mesmo com quantidade 1, `splice` devolveria os itens removidos e alteraria a lista original. Usar `filter` por ID produz uma lista nova com os itens restantes. Revisão por leitura e `pnpm exec tsc --noEmit`.

Na versão seguinte, `handleRemove` filtra pelo ID e limpa a seleção comparando IDs, inclusive quando o livro selecionado foi atualizado. Revisão por leitura.

## Exercise 4 — Toggle reading status

**Target time:** 15–20 minutes.

Extend the existing reading list in `app/src/App.tsx` so the reading status can change in both directions.

- Each unread book shows a button labeled “Mark as read”. Clicking it marks that book as read.
- Each read book shows a button labeled “Mark as unread”. Clicking it makes that book unread again.
- Changing one book must preserve every other book's status. Selection and removal must continue to work.

Before coding, describe what changes in state after each click. Afterward, explain your approach and how you checked two books in English.

### Revisão

A tentativa usa `map`, compara os IDs e inverte `read`, mantendo os outros livros. O JSX oferece as duas ações. O TypeScript passou. Uma melhoria é usar a atualização funcional de `setBookList` e inverter `book.read` dentro dela, para calcular cada atualização a partir da lista anterior fornecida pelo React.

### Foco atual

Nesta thread, Raissa quer priorizar implementação, precisão, casos de borda e preparação para code interviews. A prática de conversação em inglês acontece em outra thread.

## Exercício 5 — Contar livros por status

Implemente `countBooksByStatus` em `count-books.ts`. A função recebe uma lista de objetos `Book` e devolve um objeto com as contagens `read` e `unread`. Uma lista vazia retorna as duas contagens como zero. A lista e os livros recebidos devem permanecer intactos.

Exemplo: dois livros lidos e um não lido produzem `{ read: 2, unread: 1 }`. Trabalhe em um exercício por vez e depois indique os casos que verificou.

### Revisão

A função usa `filter` para contar livros lidos e subtrai esse valor do total para obter os não lidos. A primeira versão do import foi corrigida para uma importação nomeada. Raissa relatou que a contagem passou a funcionar na tela.

## Exercício 6 — Filtrar por status de leitura

Acrescente três opções à interface: **Todos**, **Lidos** e **Não lidos**. Inicialmente, mostre todos os livros. Ao escolher uma opção, exiba somente os livros correspondentes. Alterar o filtro não deve remover livros nem mudar sua seleção ou status. Se nenhum livro corresponder, exiba uma mensagem informativa. As contagens de lidos e não lidos devem continuar representando a lista completa.

Confira um filtro vazio, alternância de filtros e alteração do status de um livro enquanto o filtro está ativo. Depois explique em português o que você guardou em estado e quais valores são calculados.

### Revisão em andamento

O filtro usa `useMemo` com as dependências `bookList` e `filter`. A lista filtrada e as contagens são derivadas da lista completa. Falta uma mensagem quando existem livros mas nenhum corresponde ao filtro. Revisão por leitura, sem verificação de interações no navegador.

## Exercício 7 — Concluir o filtro e conferir o cálculo

Mostre uma mensagem quando existirem livros na agenda, mas nenhum corresponder ao filtro escolhido. Preserve a mensagem já existente para uma lista totalmente vazia.

Depois, observe quando o cálculo de `filteredBooks` é executado ao trocar o filtro, alterar o status e selecionar outro livro. Explique o comportamento observado e confira que as contagens continuam refletindo a lista completa. Em desenvolvimento, o React pode executar cálculos adicionais; compare as ações sem se prender ao número inicial.

Na sequência, praticar atualização funcional de `setBookList`. Em um novo app, incluir `useCallback` com uma situação concreta, além de `useEffect`, cleanup e `useRef`.

## Executar

Na pasta `app`, execute `pnpm install` e `pnpm dev`. Abra http://localhost:5179/ e salve o arquivo para ver as mudanças.
