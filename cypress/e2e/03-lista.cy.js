// Spec 03 — Lista de itens.
// Ensina: selecionar vários elementos com o mesmo data-testid,
// contar (.should('have.length')), pegar um item por índice (.eq)
// e validar textos (.contain).

describe('Lista de itens', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('mostra exatamente 4 itens', () => {
    cy.get('[data-testid="lista-itens"]').should('be.visible')
    cy.get('[data-testid="item"]').should('have.length', 4)
  })

  it('contém os itens esperados', () => {
    cy.get('[data-testid="item"]').eq(0).should('contain', 'Selenium')
    cy.get('[data-testid="item"]').eq(1).should('contain', 'Cypress')
    cy.get('[data-testid="item"]').eq(2).should('contain', 'Pytest')
    cy.get('[data-testid="item"]').eq(3).should('contain', 'Rest Assured')
  })
})
