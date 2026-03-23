import {elements} from '../fixtures/selector'
describe('PAGE OBJECT PRACTICE', () => {
  beforeEach(() => {
    cy.visit('/')
  })
  it('register flow', () => {
    // cy.get(elements.registerField).click()
    cy.get(elements.firstNameField).type('abisola')
    cy.get(elements.lastNameField).should('be.visible').type('edamisan')
    cy.get(elements.addressField).should('be.visible').type('gbagada')
    cy.get(elements.city).should('be.visible').type('lagos')
    cy.get(elements.state).should('be.visible').type('lagos')
    cy.get(elements.zipCode).should('be.visible').type('100001')
  })
})