import { User } from '../../src/models/User';
import mongoose from 'mongoose';
import { connect, disconnect } from '../../src/config/database';

describe('User Model Test', () => {
  beforeAll(async () => {
    await connect();
  });

  afterAll(async () => {
    await User.deleteMany({});
    await disconnect();
  });

  it('should validate a valid user', async () => {
    const validUser = {
      email: 'test@example.com',
      password: 'Password123!',
      role: 'seller',
      name: 'Test User'
    };
    
    const user = new User(validUser);
    const savedUser = await user.save();
    
    expect(savedUser.email).toBe(validUser.email);
    expect(savedUser.role).toBe(validUser.role);
    expect(savedUser.name).toBe(validUser.name);
    expect(savedUser.password).not.toBe(validUser.password); // Password should be hashed
  });

  it('should fail validation for invalid user data', async () => {
    const invalidUser = {
      name: 'Test User',
      role: 'seller'
    };
    
    try {
      const user = new User(invalidUser);
      await user.save();
      fail('Should not save without required fields');
    } catch (error: any) {
      expect(error).toBeDefined();
      expect(error.errors.email).toBeDefined();
      expect(error.errors.password).toBeDefined();
    }
  });

  it('should hash password before saving', async () => {
    const user = new User({
      email: 'hash@example.com',
      password: 'Password123!',
      name: 'Hash Test',
      role: 'seller'
    });

    const savedUser = await user.save();
    expect(savedUser.password).not.toBe('Password123!');
    const isMatch = await savedUser.comparePassword('Password123!');
    expect(isMatch).toBe(true);
  });
});
