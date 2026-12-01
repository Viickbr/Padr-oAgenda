# Agenda Unijorge: o que foi feito, aula por aula

Projeto Angular 20 da disciplina Desenvolvimento Dinâmico (UNIJORGE), construído em camadas. Cada aula acrescentou uma peça sem desmontar a anterior.

## Visão geral

| Aula | Tema | Onde está no código |
|------|------|---------------------|
| 01 | Criar o projeto e a primeira tela | `ng new`, `app.html` |
| 02 | JavaScript moderno (laboratório de arrays) | `lab02/` (Node puro, fora do Angular) |
| 03 | Modelo `Pessoa` e listagem | `pessoa.model.ts`, componente `pessoa` |
| 04 | Ficha de cadastro com validação | `ficha-pessoa/`, `validadores.ts` |
| Pipes | Formatar o dado só na exibição | `src/app/pipes/`, `evento/`, `participantes/` |
| Interceptors | Login, perfil, CEP e os "porteiros" HTTP | `src/app/core/`, `src/app/pages/` |

## Aula 01: o projeto

- O projeto nasce com `ng new agenda-unijorge`. O Angular 20 gera arquivos sem o sufixo `.component`: `app.ts`, `app.html`, `app.css`.
- Os componentes são *standalone*: cada um declara em `imports` o que usa no template. Não há `NgModule`.
- `app.config.ts` é onde se registram os recursos globais (rotas, HTTP, idioma). Voltaremos a ele várias vezes.
- Git: `git init`, `git add .`, `git commit`, `git push`. Cada aula virou um commit.

## Aula 02: JavaScript moderno

O laboratório (`lab02/lab02.js` e `util.js`) trabalha uma lista de disciplinas sem laços `for`:

- `map` transforma cada item (nomes em maiúsculas).
- `filter` seleciona (aprovadas, nota maior ou igual a 7).
- `reduce` acumula (carga horária total e média ponderada).
- Spread (`{ ...d, situacao }`) cria um objeto novo em vez de alterar o original. É a mesma ideia de imutabilidade que reaparece depois no `req.clone` do interceptor.
- `require`/`module.exports` separam funções em arquivos (no Angular isso vira `import`/`export`).

## Aula 03: modelo e listagem

- `interface Pessoa` descreve o formato do dado. `telefone?` é opcional.
- `type VinculoPessoa = 'aluno' | 'professor' | 'convidado'` é uma união de literais: o TypeScript recusa `'alunno'`. O desafio da aula era provocar esse erro de propósito e explicar a mensagem.
- No template, `@for (p of pessoas; track p.id)` repete o cartão, `@if/@else` trata o telefone ausente e `@empty` cobre a lista vazia. O `track` diz ao Angular como identificar cada item.

## Aula 04: a ficha de cadastro

- O modelo cresce por extensão: `PessoaCompleta extends Pessoa` (a `Pessoa` da aula 03 não muda), mais `Endereco` e `Rascunho`.
- `Rascunho = PessoaCompleta & { confirmarSenha: string }`: a confirmação existe só enquanto se digita e nunca é guardada.
- `CampoDoFormulario` usa `keyof` e `Omit`, e `ErrosPessoa = Partial<Record<CampoDoFormulario, string>>`. Se o modelo mudar, o tipo muda junto, e um nome de campo com erro de digitação não compila.
- `validadores.ts` tem funções genéricas (`obrigatorio`, `tamanhoEntre`, `quantidadeDeDigitos`) que sabem uma regra cada uma, e `validarFicha()` as combina. É ali que moram as regras que dependem de outro campo: passaporte para estrangeiro, telefone/matrícula/semestre conforme o vínculo, ingresso depois do nascimento, confirmação igual à senha, e-mail alternativo diferente do principal.
- No componente, `tocados` guarda quais campos já receberam `blur`. Sem isso a tela abriria com todas as mensagens vermelhas antes da primeira tecla.
- O botão Salvar fica desabilitado enquanto houver erro, e ao salvar o endereço é copiado (`{ ...endereco }`), para o próximo rascunho não alterar a pessoa já salva.
- Observação honesta: o enunciado completo (lista exata dos 31 campos) estava em um arquivo que não chegou, então a lista de campos foi reconstruída a partir dos slides.

