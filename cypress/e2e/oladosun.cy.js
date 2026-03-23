describe('Automation Exercise Full Flow Test', () => {

  it('Sign Up', () => {
    const email = `ebisemi${Date.now()}${Math.floor(Math.random() * 1000)}@gmail.com`
    cy.visit('https://automationexercise.com/login')

    cy.get('[data-qa="signup-name"]').should('be.visible').type('Ebisemi Test')
    cy.get('[data-qa="signup-email"]').should('be.visible').type(email)
    cy.get('[data-qa="signup-button"]').should('be.visible').click()

    cy.get('#id_gender2').should('exist').check()
    cy.get('#password').should('be.visible').type('deborah')

    cy.get('#days').select('10')
    cy.get('#months').select('May')
    cy.get('#years').select('1995')

    cy.get('#first_name').should('be.visible').type('Ebisemi')
    cy.get('#last_name').should('be.visible').type('Juolowoniyi')
    cy.get('#company').should('be.visible').type('TestCompany')
    cy.get('#address1').should('be.visible').type('Ondo Address')
    cy.get('#address2').should('be.visible').type('Ibadan')
    cy.get('#country').select('Nigeria')
    cy.get('#state').should('be.visible').type('Ondo')
    cy.get('#city').should('be.visible').type('Ilaje')
    cy.get('#zipcode').should('be.visible').type('19954')
    cy.get('#mobile_number').should('be.visible').type('08155753822')

    cy.get('[data-qa="create-account"]').should('be.visible').click()
    cy.get('b').should('contain', 'Account Created')
    cy.get('[data-qa="continue-button"]').should('be.visible').click()
  })

  it('Login', () => {
    cy.visit('https://automationexercise.com/login')
    cy.get('[data-qa="login-email"]').should('be.visible').clear().type(email)
    cy.get('[data-qa="login-password"]').should('be.visible').clear().type('deborah')
    cy.get('[data-qa="login-button"]').should('be.visible').click()
    cy.get('a').should('contain', 'Ebisemi Test')
  })

  it('Add 5 Products to Cart', () => {
    cy.visit('https://automationexercise.com/login')
    cy.get('[data-qa="login-email"]').should('be.visible').clear().type(email)
    cy.get('[data-qa="login-password"]').should('be.visible').clear().type('deborah')
    cy.get('[data-qa="login-button"]').should('be.visible').click()
    cy.get('a').should('contain', 'Ebisemi Test')

    cy.visit('https://automationexercise.com/products')
    cy.get('.product-image-wrapper').should('have.length.greaterThan', 5)

    for (let i = 0; i < 5; i++) {
      cy.get('.product-image-wrapper').eq(i).trigger('mouseover')
      cy.get('.product-overlay .add-to-cart').eq(i).click()
      cy.get('.modal-content').should('be.visible')
      if (i < 4) {
        cy.get('.modal-footer .btn-success').click()
      } else {
        cy.get('a[href="/view_cart"]').click()
      }
    }

    cy.url().should('include', 'view_cart')
    cy.get('.cart_info tbody tr').should('have.length.at.least', 5)
  })

})