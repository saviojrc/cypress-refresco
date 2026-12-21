# Cypress Refresco

Repositório de **estudos** para refrescar Cypress: testes E2E e de API contra uma página de prática própria.

> **Importante:** isto é um repositório de estudos/refresco de ferramenta. Não representa experiência profissional — é material de prática.

## Página de prática (GitHub Pages)

A página que os testes exercitam está publicada em:

**https://saviojrc.github.io/cypress-refresco/**

Abra no navegador para conhecer: login, lista de itens, formulário de cadastro e um botão que chama uma "API" (simulada no teste 04).

- Usuário de prática: `aluno`
- Senha de prática: `cypress123`

O `baseUrl` do Cypress (`cypress.config.js`) já aponta para essa URL pública, então os testes rodam contra o Pages sem nenhum servidor local.

A fonte da página fica em `app/index.html` (no GitHub, ela é publicada a partir da branch `gh-pages`, que contém a mesma página na raiz).

## Pré-requisitos

- Node.js 18 ou superior (com npm)

## Como instalar

```bash
git clone https://github.com/saviojrc/cypress-refresco.git
cd cypress-refresco
npm install
```

## Como rodar

Modo interativo (abre a janela do Cypress):

```bash
npm run cy:open
```

Modo headless (roda tudo no terminal):

```bash
npm run cy:run
```

### Opcional: rodar contra a página local

```bash
npm run serve
# em outro terminal:
npx cypress run --config baseUrl=http://localhost:3000
```

## O que cada spec ensina

| Spec | Arquivo | O que pratica |
|---|---|---|
| 01 | `cypress/e2e/01-login.cy.js` | `cy.visit`, `cy.get` por `data-testid`, `.type`, `.click`, `.should('be.visible')` e comando customizado `cy.login()` — cenários de sucesso e de erro |
| 02 | `cypress/e2e/02-formulario.cy.js` | Preencher formulário, submeter e validar mensagens de sucesso e de erro de validação |
| 03 | `cypress/e2e/03-lista.cy.js` | Selecionar vários elementos, `.should('have.length', n)`, `.eq(índice)` e `.should('contain', texto)` |
| 04 | `cypress/e2e/04-api-intercept.cy.js` | `cy.intercept` com fixture (`cypress/fixtures/itens.json`), alias + `cy.wait('@alias')` e validação do que a tela renderizou |

Estrutura de apoio:

- `cypress/support/commands.js` — comando customizado `cy.login(usuario, senha)`.
- `cypress/fixtures/itens.json` — dados simulados da "API".
- Todos os seletores usam **`data-testid`** (um ponto só de locator, no espírito do Page Object Model).

## Mapa rápido — Cypress × Selenium

Para estudar comparando com o que você já domina em Selenium:

| Ação | Selenium (WebDriver) | Cypress |
|---|---|---|
| Abrir página | `driver.get(url)` | `cy.visit(url)` |
| Localizar elemento | `driver.findElement(By.css(...))` | `cy.get('...')` |
| Clicar | `element.click()` | `.click()` |
| Digitar | `element.sendKeys('texto')` | `.type('texto')` |
| Ler texto | `element.getText()` | `.should('contain', 'texto')` |
| Esperar elemento visível | `WebDriverWait` + `visibilityOf` | `.should('be.visible')` (espera automática, com retry) |
| Esperar condição | `WebDriverWait` + `ExpectedConditions` | `.should(...)` — o Cypress repete a asserção até passar ou estourar o timeout |
| Vários elementos | `driver.findElements(...)` | `cy.get('...')` (retorna todos) + `.eq(i)` / `.first()` |
| Esperar requisição de rede | (não é nativo — precisa de proxy/extra) | `cy.intercept(...)` + `cy.wait('@alias')` |
| Asserção | `assertEquals` / AssertJ etc. | `.should('eq' / 'contain' / 'have.length', ...)` |
| Antes de cada teste | `@BeforeEach` / `setUp()` | `beforeEach(() => { ... })` |
| Massa de dados | arquivos lidos pelo código do teste | fixtures em `cypress/fixtures/` + `cy.fixture('nome')` |

Diferença-chave de modelo mental: no Cypress não existe "achar o elemento e guardar numa variável" como no Selenium — os comandos entram numa **fila assíncrona** e cada `.should()` já vem com **retry automático**. Por isso nada de `Thread.sleep`: o Cypress espera por você.
