# Monitor de tarefas

## Exercício 1 — Carregamento de tarefas

**Tempo sugerido:** 20–25 minutos.

Implemente a tela em [App.tsx](app/src/App.tsx), do ponto de partida fornecido.

- Ao abrir a página, busque `/tasks.json`. Cada tarefa tem `id` numérico, `title` e `status` com valor `open` ou `done`.
- Enquanto a busca estiver em andamento, mostre uma mensagem de carregamento.
- Se a busca der certo e houver tarefas, mostre título e status de cada uma.
- Se a busca der certo e a lista estiver vazia, mostre uma mensagem de lista vazia.
- Se a requisição falhar ou responder com status HTTP de erro, mostre uma mensagem de erro.

Considere o JSON com o formato indicado. Para conferir os estados vazio e de erro, você pode alterar temporariamente o conteúdo de `app/public/tasks.json` para `[]` ou alterar o endereço da requisição para um caminho inexistente. Restaure o arquivo e o endereço depois.

Descreva quais estados a interface pode ter e como verificou cada caminho. Sua tentativa será revisada antes de avançarmos.

## Executar

Na pasta `app`, rode `pnpm install` e `pnpm dev`. Abra http://localhost:5180/.
