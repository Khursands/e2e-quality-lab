/** Credentials published by the SauceDemo sandbox. */
export const users = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
  problem: { username: 'problem_user', password: 'secret_sauce' },
} as const;

export const checkoutInfo = {
  firstName: 'Khursand',
  lastName: 'Tester',
  postalCode: '54000',
};
