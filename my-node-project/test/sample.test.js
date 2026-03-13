const request = require('supertest');
const app = require('../src/index'); // Adjust the path if necessary

describe('Sample API Tests', () => {
    it('should return sample data', async () => {
        const response = await request(app).get('/api/sample'); // Adjust the route if necessary
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('data'); // Adjust based on expected response structure
    });

    // Add more tests as needed
});