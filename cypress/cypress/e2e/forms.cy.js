describe('cypress.io — Form interactions', () => {
  beforeEach(() => {
    cy.visit('/commands/actions');
  });

  it('types into and clears an email field', () => {
    cy.get('.action-email')
      .type('qa.lab@example.com')
      .should('have.value', 'qa.lab@example.com')
      .clear()
      .should('have.value', '');
  });

  it('submits a form and shows the success state', () => {
    cy.get('.action-form input[type="text"]').type('HALFOFF');
    cy.get('.action-form').submit();
    cy.get('.action-form').next().should('contain', 'Your form has been submitted!');
  });

  it('selects from a dropdown and checks a box', () => {
    cy.get('.action-select').select('apples');
    cy.get('.action-select').should('have.value', 'fr-apples');
    cy.get('.action-checkboxes [type="checkbox"]').not('[disabled]').first().check().should('be.checked');
  });
});
