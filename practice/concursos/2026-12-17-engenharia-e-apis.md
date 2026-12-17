# Estudos de engenharia de software e APIs · 17/12/2026

Preparação para TRF3 Analista de Sistemas e IPREJUN Informática. Datas e eventuais retificações devem ser verificadas nas páginas oficiais.

## Prática observada

Na conversa disponível, foram respondidos 14 enunciados sobre HTTP e APIs em 14/12 e 12 perguntas sobre concorrência e idempotência em 17/12. A numeração conta acompanhamentos como perguntas, não como questões independentes de prova. Também houve dois exercícios introdutórios de BPMN em 20/11. A pergunta sobre transactional outbox ao final de 17/12 segue sem resposta.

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

## Retomada

Pergunta pendente, ainda sem tentativa de Raissa: na mesma transação, a API cria um chamado e grava uma tarefa para enviar confirmação; outro processo envia o e-mail e depois marca a tarefa concluída. O que a primeira transação garante e a queda após o aceite do provedor, antes da marcação de conclusão, ainda permite repetição? Aguardar a tentativa antes da explicação.

## Fontes

- [TRF3 — edital de abertura, Anexo VI](https://www.trf3.jus.br/documentos/sege/RING_-_Concursos/2026/Editais/Edital_01_2026_completo.pdf)
- [TRF3 — editais e retificações](https://www.trf3.jus.br/sege/concurso-servidores/2026/editais)
- [IPREJUN — edital, Anexo II](https://iprejun.sp.gov.br/N/arquivos/legislacao/1793306338.pdf)
- [Plano e estudos de 14/12](./2026-12-14-plano-e-estudos.md)
