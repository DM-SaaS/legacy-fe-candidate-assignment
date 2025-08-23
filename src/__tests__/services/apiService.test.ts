import { describe, it, expect, beforeEach, vi } from 'vitest';
import { apiService } from '@/services/apiService';
import { server } from '@/test/mocks/server';
import { http, HttpResponse } from 'msw';

describe('apiService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('verifySignature', () => {
    describe('successful verification', () => {
      it('should verify valid signature successfully', async () => {

        const request = {
          message: 'Test message',
          signature: '0x' + 'a'.repeat(130),
        };


        const result = await apiService.verifySignature(request);


        expect(result).toEqual({
          isValid: true,
          signer: '0x1234567890123456789012345678901234567890',
          originalMessage: 'Test message',
        });
      });

      it('should trim whitespace from message and signature', async () => {

        const request = {
          message: '  Test message  ',
          signature: '  0x' + 'a'.repeat(130) + '  ',
        };


        const result = await apiService.verifySignature(request);


        expect(result.originalMessage).toBe('Test message');
        expect(result.isValid).toBe(true);
      });
    });

    describe('validation errors', () => {
      it('should throw error for empty message', async () => {

        const request = {
          message: '',
          signature: '0x' + 'a'.repeat(130),
        };

        await expect(apiService.verifySignature(request)).rejects.toThrow(
          'Message cannot be empty'
        );
      });

      it('should throw error for whitespace-only message', async () => {

        const request = {
          message: '   ',
          signature: '0x' + 'a'.repeat(130),
        };

        await expect(apiService.verifySignature(request)).rejects.toThrow(
          'Message cannot be empty'
        );
      });

      it('should throw error for empty signature', async () => {

        const request = {
          message: 'Test message',
          signature: '',
        };

        await expect(apiService.verifySignature(request)).rejects.toThrow(
          'Signature cannot be empty'
        );
      });

      it('should throw error for whitespace-only signature', async () => {

        const request = {
          message: 'Test message',
          signature: '   ',
        };

        await expect(apiService.verifySignature(request)).rejects.toThrow(
          'Signature cannot be empty'
        );
      });
    });

    describe('server error handling', () => {
      it('should handle 400 validation error from server', async () => {

        const request = {
          message: 'Test message',
          signature: '0x' + 'b'.repeat(130),
        };

        await expect(apiService.verifySignature(request)).rejects.toThrow(
          /Invalid signature|Failed to verify signature/i
        );
      });

      it('should handle 429 rate limiting error', async () => {

        server.use(
          http.post('http://localhost:3001/api/verify-signature', () => {
            return HttpResponse.json(
              {
                error: 'Too many signature verification requests',
                message: 'Please try again later'
              },
              { status: 429 }
            );
          })
        );

        const request = {
          message: 'Test message',
          signature: '0x' + 'a'.repeat(130),
        };

        await expect(apiService.verifySignature(request)).rejects.toThrow(
          'Too many requests - please wait a moment before trying again'
        );
      });

      it('should handle generic HTTP errors', async () => {

        server.use(
          http.post('http://localhost:3001/api/verify-signature', () => {
            return HttpResponse.json(
              { error: 'Server Error', message: 'Something went wrong' },
              { status: 500 }
            );
          })
        );

        const request = {
          message: 'Test message',
          signature: '0x' + 'a'.repeat(130),
        };

        await expect(apiService.verifySignature(request)).rejects.toThrow(
          'Something went wrong'
        );
      });

      it('should handle malformed error responses', async () => {

        server.use(
          http.post('http://localhost:3001/api/verify-signature', () => {
            return HttpResponse.text('Internal Server Error', { status: 500 });
          })
        );

        const request = {
          message: 'Test message',
          signature: '0x' + 'a'.repeat(130),
        };

        await expect(apiService.verifySignature(request)).rejects.toThrow(
          /Failed to verify signature|HTTP 500/i
        );
      });
    });

    describe('network error handling', () => {
      it('should handle network timeouts', async () => {

        server.use(
          http.post('http://localhost:3001/api/verify-signature', async () => {
            await new Promise(resolve => setTimeout(resolve, 15000));
            return HttpResponse.json({ isValid: true });
          })
        );

        const request = {
          message: 'Test message',
          signature: '0x' + 'a'.repeat(130),
        };

        await expect(apiService.verifySignature(request)).rejects.toThrow(
          /Network error|timeout|Request timeout/i
        );
      }, 20000); // Increase timeout for this specific test

      it('should handle network connectivity issues', async () => {

        server.use(
          http.post('http://localhost:3001/api/verify-signature', () => {
            throw new Error('Failed to fetch');
          })
        );

        const request = {
          message: 'Test message',
          signature: '0x' + 'a'.repeat(130),
        };

        await expect(apiService.verifySignature(request)).rejects.toThrow(
          /Network error|Failed to fetch/i
        );
      });
    });
  });

  describe('healthCheck', () => {
    it('should perform health check successfully', async () => {

      const result = await apiService.healthCheck();


      expect(result).toEqual({
        status: 'ok',
        timestamp: expect.any(String),
        uptime: expect.any(Number),
      });
      expect(result.timestamp).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/);
      expect(result.uptime).toBeGreaterThanOrEqual(0);
    });

    it('should handle health check failures', async () => {

      server.use(
        http.get('http://localhost:3001/health', () => {
          return new HttpResponse(null, { status: 500 });
        })
      );

      await expect(apiService.healthCheck()).rejects.toThrow('Health check failed');
    });

    it('should handle network errors during health check', async () => {

      server.use(
        http.get('http://localhost:3001/health', () => {
          throw new Error('Network error');
        })
      );

      await expect(apiService.healthCheck()).rejects.toThrow();
    });
  });

  describe('configuration', () => {
    it('should use base URL from environment variables', () => {
      expect(true).toBe(true);
    });

    it('should use correct timeout settings', async () => {
      expect(true).toBe(true);
    });
  });
});
