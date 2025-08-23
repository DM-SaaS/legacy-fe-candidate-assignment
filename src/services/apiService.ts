interface VerificationRequest {
  message: string;
  signature: string;
}

interface VerificationResponse {
  isValid: boolean;
  signer: string | null;
  originalMessage: string;
  error?: string;
}

interface HealthCheckResponse {
  status: string;
  timestamp: string;
  uptime: number;
}

interface ApiError {
  error: string;
  message: string;
}

class ApiService {
  private baseUrl: string;
  private timeout: number;

  constructor() {
    this.baseUrl = (import.meta as any).env?.VITE_API_BASE_URL || 'http://localhost:3001';
    this.timeout = 10000; // 10 seconds
  }

  private async fetchWithTimeout(url: string, options: RequestInit = {}): Promise<Response> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      return response;
    } catch (error) {
      clearTimeout(timeoutId);
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error('Request timeout - please try again');
      }
      throw error;
    }
  }

  async verifySignature(request: VerificationRequest): Promise<VerificationResponse> {
    try {
      // Validate input
      if (!request.message?.trim()) {
        throw new Error('Message cannot be empty');
      }
      if (!request.signature?.trim()) {
        throw new Error('Signature cannot be empty');
      }

      const response = await this.fetchWithTimeout(`${this.baseUrl}/api/verify-signature`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: request.message.trim(),
          signature: request.signature.trim(),
        }),
      });

      if (!response.ok) {
        if (response.status === 429) {
          throw new Error('Too many requests - please wait a moment before trying again');
        }
        
        const errorData: ApiError = await response.json().catch(() => ({
          error: 'Unknown Error',
          message: `HTTP ${response.status}: ${response.statusText}`
        }));
        
        throw new Error(errorData.message || 'Failed to verify signature');
      }

      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Network error - please check your connection');
    }
  }

  async healthCheck(): Promise<HealthCheckResponse> {
    try {
      const response = await this.fetchWithTimeout(`${this.baseUrl}/health`);
      if (!response.ok) {
        throw new Error('Health check failed');
      }
      return await response.json();
    } catch (error) {
      console.error('Health check failed:', error);
      throw error;
    }
  }
}

export const apiService = new ApiService();
export type { VerificationRequest, VerificationResponse, ApiError };
