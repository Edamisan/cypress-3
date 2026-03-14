describe('Automation Exercise Test', () => {

  it('Sign Up', () => {

    cy.visit('https://automationexercise.com/login')

    cy.get('[data-qa="signup-name"]').should('be.visible').type('Ebisemi Test')

    cy.get('[data-qa="signup-email"]').should('be.visible').type('ebisemijuolowoniyi@gmail.com')

    cy.get('[data-qa="signup-button"]').should('be.visible').click()

    cy.get('#id_gender2').should('be.visible').click()

    cy.get('[data-qa="password"]').should('be.visible').type('deborah')

    cy.get('[data-qa="days"]').select('10')

    cy.get('[data-qa="months"]').select('May')

    cy.get('[data-qa="years"]').select('1995')

    cy.get('[data-qa="first_name"]').should('be.visible').type('Ebisemi')

    cy.get('[data-qa="last_name"]').should('be.visible').type('Juolowoniyi')

    cy.get('[data-qa="company"]').should('be.visible').type('TestCompany')

    cy.get('[data-qa="address"]').should('be.visible').type('Ondo Address')

    cy.get('[data-qa="country"]').select('Nigeria')

    cy.get('[data-qa="state"]').should('be.visible').type('Ondo')

    cy.get('[data-qa="city"]').should('be.visible').type('Ilaje')

    cy.get('[data-qa="zipcode"]').should('be.visible').type('19954')

    cy.get('[data-qa="mobile_number"]').should('be.visible').type('08155753822')

    cy.get('[data-qa="create-account"]').should('be.visible').click()

    cy.get('b').should('contain', 'Account Created')

    cy.get('[data-qa="continue-button"]').should('be.visible').click()

  })


  it('Login', () => {

    cy.visit('https://automationexercise.com/login')

    cy.get('[data-qa="login-email"]').should('be.visible').type('ebisemijuolowoniyi@gmail.com')

    cy.get('[data-qa="login-password"]').should('be.visible').type('deborah')

    cy.get('[data-qa="login-button"]').should('be.visible').click()

    cy.contains('Logged in as').should('be.visible')

  })


  it('Add 5 Products to Cart', () => {

    cy.visit('https://automationexercise.com/products')

    cy.get('.product-overlay').should('exist')

    cy.get('.add-to-cart').eq(0).click()
    cy.contains('Continue Shopping').click()

    cy.get('.add-to-cart').eq(1).click()
    cy.contains('Continue Shopping').click()

    cy.get('.add-to-cart').eq(2).click()
    cy.contains('Continue Shopping').click()

    cy.get('.add-to-cart').eq(3).click()
    cy.contains('Continue Shopping').click()

    cy.get('.add-to-cart').eq(4).click()
    cy.contains('View Cart').click()

    cy.url().should('include', 'view_cart')

    cy.get('.cart_info_table').should('be.visible')

  })

})