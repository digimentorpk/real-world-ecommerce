const request = require('supertest');
const app = require('../src/server');

describe('API Endpoints', () => {
  test('GET / should return API info', async () => {
    const response = await request(app).get('/');
    expect(response.status).toBe(200);
    expect(response.body.message).toContain('E-commerce API');
  });
  
  test('POST /api/users/register should create user', async () => {
    const userData = {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123'
    };
    
    const response = await request(app)
      .post('/api/users/register')
      .send(userData);
      
    expect(response.status).toBe(201);
    expect(response.body.name).toBe('John Doe');
  });
});
