# Reserva de salas

Uma função por exercício. A primeira etapa define como comparar dois horários. Depois, essa regra servirá para detectar conflitos de reserva e alimentar uma interface em React. Cada próxima tarefa parte da função revisada na etapa anterior.

## Exercise 1 — Do these time slots overlap?

**Target time:** 15–20 minutes.

Implement `overlaps(first: TimeSlot, second: TimeSlot): boolean` in `attempt.ts`. Each slot represents a meeting on the same day. `start` and `end` are minutes since midnight. You can assume both slots are valid and `start < end`.

Return `true` if the slots share time and `false` otherwise. A meeting that ends exactly when the other starts does not overlap it. Swapping the arguments should give the same answer.

When you finish, briefly explain your reasoning in English and tell me which cases you checked.

## Como experimentar

Nesta primeira etapa, rode a função diretamente com o Node.js 24 ou superior. Abra o terminal na pasta deste exercício e troque os horários da chamada para conferir um caso por vez. O código inicial lança um erro até você implementar a função.

```sh
node --input-type=module -e 'import { overlaps } from "./attempt.ts"; console.log(overlaps({ start: 540, end: 600 }, { start: 600, end: 660 }))'
```

## Revisão da primeira tentativa

A primeira versão de `overlaps` retornava `first.end <= second.start`. A comparação numérica funciona e o operador inclui corretamente o caso em que os horários se encostam. A condição identifica uma ordem específica em que os horários estão separados. Para decidir se há sobreposição, é preciso considerar também a ordem inversa e devolver `false` quando os horários estiverem separados.

Na leitura do código, 09:00–10:00 e 10:00–11:00 retornam `true`, embora o esperado seja `false`. Com os argumentos invertidos, a tentativa retorna `false`. Dois horários com trecho em comum também expõem o problema, pois a condição retorna `false`. Confira a simetria, horários separados, sobreposição parcial e um horário contido no outro antes de reutilizar a função.

## Revisão da segunda tentativa

A tentativa passou a considerar as duas ordens dos argumentos e a possibilidade de um horário estar contido no outro. No TypeScript, as condições de `if` precisam de parênteses e uma variável declarada com `const` não pode ser reatribuída. Mesmo corrigindo a sintaxe, os retornos finais ainda devolvem `true` quando os horários estão separados. Os ramos de contenção também deixam de fora intervalos idênticos e casos de contenção com início ou fim igual.

A [solução de referência](solution.ts) combina as duas condições de separação e inverte o resultado. A regra cobre sobreposição parcial, contenção e intervalos idênticos. A revisão foi feita por leitura do código.

## Exercício 2 — Busca de conflitos

Sua implementação de [`findConflict`](find-conflict.ts) usa `find` para devolver a primeira reserva em conflito na ordem da lista, ou `undefined`. Ela chama `overlaps` para comparar os horários. Retornar a reserva inteira permite que o próximo passo use tanto o ID quanto o horário.

## Exercise 3 — Accept or reject a booking

**Target time:** 20–25 minutes.

Implement `requestBooking` in [request-booking.ts](request-booking.ts). The requested booking and all existing bookings are for the same room and day. Assume all slots are valid and the requested ID is new.

- Use `findConflict` to check the requested slot. If there is a conflict, return `{ ok: false, conflict }` with the first conflicting booking.
- Otherwise, return `{ ok: true, bookings: ... }` with a new array. Keep the existing order and append the requested booking.
- Leave the input array unchanged.

Check an empty schedule, a request that starts exactly when an existing booking ends, and a conflict with a booking later in the list. Explain in English what information the caller receives in each outcome.

Use o mesmo Node.js 24 ou superior. Na pasta do exercício, rode este comando e altere os argumentos para conferir um caso por vez:

```sh
node --input-type=module -e 'import { requestBooking } from "./request-booking.ts"; console.log(requestBooking({ id: "B", slot: { start: 600, end: 660 } }, [{ id: "A", slot: { start: 540, end: 600 } }]))'
```

### Revisão da tentativa

A implementação em `attempt.ts` consulta `findConflict` uma vez e separa corretamente os dois resultados em intenção. O pedido precisa ser um `Booking` para que o novo item tenha ID e horário. A busca recebe somente `requested.slot`. A união `BookingResult` do arquivo inicial representa os campos de cada resultado conforme o valor de `ok`.

Arrays em JavaScript usam `push` para inserir no próprio array. Para este contrato, `[...bookings, requested]` cria outro array e acrescenta o pedido no fim. A ordem de entrada é parte do contrato, inclusive quando o horário adicionado é anterior aos demais. Na tentativa, também é preciso colocar a condição do `if` entre parênteses e usar chaves para agrupar várias instruções no `else`. A revisão foi feita por leitura.

