# Tarefa — Pipes: respostas

**1. Por que não trocar `'cartao'` por `'Cartão de crédito'` dentro do objeto? O que aconteceria ao editar e salvar?**
O texto de exibição passaria a ser o dado: ao salvar, o servidor receberia `'Cartão de crédito'` no lugar de `'cartao'`. Filtros e comparações que esperam `'cartao'` quebrariam e o select de edição não acharia a opção. O pipe muda só o que aparece na tela e deixa o objeto intacto.

**2. `{{ evento.titulo | slice:0:10 | uppercase }}` com "pegue, passe por, usando". Saída para `'Semana de Tecnologia'`?**
Pegue o título, passe por `slice` usando 0 e 10 (os dez primeiros caracteres) e passe o resultado por `uppercase`. A saída é `SEMANA DE ` (com um espaço no fim, o décimo caractere).

**3. Por que o telefone devolve o valor original quando não reconhece o formato, em vez de `''` ou `'inválido'`?**
Devolver o original não destrói informação: a pessoa vê o que foi digitado e pode corrigir. `''` esconderia o dado e `'inválido'` o trocaria por uma mensagem. Validar é papel do formulário; o pipe só apresenta.

**4. Por que o `diasPara` recebe o `hoje` como parâmetro? O que ficaria impossível de testar?**
Sem o parâmetro, o pipe dependeria do relógio real e o resultado mudaria a cada dia. Seria impossível testar de forma estável "Hoje", "Amanhã", "Faltam 10 dias" e "Encerrado": a tabela só valeria em 10/11/2026. Com o `hoje` fixo no teste, ela vale sempre.

**5. Por que um evento "Hoje" não muda para "Encerrado" à meia-noite com a tela aberta?**
Pipe puro só roda de novo quando a entrada muda (o valor ou os argumentos). A data do evento não muda e ninguém passa o `hoje`, então o Angular reaproveita o resultado antigo. Só atualizaria ao recarregar, com um pipe impuro (`pure: false`) ou algo que force a atualização.

**6. Mostrar só os participantes que pagaram por Pix: pipe ou `computed`?**
`computed`. Filtrar é selecionar dados, e o pipe serve para formatar um valor na exibição. O `computed` guarda o resultado, reage quando a lista muda e pode ser reaproveitado (por exemplo, para contar quem pagou por Pix). Um pipe puro de filtro nem perceberia um item novo no mesmo array.

## Desafio — `mascaraEmail`

**LGPD:** e-mail é dado pessoal, e a lei pede mostrar só o necessário (minimização); numa lista pública, o e-mail inteiro é exposição à toa.

**Por que o pipe não protege de verdade:** ele só muda o que é desenhado. O e-mail completo continua na resposta da API, visível na aba Network, então o mascaramento real precisa ser feito no backend.
