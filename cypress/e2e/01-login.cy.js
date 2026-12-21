// Spec 01 — Login: sucesso e erro.
// Ensina: cy.visit, cy.get por data-testid, .type, .click, .should('be.visible')
// e o comando customizado cy.login() (support/commands.js).

describe('Login', () => {
  it('entra com usuário e senha corretos', () => {
    cy.login() // usa o comando customizado (aluno / cypress123)
    cy.get('[data-testid="login-sucesso"]')
      .should('be.visible')
      .and('contain', 'Login realizado com sucesso')
    cy.get('[data-testid="login-erro"]').should('not.be.visible')
  })

  it('mostra erro com senha errada', () => {
    cy.login('aluno', 'senha-errada')
    cy.get('[data-testid="login-erro"]')
      .should('be.visible')
      .and('contain', 'Usuário ou senha inválidos')
    cy.get('[data-testid="login-sucesso"]').should('not.be.visible')
  })
})
