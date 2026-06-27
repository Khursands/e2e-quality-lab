/** Reusable commands demonstrating composition of Cypress primitives. */

// Fill a labelled text field by its visible label text.
Cypress.Commands.add('fillField', (label, value) => {
  cy.contains('label', label)
    .invoke('attr', 'for')
    .then((id) => cy.get(`#${id}`).clear().type(value));
});

// Assert the document URL path matches.
Cypress.Commands.add('atPath', (path) => {
  cy.location('pathname').should('eq', path);
});
