# Estudos de engenharia de software e APIs · 17/12/2026

Preparação para TRF3 Analista de Sistemas e IPREJUN Informática. Datas e eventuais retificações devem ser verificadas nas páginas oficiais.

## Prática observada

Na conversa disponível, foram respondidos 14 enunciados sobre HTTP e APIs em 14/12 e 12 perguntas sobre concorrência e idempotência em 17/12. A numeração conta acompanhamentos como perguntas, não como questões independentes de prova. Também houve dois exercícios introdutórios de BPMN em 20/11. A pergunta sobre transactional outbox foi retomada na continuação abaixo.

### Avanços

- Identificou a condição de corrida na consulta prévia da chave e a necessidade de controle compartilhado e restrição de unicidade. Propôs fila e coordenação por ordem de chegada.
- Entendeu que, após o commit, uma retentativa com a mesma chave deve encontrar e devolver o resultado existente, sem criar outro chamado.
- Explicou que a falha entre envio de e-mail e registro no banco pode gerar duplicação. Propôs consultar o histórico do provedor e identificou a necessidade de um identificador que relacione o envio à operação.
- Reconheceu que é necessário retentar durante a validade da garantia de idempotência e que o registro local da solicitação, sozinho, não prova que o provedor aceitou o envio.
- Nas questões de 14/12, identificou métodos e códigos HTTP, comportamento de POST e DELETE e reutilização da chave de uma mesma operação. Registrou interesse em exercícios de API mais difíceis.

### Retomar e aprofundar

- A distinção entre operação nova e retentativa precisa continuar sendo aplicada. Inicialmente sugeriu outra chave após rollback e o ID do usuário como chave, com discussão posterior sobre o escopo da operação.
- Após a reserva da chave, analisar estados e falhas com transação atômica, unicidade no banco e resposta à requisição concorrente. Um timestamp ou uma fila exige regras adicionais de coordenação.
- Distinguir falha confirmada de resultado incerto após timeout, e comparar semelhança de payload ao reutilizar uma chave.
- A validade da chave pertence ao contrato de deduplicação do provedor. A expiração da garantia não apaga necessariamente outros históricos. Diferenciar aceite do provedor de entrega ao destinatário.
- Transactional outbox é aprofundamento de arquitetura ligado a integração e consistência. O edital do TRF3 menciona APIs RESTful e transações ACID, mas não lista explicitamente esse padrão. Dosar o tempo pelo programa da prova.
- Complementar o diagnóstico do TRF3 com requisitos, BPMN, SOLID, arquitetura, padrões, métodos ágeis, governança, testes, CI/CD, segurança e normas. Para IPREJUN, incluir Windows/Linux, redes, serviços, segurança, virtualização e suporte, além de gerais.

## Continuação · requisitos e SOLID

Na retomada do transactional outbox, Raissa reconheceu que a transação não garante o envio e que a tarefa pode ser repetida após uma queda. A correção esclareceu que a gravação do chamado e da tarefa na mesma transação é atômica. Ela sugeriu chaves de idempotência e histórico de status para evitar repetição de e-mail. Discutimos que o estado local ainda pode estar pendente após o provedor aceitar o pedido.

Em requisitos, distinguiu funcional e não funcional, propôs critérios objetivos para acessibilidade e usabilidade, descreveu testes de componentes e end-to-end com teclado, e separou o envio de uma notificação do prazo de dois minutos.

Em SOLID:

- Reconheceu o problema de responsabilidades distintas em uma classe que valida chamados, envia e-mail e gera PDF. Inicialmente associou ao I e ao conceito de adapter. A correção apresentou S para responsabilidade única, I para segregação de interfaces e D para inversão de dependência.
- Na interface com métodos de PDF, e-mail e impressão, escolheu D. Discutimos I como o princípio mais direto quando o consumidor depende de métodos que não usa.
- Na mudança de uma dependência concreta para uma interface, escolheu O. Discutimos D para a direção da dependência e O para a extensão de comportamento.
- Identificou a letra S no cenário da classe com validação e PDF, mas chamou o princípio de segregação. A correção distinguiu S de responsabilidade única e I de segregação de interfaces.
- Identificou L em uma implementação de envio que informa sucesso mesmo após rejeição pelo provedor. Explicou a importância de preservar as expectativas do contrato.
- Pediu os cinco princípios em resumo. A pergunta seguinte sobre uma nova implementação de notificações por SMS, com o componente consumidor sem alterações, ficou sem resposta.

## Próxima sessão

Raissa pediu treino de SOLID com **várias perguntas curtas e rápidas**, misturando os princípios, **uma por vez**. Não antecipar a letra ou o nome do princípio no enunciado. Aguardar a tentativa, corrigir com uma explicação curta e repetir as distinções que gerarem dúvida. A questão de SMS acima pode ser retomada sem indicar a letra. Intercalar outros temas do edital conforme o plano de concurso.

## Fontes

- [TRF3 — edital de abertura, Anexo VI](https://www.trf3.jus.br/documentos/sege/RING_-_Concursos/2026/Editais/Edital_01_2026_completo.pdf)
- [TRF3 — editais e retificações](https://www.trf3.jus.br/sege/concurso-servidores/2026/editais)
- [IPREJUN — edital, Anexo II](https://iprejun.sp.gov.br/N/arquivos/legislacao/1793306338.pdf)
- [Plano e estudos de 14/12](./2026-12-14-plano-e-estudos.md)
