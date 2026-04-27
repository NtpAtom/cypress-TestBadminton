Cypress.on('uncaught:exception', (err, runnable) => {
  return false
})

describe('template spec', () => {
  beforeEach(() => {
    cy.intercept({ resourceType: /xhr|fetch/ }, (req) => {
      if (req.url.includes('stripe') || req.url.includes('deploy_status')) {
        req.log = false
      }
    })
    const webURl = "http://52.62.39.6/login"
    cy.visit(webURl)
    cy.get('#user_email').type('test1@gmail.com')
    cy.get('#user_password').type('123456')
    cy.get('.login-submit-btn').click()
    cy.url().should('include', '/booking')
  })

  it('TC-BOOK-1.1', () => {
    cy.get('#branch').click().type('test')
    cy.get('.MuiAutocomplete-option')
      .contains('test')
      .click()
    cy.get('#branch').should('have.value', 'test')
    cy.get('#date')
      .should('be.enabled')
      .clear()
      .type('2026-04-17')
    cy.get('#startTime')
      .click()
    cy.get('[data-value="10:00"]').click()
    cy.get('#endTime').click()
    cy.get('[data-value="11:00"]').click()
  })


})