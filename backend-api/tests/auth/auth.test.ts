import request from 'supertest';
import { app } from '../../src/app';
import { User } from '../../src/models/User';
import { connect, disconnect } from '../../src/config/database';

describe('Authentication Tests', () => {
  beforeAll(async () => {
    await connect();
  });

  afterAll(async () => {
    await User.deleteMany({});
    await disconnect();
  });

  describe('POST /api/auth/register', () => {
    it('should create a new user', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'seller@example.com',
          password: 'Password123!',
          name: 'Test Seller',
          role: 'seller'
        });

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('token');
      expect(response.body.user).toHaveProperty('email', 'seller@example.com');
      expect(response.body.user).not.toHaveProperty('password');
    });

    it('should not create user with invalid data', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'invalid-email',
          password: '123',
          role: 'invalid-role'
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('errors');
    });
  });

  describe('POST /api/auth/login', () => {
    beforeAll(async () => {
      await User.deleteMany({});
      await User.create({
        email: 'login.test@example.com',
        password: 'Password123!',
        name: 'Test User',
        role: 'seller'
      });
    });

    it('should login with valid credentials', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'login.test@example.com',
          password: 'Password123!'
        });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('token');
      expect(response.body.user).toHaveProperty('email', 'login.test@example.com');
    });

    it('should reject invalid credentials', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'login.test@example.com',
          password: 'wrong-password'
        });

      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty('error');
    });
  });

  describe('Protected Routes', () => {
    let adminToken: string;
    let sellerToken: string;

    beforeAll(async () => {
      await User.deleteMany({});
      
      // Create admin user
      const admin = await User.create({
        email: 'admin.test@example.com',
        password: 'Password123!',
        name: 'Admin User',
        role: 'admin'
      });

      // Create seller user
      const seller = await User.create({
        email: 'seller.test@example.com',
        password: 'Password123!',
        name: 'Seller User',
        role: 'seller'
      });

      // Get tokens
      const adminResponse = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'admin@example.com',
          password: 'Password123!'
        });

      const sellerResponse = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'seller@example.com',
          password: 'Password123!'
        });

      adminToken = adminResponse.body.token;
      sellerToken = sellerResponse.body.token;
    });

    it('should allow admin to access admin routes', async () => {
      const response = await request(app)
        .get('/api/admin/dashboard')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
    });

    it('should not allow seller to access admin routes', async () => {
      const response = await request(app)
        .get('/api/admin/dashboard')
        .set('Authorization', `Bearer ${sellerToken}`);

      expect(response.status).toBe(403);
    });
  });
});
