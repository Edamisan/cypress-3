import {elements, login} from '../fixtures/olamide'
describe('POM',()=>{
    beforeEach(()=>{
      cy.visit('/') 
    })
    it('sign up',()=>{
        cy.get(elements.Registerfield).should('be.visible').click()
        cy.get(elements.Firstnamefield).should('be.visible').and('be.empty').type('olamide')
        cy.get(elements.Lastnamefield).should('be.visible').and('be.empty').type('oloye')
        cy.get(elements.Adressfield).should('be.visible').and('be.empty').type('gbagada')
        cy.get(elements.City).should('be.visible').and('be.empty').type('Lagos')
        cy.get(elements.State).should('be.visible').and('be.empty').type('Lagos')
        cy.get(elements.Zipcode).should('be.visible').and('be.empty').type('234')
        cy.get(elements.Phonenumber).should('be.visible').and('be.empty').type('08155357822')
        cy.get(elements.SSN).should('be.visible').and('be.empty').type('2234')
        cy.get(elements.Username).should('be.visible').and('be.empty').type('edamisan@1')
        cy.get(elements.Password).should('be.visible').and('be.empty').type('Oreoluwa@12')
        cy.get(elements.Comfirmpassword).should('be.visible').and('be.empty').type('Oreoluwa@12')
        cy.get(elements.Registerbutton).should('be.visible').click()
    })
     it('login',()=>{
        cy.get(login.usernamefield).should('be.visible').and('be.empty').type('olamide')
        cy.get(login.Passwordfield).should('be.visible').and('be.empty').type('Oreoluwa@12')
        cy.get(login.Loginbutton).should('be.visible').click()
     })  
        })  