Na versão revisada de `attempt.ts`, os dois caminhos retornam os objetos esperados. A entrada é `readonly`, e o caminho de sucesso cria um array novo. Falta declarar o retorno como uma união discriminada por `ok` para que o chamador possa acessar `bookings` ou `conflict` após verificar o resultado. Use o `Booking` da própria tentativa ao declarar esse tipo, pois ali o ID é numérico e o arquivo inicial usa IDs do tipo `string`. O comando desta seção ainda aponta para o arquivo inicial. Para experimentar a tentativa, importe de `./attempt.ts` e passe IDs numéricos. Revisão por leitura.

### Verificação final

A versão em `attempt.ts` passou a usar a união `BookingResult`. Cinco casos executados com Node.js 24 passaram: agenda vazia, horários adjacentes, conflito depois de uma reserva sem conflito, inserção no fim mesmo quando o pedido é mais cedo e escolha do primeiro conflito na ordem da lista. A verificação também confirmou que a entrada permaneceu igual e que o resultado de sucesso usa outro array.

## Exercise 4 — Reschedule a booking

**Target time:** 20–25 minutes.

Implement `rescheduleBooking` in [reschedule-booking.ts](reschedule-booking.ts). Assume a single room and day, valid time slots, and unique IDs. Reuse `requestBooking` from `attempt.ts`.

- If the ID does not exist, return `{ status: 'not-found' }`.
- A booking cannot conflict with itself. If another booking conflicts with the requested slot, return `{ status: 'conflict', conflict }`.
- On success, return `{ status: 'rescheduled', bookings: ... }`. Keep the original ID, keep the other bookings in their existing order, and put the updated booking at the end.
- Leave the input array and its booking objects unchanged in every outcome.

Check a missing ID, a requested slot that overlaps only the booking being moved, and a requested slot that conflicts with another booking. Briefly explain in English why the booking being moved cannot count as a conflict.

### Revisão da tentativa

A tentativa separa os três resultados e cria um objeto para o novo horário. A busca inicial precisa comparar o ID de cada reserva com o ID pedido. A reserva original deve sair da lista usada para avaliar o conflito, inclusive quando o novo horário se sobrepõe apenas ao antigo. Use `filter` para construir essa lista e delegue a validação e a inserção a `requestBooking`. O objeto de falha da tentativa faz referência a `conflict` sem declarar essa variável, e arrays não têm o método `crop`.

O contrato do exercício usa `readonly Booking[]` na entrada e valores literais de `status` na união de retorno, de modo que cada estado determine os campos disponíveis para o chamador. Revisão feita por leitura do código.

Na segunda tentativa, a busca usa o ID pedido, o retorno antecipado cobre o ID ausente e a lista filtrada exclui a reserva antiga sem alterar a agenda. Ainda falta usar `conflictBooking` no campo `conflict`, pois a variável `conflict` não existe. O fluxo atual repete a busca de conflito e a inserção. O exercício pede que essas operações sejam delegadas a `requestBooking`. A união de retorno ainda precisa dos três valores literais de `status`.

Os nomes das variáveis deixam o fluxo compreensível. Um comentário sobre a exclusão da reserva original pode explicar a regra de negócio que motiva a filtragem. Essa revisão foi feita por leitura.

Na terceira tentativa, `rescheduleBooking` delega a busca e a inserção a `requestBooking` com a lista `otherBookings`. Guarde o resultado inteiro e verifique `result.ok` antes de acessar `result.conflict` ou `result.bookings`. O retorno de sucesso usa o campo `bookings`. O tipo de retorno do reagendamento ainda deve usar status literais e aceitar a lista `readonly` devolvida por `requestBooking`. Revisão por leitura.

Na quarta tentativa, o corpo da função verifica `result.ok` antes de extrair os campos de cada variante. A composição está correta pela leitura do código. Ainda falta ajustar `RescheduleReturn`. O tipo usa `status: string` em todos os ramos e declara a lista de sucesso como mutável. A união com status literais e `readonly Booking[]` deve refletir os resultados que a função já produz.

A versão final declara `RescheduleReturn` como união de três status literais e mantém `readonly Booking[]` no sucesso. Pela leitura, o tipo e o fluxo atendem ao contrato do exercício.

### Perfil de raciocínio observado nesta sequência

Raissa descreveu que costuma implementar logo a solução que lhe parece lógica. Nesta sequência, ela identificou cedo as operações principais e, ao revisar, trouxe casos relevantes como intervalos invertidos, contenção e o risco de uma reserva conflitar consigo mesma.

- Em `overlaps`, cada caso descoberto virou um novo ramo. Nomear primeiro as duas condições de separação ajudou a reunir os casos numa regra única.
- Em `findConflict`, a ideia de verificar cada reserva com `overlaps` estava correta. A escolha entre `forEach`, `map` e `find` ficou mais clara ao definir o retorno desejado e quando a busca deveria parar.
- Em `requestBooking` e `rescheduleBooking`, o fluxo principal apareceu antes de todos os detalhes do contrato. Os ajustes envolveram preservar a entrada, reutilizar a função existente e checar o discriminante antes de ler os campos específicos do resultado.

### Formato para os próximos treinos

