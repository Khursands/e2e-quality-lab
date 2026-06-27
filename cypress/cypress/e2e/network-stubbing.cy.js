describe('cypress.io — Network stubbing', () => {
  it('waits on a real network request via intercept alias', () => {
    cy.intercept('GET', '**/comments/*').as('getComment');
    cy.visit('/commands/network-requests');
    cy.get('.network-btn').click();
    cy.wait('@getComment').its('response.statusCode').should('eq', 200);
  });

  it('stubs a response to drive a deterministic UI state', () => {
    cy.intercept('GET', '**/comments/*', {
      statusCode: 200,
      body: { id: 99, body: 'stubbed comment from the quality lab' },
    }).as('stubbed');

    cy.visit('/commands/network-requests');
    cy.get('.network-btn').click();
    cy.wait('@stubbed');
    cy.get('.network-comment').should('contain', 'stubbed comment from the quality lab');
  });

  it('asserts the outgoing request body on a POST', () => {
    cy.intercept('POST', '**/comments').as('postComment');
    cy.visit('/commands/network-requests');
    cy.get('.network-post').click();
    cy.wait('@postComment').then(({ request, response }) => {
      expect(request.body).to.have.property('name');
      expect(response.statusCode).to.eq(201);
    });
  });
});
