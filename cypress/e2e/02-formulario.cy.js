// Spec 02 — Formulário de cadastro: preencher e validar.
// Ensina: preencher vários campos, submeter e validar mensagens
// de sucesso e de erro de validação.

describe('Formulário de cadastro', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('cadastra com nome e e-mail válidos', () => {
    cy.get('[data-testid="cad-nome"]').type('Sávio Costa')
    cy.get('[data-testid="cad-email"]').type('savio@exemplo.com')
    cy.get('[data-testid="btn-cadastrar"]').click()

    cy.get('[data-testid="cad-sucesso"]')
      .should('be.visible')
      .and('contain', 'Cadastro realizado com sucesso')
  })

  it('mostra erro quando o e-mail é inválido', () => {
    cy.get('[data-testid="cad-nome"]').type('Sávio Costa')
    cy.get('[data-testid="cad-email"]').type('email-sem-arroba')
    cy.get('[data-testid="btn-cadastrar"]').click()

    cy.get('[data-testid="cad-erro"]')
      .should('be.visible')
      .and('contain', 'Preencha nome e um e-mail válido')
  })

  it('mostra erro quando o nome fica vazio', () => {
    cy.get('[data-testid="cad-email"]').type('savio@exemplo.com')
    cy.get('[data-testid="btn-cadastrar"]').click()

    cy.get('[data-testid="cad-erro"]').should('be.visible')
  })
})