Usar um mini projeto com funções que se compõem, uma por exercício. O enunciado em inglês deve explicitar as entradas, os resultados possíveis e o que deve ser preservado. Cada etapa trabalha um conceito principal e reutiliza uma função anterior quando isso fizer parte do objetivo.

1. **1–2 minutos para ler o contrato.** Dizer o que a função recebe, o que devolve em cada caminho e qual regra uma função existente já resolve. Escolher um exemplo que desafie a primeira ideia. No reagendamento, mover a reserva para um horário que se sobrepõe ao antigo expõe o risco de conflito consigo mesma.
2. **10–15 minutos para escrever e verificar um caminho por vez.** Partir da primeira ideia e conferir cada comportamento antes de acrescentar o seguinte. Ao escolher um método de array, declarar primeiro se o resultado esperado é um booleano, um item ou uma lista.
3. **5 minutos para revisar e explicar em inglês.** Conferir um caso normal e um caso de borda, procurar condições que expressem a mesma regra e comparar o tipo de retorno com os objetos que a função devolve. Preservar a tentativa e registrar o ajuste mais útil para o próximo exercício.

Se houver bloqueio, dar uma dica por vez a partir do ponto em que a tentativa parou. A próxima função deve aproveitar o que já foi revisado, como `rescheduleBooking` aproveita `requestBooking`.

## Exercise 5 — Display the schedule in time order

**Target time:** 15–20 minutes.

Implement `getBookingsForDisplay` in [get-bookings-for-display.ts](get-bookings-for-display.ts). It receives the bookings returned by a successful request or reschedule. The input might be in the order the bookings were added rather than in time order.

- Return a new array ordered by start time, earliest first.
- If two bookings have the same start time, keep their relative order from the input.
- Leave the input array and its booking objects unchanged. An empty input returns an empty array.

Before coding, state what must stay unchanged. Afterward, briefly explain in English how you checked the output order and the original input.

Para experimentar com Node.js 24 ou superior, rode na pasta do exercício:

```sh
node --input-type=module -e 'import { getBookingsForDisplay } from "./get-bookings-for-display.ts"; const input = [{ id: 1, slot: { start: 840, end: 900 } }, { id: 2, slot: { start: 540, end: 600 } }]; console.log({ display: getBookingsForDisplay(input).map(b => b.id), original: input.map(b => b.id) })'
```

### Revisão da tentativa

A implementação em `attempt.ts` usa `toSorted` para devolver um novo array em ordem crescente de `slot.start`. O comparador devolve zero para horários iguais, e a ordenação estável mantém a ordem relativa desses itens. A lista vazia também produz um array novo e vazio. A função só lê os objetos de reserva. O TypeScript infere o retorno como `Booking[]`. Para experimentar essa implementação com o comando acima, troque o caminho do import por `./attempt.ts`. Revisão por leitura.

## Exercise 6 — Render the booking list

**Target time:** 15–20 minutes.

Implement `BookingList` in [BookingList.tsx](app/src/BookingList.tsx). The component receives a read-only list of bookings through props.

- Use the existing `getBookingsForDisplay` from `attempt.ts` to show bookings in time order.
- Render each booking as a list item with its ID, start and end. You can display times as minutes since midnight. Use the booking ID as the React key.
- Show “No bookings yet.” when the list is empty.

The page renders the component with both an unsorted sample schedule and an empty one. Before coding, briefly explain what the component receives and which values it derives. After coding, explain in English how you verified both previews.

### Executar localmente

Na pasta `app`, rode `pnpm install` e `pnpm dev`. Abra http://localhost:5177/ e salve `app/src/BookingList.tsx` para ver as mudanças. As ações de aceitar um pedido e reagendar ficam para os próximos incrementos, depois da revisão desta lista.

## Exercise 7 — Request a booking from the page

**Target time:** 15–20 minutes.

Implement the button behavior in [BookingRequestDemo.tsx](app/src/BookingRequestDemo.tsx). The component receives an initial schedule and one sample request through props. Use React state for the current schedule and call the existing `requestBooking` when the user clicks **Request booking**.

- On success, show the updated schedule through `BookingList`. Disable the button for that request so the user cannot submit the same ID again.
- On conflict, keep the current schedule and show a message with the ID of the conflicting booking.
- Each preview manages its own schedule. Keep the booking rules in `attempt.ts`.

Before coding, state what changes after a successful click and after a rejected click. Verify both previews, including the button after success, and describe what you observed in English.

### Ponto de pausa

A [cópia da tentativa](attempt-exercise-07.BookingList.tsx.txt) registra o componente no ponto em que pausamos. A lista já usa o estado `schedule`, o formulário cancela o envio padrão e o JSX exibe os horários quando há conflito. Ao retomar, conferir qual agenda é enviada a `requestBooking` e os tipos do ID, dos valores dos inputs e do estado de conflito.

O próximo treino usa [a seleção de filmes](../../2026-12-07/01-next-movie/README.md) para praticar o caminho do clique até a renderização com uma interação pequena.
