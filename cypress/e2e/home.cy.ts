describe('Home Page', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('should load the hero section correctly', () => {
    cy.contains('h1', 'Badshah Veg Biryani')
    cy.contains('Muradnagar Ki Famous Veg Biryani')
    cy.contains('a', 'Call Now').should('have.attr', 'href').and('include', 'tel:')
    cy.contains('a', 'Order on WhatsApp').should('have.attr', 'href').and('include', 'wa.me')
  })

  it('should have working navigation links', () => {
    cy.get('.navbar-nav').contains('Menu').click()
    cy.url().should('include', '/menu')
    
    cy.go('back')
    cy.location('pathname').should('eq', '/')
    cy.get('.navbar-nav').contains('Gallery').click()
    cy.url().should('include', '/gallery')
  })

  it('should render Signature Dishes', () => {
    cy.contains('Our Signature Dishes').should('be.visible')
    cy.get('.premium-card').should('have.length.at.least', 3)
  })
})