## Pipes: formatar sem mexer no dado

A ideia central: o dado fica como o sistema precisa (`2026-11-20`, `71988887777`, `cartao`) e o pipe só muda o que aparece.

- `app.config.ts` ganhou `registerLocaleData(localePt)` e `LOCALE_ID: 'pt-BR'`, para datas, números e moeda saírem em português.
- Pipes prontos na lista de eventos: `date` (`dd/MM/yyyy`, com MM maiúsculo, porque `mm` é minuto), `uppercase` e `number`.
- Pipes próprios, gerados com `ng g p` e sem `any`:
  - `telefone`: tira tudo que não é dígito e monta `(71) 98888-7777`; se não reconhece, devolve como chegou.
  - `formaPagamento`: usa `Record<FormaPagamento, string>`. Se alguém criar uma forma nova e esquecer o rótulo, o TypeScript avisa.
  - `iniciais`: primeira letra do primeiro e do último nome, ignorando "de", "da", "do"...
  - `diasPara`: não usa `new Date('2026-11-20')` (leitura em UTC erra um dia em Salvador); monta as datas com `Date.UTC`. O `hoje` entra como parâmetro, o que permite testar a tabela em qualquer dia do ano.
- Do desafio: `titulo`, `resumo` (corta sem partir palavra) e `mascaraEmail`.
- Um pipe é pura função: entra um valor, sai outro. Por isso testar é simples (`new TelefonePipe().transform(...)`).
- As respostas das seis questões estão em `RESPOSTAS_PIPES.md`.

## Interceptors: o porteiro das requisições

Três chamadas reais: login, ver o perfil, buscar CEP. Só a segunda precisa do token.

- **Token:** o servidor gera (um JWT assinado); o Angular só guarda no `localStorage` e envia no header `Authorization: Bearer ...`. O conteúdo do JWT é legível por qualquer um, então nunca vai senha dentro dele.
- **`AuthService`:** `entrar` (POST no login, com `tap` para guardar o token), `perfil` (GET em `/auth/me`; o serviço não fala de token), `token()` e `sair()`.
- **`authInterceptor`** faz duas perguntas: tem token? A chamada vai para a nossa API (`req.url.startsWith(API_URL)`)? Só com "sim" nas duas ele faz `req.clone` com o header. A segunda pergunta impede que o token vá para o ViaCEP. É `clone` porque a requisição chega lacrada.
- **`erroInterceptor`** age na volta: se a resposta é 401, chama `auth.sair()`, redireciona para `/entrar` e repassa o erro com `throwError`. Todos os `inject()` ficam no topo, para evitar o erro NG0203.
- **`app.config.ts`:** `provideHttpClient(withInterceptors([authInterceptor, erroInterceptor]))`. Sem essa linha o arquivo existe, mas não roda, e não aparece erro nenhum.
- **`CepService`:** remove o traço, chama o ViaCEP e traduz o DTO (`localidade` vira `cidade`). Pegadinha: CEP inexistente volta com status 200 e `{ erro: true }`, então o `map` devolve `null` e a tela mostra "CEP não encontrado".
- **Telas:** `/entrar` (senha errada mostra a mensagem, a certa vai para `/perfil`) e `/perfil` (mostra "Olá, Emily" e tem a busca de CEP).
- **Segurança:** o interceptor organiza, mas quem protege é o servidor. Um token inventado é enviado sem questionamento e o servidor responde 401.
- Para o print da atividade, na aba Network: `auth/me` com `Authorization` e `viacep.com.br` sem `Authorization`.

## Como rodar e testar

```bash
npm install
ng serve --open
ng test
ng build
```

Login de treino da DummyJSON: usuário `emilys`, senha `emilyspass`.
