import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../../app.js';

describe('GET /health', () => {
  describe('successful health check', () => {
    it('should return health status with correct structure', async () => {
      // Act
      const response = await request(app)
        .get('/health')
        .expect(200);

      // Assert
      expect(response.body).toEqual({
        status: 'ok',
        timestamp: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/),
        uptime: expect.any(Number),
      });
    });

    it('should return valid timestamp in ISO format', async () => {
      // Act
      const response = await request(app)
        .get('/health')
        .expect(200);

      // Assert
      const timestamp = new Date(response.body.timestamp);
      expect(timestamp.toISOString()).toBe(response.body.timestamp);
      expect(timestamp.getTime()).toBeGreaterThan(0);
    });

    it('should return positive uptime', async () => {
      // Act
      const response = await request(app)
        .get('/health')
        .expect(200);

      // Assert
      expect(response.body.uptime).toBeGreaterThanOrEqual(0);
      expect(typeof response.body.uptime).toBe('number');
    });

    it('should have correct content type', async () => {
      // Act
      const response = await request(app)
        .get('/health')
        .expect(200);

      // Assert
      expect(response.headers['content-type']).toMatch(/application\/json/);
    });
  });

  describe('consistency', () => {
    it('should return consistent status across multiple requests', async () => {
      // Act
      const response1 = await request(app).get('/health').expect(200);
      const response2 = await request(app).get('/health').expect(200);

      // Assert
      expect(response1.body.status).toBe('ok');
      expect(response2.body.status).toBe('ok');
      expect(response1.body.status).toBe(response2.body.status);
    });

    it('should show increasing uptime over time', async () => {
      // Act
      const response1 = await request(app).get('/health').expect(200);
      
      // Wait a small amount of time
      await new Promise(resolve => setTimeout(resolve, 10));
      
      const response2 = await request(app).get('/health').expect(200);

      // Assert
      expect(response2.body.uptime).toBeGreaterThanOrEqual(response1.body.uptime);
    });
  });

  describe('HTTP methods', () => {
    it('should only accept GET requests', async () => {
      // Test POST
      await request(app)
        .post('/health')
        .expect(404); // Should not match the route

      // Test PUT  
      await request(app)
        .put('/health')
        .expect(404); // Should not match the route

      // Test DELETE
      await request(app)
        .delete('/health')
        .expect(404); // Should not match the route
    });
  });

  describe('CORS headers', () => {
    it('should include proper CORS headers', async () => {
      // Act
      const response = await request(app)
        .get('/health')
        .expect(200);

      // Assert
      expect(response.headers['access-control-allow-origin']).toBeDefined();
    });
  });
});
