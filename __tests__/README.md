# Testing Guide for Criminal Report and Record Keeping System

## Overview

This guide explains how to run tests and add new tests to the Criminal Report and Record Keeping System. The testing framework uses Jest and Supertest to test API endpoints.

## Running Tests

To run all tests:

```bash
npm test
```

To run tests in watch mode (tests will re-run when files change):

```bash
npm run test:watch
```

To run tests with coverage report:

```bash
npm run test:coverage
```

## Test Structure

Tests are organized in the `__tests__` directory with the following structure:

```
__tests__/
  api/
    criminal-records.test.ts  # Tests for criminal records API
    crime-reports.test.ts     # Tests for crime reports API
    # Add more API test files here
  utils/
    test-utils.ts            # Utility functions for testing
```

## Writing Tests

### API Tests

API tests should test the following aspects of each endpoint:

1. Authentication and authorization
2. Input validation
3. Successful operations
4. Error handling
5. Edge cases

### Example Test

```typescript
import { NextRequest } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { GET as getEndpoint } from '@/app/api/your-endpoint/route';
import { createMockSession } from '../utils/test-utils';

// Mock dependencies
jest.mock('next-auth', () => ({
  getServerSession: jest.fn(),
}));

jest.mock('@/lib/prisma', () => ({
  prisma: {
    yourModel: {
      findMany: jest.fn(),
      count: jest.fn(),
    },
    $transaction: jest.fn((callback) => callback(prisma)),
  },
}));

describe('Your API Endpoint', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (getServerSession as jest.Mock).mockResolvedValue(createMockSession('Admin'));
  });

  it('should return expected data', async () => {
    // Mock data
    const mockData = [{ id: '1', name: 'Test' }];
    (prisma.yourModel.findMany as jest.Mock).mockResolvedValue(mockData);
    (prisma.yourModel.count as jest.Mock).mockResolvedValue(1);

    // Create request
    const request = new NextRequest('http://localhost:3000/api/your-endpoint');
    
    // Call handler
    const response = await getEndpoint(request);
    const responseData = await response.json();

    // Assertions
    expect(response.status).toBe(200);
    expect(responseData.data).toEqual(mockData);
  });
});
```

## Best Practices

1. **Mock external dependencies**: Always mock external dependencies like Prisma, NextAuth, etc.
2. **Test edge cases**: Test both successful and error scenarios
3. **Clear mocks between tests**: Use `beforeEach` to reset mocks
4. **Test authorization**: Ensure endpoints check for proper authentication and authorization
5. **Use descriptive test names**: Make test names clear about what they're testing

## Adding New Tests

To add tests for a new API endpoint:

1. Create a new test file in the `__tests__/api/` directory
2. Import the route handler from your API endpoint
3. Mock any dependencies
4. Write tests for each HTTP method (GET, POST, PUT, DELETE)
5. Test both successful and error scenarios