describe('Home Page', () => {
  it('should login via Keycloak and show home page', () => {
    cy.visit('/');

    cy.origin('http://localhost:8080', () => {
      cy.get('#username').type('admin');
      cy.get('#password').type('admin');
      cy.get('input[type=submit]').click();
    });

    cy.url().should('eq', 'http://localhost:4200/');
    cy.contains('You are successfully authenticated with Keycloak');
  });
});
