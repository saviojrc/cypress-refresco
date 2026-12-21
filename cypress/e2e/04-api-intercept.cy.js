// Spec 04 — API simulada com cy.intercept + fixture.
// Ensina: interceptar uma chamada HTTP antes de ela acontecer,
// responder com dados de uma fixture (cypress/fixtures/itens.json),
// esperar a chamada com cy.wait('@alias') e validar o que a tela renderizou.
// Sem o intercept, o botão mostraria "API indisponível" — a API é simulada.

describe('API simulada com intercept', () => {
  it('carrega os itens da fixture quando clica no botão', () => {
    // 1) Registra o intercept ANTES da ação que dispara a chamada.
    cy.intercept('GET', '**/api/itens', { fixture: 'itens.json' }).as('getItens')

    cy.visit('/')
    cy.get('[data-testid="btn-carregar-api"]').click()

    // 2) Espera a chamada interceptada acontecer.
    cy.wait('@getItens').its('response.statusCode').should('eq', 200)

    // 3) Valida o que a página renderizou a partir da fixture.
    cy.get('[data-testid="item-api"]').should('have.length', 3)
    cy.get('[data-testid="item-api"]').eq(0).should('contain', 'API — Item A')
    cy.get('[data-testid="item-api"]').eq(2).should('contain', 'API — Item C')
    cy.get('[data-testid="api-erro"]').should('not.be.visible')
  })
})
