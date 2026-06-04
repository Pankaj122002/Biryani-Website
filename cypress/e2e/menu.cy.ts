describe('Menu Page & Cart Integration', () => {
  beforeEach(() => {
    cy.visit('/menu')
  })

  it('should display menu items', () => {
    cy.contains('Our Menu').should('be.visible')
    cy.get('app-food-card').should('have.length', 3)
    
    // Verify specific items exist
    cy.contains('Half Plate Biryani')
    cy.contains('Full Plate Biryani')
    cy.contains('Chaap')
  })

  it('should add items to cart and show sticky cart bar', () => {
    // Cart should be empty initially (sticky bar hidden from DOM via *ngIf)
    cy.get('.sticky-cart-bar').should('not.exist')
    
    // Add Half Plate Biryani to cart
    cy.contains('.card', 'Half Plate Biryani').contains('button', 'Add to Cart').click()
    
    // Verify sticky cart bar appears with correct total
    cy.get('.sticky-cart-bar').should('have.class', 'show')
    cy.get('.sticky-cart-bar .badge').should('contain', '1')
    cy.get('.sticky-cart-bar').contains('₹30')
    
    // Add Chaap to cart
    cy.contains('.card', 'Chaap').contains('button', 'Add to Cart').click()
    
    // Verify sticky cart bar updates
    cy.get('.sticky-cart-bar .badge').should('contain', '2')
    cy.get('.sticky-cart-bar').contains('₹50') // 30 + 20
    
    // Test increment quantity directly on food card
    cy.contains('.card', 'Chaap').contains('button', '+').click()
    cy.get('.sticky-cart-bar .badge').should('contain', '3')
    cy.get('.sticky-cart-bar').contains('₹70') // 30 + 40
  })
})
