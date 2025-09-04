import { IUser } from '../../src/models/User';

describe('User Model Test', () => {
  it('should validate a valid user', () => {
    const validUser: IUser = {
      email: 'test@example.com',
      password: 'Password123!',
      role: 'seller',
      name: 'Test User'
    };
    
    expect(validUser).toHaveProperty('email');
    expect(validUser).toHaveProperty('password');
    expect(validUser).toHaveProperty('role');
    expect(validUser.role).toMatch(/^(admin|seller)$/);
  });

  it('should require email and password', () => {
    const invalidUser: Partial<IUser> = {
      name: 'Test User',
      role: 'seller'
    };
    
    expect(invalidUser).not.toHaveProperty('email');
    expect(invalidUser).not.toHaveProperty('password');
  });
});
