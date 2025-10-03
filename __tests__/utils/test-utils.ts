import { NextRequest } from 'next/server';

/**
 * Creates a mock NextRequest object with the given URL and options
 * @param url The URL for the request
 * @param options Additional options for the request
 * @returns A NextRequest object
 */
export function createMockRequest(url: string, options: RequestInit = {}): NextRequest {
  return new NextRequest(url, options);
}

/**
 * Creates a mock session object for testing
 * @param role The role of the user (Admin, Officer, Supervisor)
 * @returns A mock session object
 */
export function createMockSession(role: 'Admin' | 'Officer' | 'Supervisor' = 'Admin') {
  return {
    user: {
      id: '1',
      name: 'Test User',
      email: 'test@example.com',
      role,
    },
    expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  };
}

/**
 * Creates a mock NextRequest object with JSON body
 * @param url The URL for the request
 * @param body The JSON body for the request
 * @returns A NextRequest object
 */
export function createMockJsonRequest(url: string, body: any): NextRequest {
  return new NextRequest(url, {
    method: 'POST',
    body: JSON.stringify(body),
    headers: {
      'Content-Type': 'application/json',
    },
  });
}