describe('cypress.io — Navigation & assertions', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('lands on the kitchen-sink home page', () => {
    cy.contains('h1', 'Kitchen Sink').should('be.visible');
  });

  it('navigates to the commands → querying section', () => {
    cy.contains('a', 'querying').click();
    cy.atPath('/commands/querying');
    cy.get('#query-btn').should('contain', 'Button');
  });

  it('demonstrates resilient text + attribute querying', () => {
    cy.visit('/commands/querying');
    cy.get('.query-form input:first').should('have.attr', 'placeholder', 'Email');
    cy.contains('.query-button', 'Button').should('have.attr', 'id', 'query-btn');
  });
});
