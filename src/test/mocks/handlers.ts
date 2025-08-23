import { http, HttpResponse } from 'msw';

const API_BASE_URL = 'http://localhost:3001';

export const handlers = [
  http.get(`${API_BASE_URL}/health`, () => {
    return HttpResponse.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: 123.45,
    });
  }),

  http.post(`${API_BASE_URL}/api/verify-signature`, async ({ request }) => {
    const body = await request.json() as { message: string; signature: string };
    
    if (body.signature === '0x' + 'a'.repeat(130)) {
      return HttpResponse.json({
        isValid: true,
        signer: '0x1234567890123456789012345678901234567890',
        originalMessage: body.message,
      });
    }
    
    if (body.signature === '0x' + 'b'.repeat(130)) {
      return HttpResponse.json({
        isValid: false,
        signer: null,
        originalMessage: body.message,
        error: 'Invalid signature',
      }, { status: 400 });
    }
    
    if (!body.message || !body.signature) {
      return HttpResponse.json({
        isValid: false,
        signer: null,
        originalMessage: body.message || '',
        error: 'Validation error: Message and signature are required',
      }, { status: 400 });
    }
    
    return HttpResponse.json({
      isValid: true,
      signer: '0x1234567890123456789012345678901234567890',
      originalMessage: body.message,
    });
  }),

  http.post(`${API_BASE_URL}/api/verify-signature`, async ({ request }) => {
    const headers = request.headers;
    if (headers.get('x-test-rate-limit') === 'true') {
      return HttpResponse.json({
        error: 'Too many signature verification requests',
        message: 'Please try again later'
      }, { status: 429 });
    }
  }),
];
