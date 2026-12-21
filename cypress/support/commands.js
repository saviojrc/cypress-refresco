// Comandos customizados.
// Padrão: todos os seletores usam data-testid (locator num ponto só).

// Faz login na página de prática.
// Uso: cy.login()  ou  cy.login('outro', 'senha')
Cypress.Commands.add('login', (usuario = 'aluno', senha = 'cypress123') => {
  cy.visit('/')
  cy.get('[data-testid="login-usuario"]').type(usuario)
  cy.get('[data-testid="login-senha"]').type(senha)
  cy.get('[data-testid="btn-entrar"]').click()
})
