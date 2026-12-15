// Public test accounts provided by saucedemo.com
export const PASSWORD = 'secret_sauce';

export const USERS = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
  problem: 'problem_user',
} as const;

export const CUSTOMER = {
  firstName: 'Gabriel',
  lastName: 'Tester',
  postalCode: '20000-000',
};

export const PRODUCTS = {
  backpack: 'sauce-labs-backpack',
  bikeLight: 'sauce-labs-bike-light',
  boltTShirt: 'sauce-labs-bolt-t-shirt',
} as const;
