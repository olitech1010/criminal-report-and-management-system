import { NextRequest, NextResponse } from 'next/server';
import { createMocks } from 'node-mocks-http';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';

// Mock the getServerSession function
jest.mock('next-auth', () => ({
  getServerSession: jest.fn(),
}));

// Mock the prisma client
jest.mock('@/lib/prisma', () => ({
  prisma: {
    criminalRecord: {
      findMany: jest.fn(),
      count: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
    offense: {
      createMany: jest.fn(),
      deleteMany: jest.fn(),
    },
    auditLog: {
      create: jest.fn(),
    },
    $transaction: jest.fn((callback) => callback(prisma)),
  },
}));

// Import the route handlers
import { GET as getCriminalRecords, POST as createCriminalRecord } from '@/app/api/criminal-records/route';
import { GET as getCriminalRecord, PUT as updateCriminalRecord, DELETE as deleteCriminalRecord } from '@/app/api/criminal-records/[id]/route';

describe('Criminal Records API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    
    // Mock authenticated admin session
    (getServerSession as jest.Mock).mockResolvedValue({
      user: {
        id: '1',
        name: 'Admin User',
        email: 'admin@example.com',
        role: 'Admin',
      },
    });
  });

  describe('GET /api/criminal-records', () => {
    it('should return a list of criminal records', async () => {
      // Mock data
      const mockRecords = [
        {
          id: '1',
          recordId: 'CR001',
          firstName: 'John',
          lastName: 'Doe',
          dateOfBirth: '1990-01-01T00:00:00.000Z',
          gender: 'Male',
          nationalId: '123456789',
          address: '123 Main St',
          phoneNumber: '555-1234',
          createdAt: '2023-01-01T00:00:00.000Z',
          updatedAt: '2023-01-01T00:00:00.000Z',
          offenses: [],
        },
      ];

      // Mock prisma response
      (prisma.criminalRecord.findMany as jest.Mock).mockResolvedValue(mockRecords);
      (prisma.criminalRecord.count as jest.Mock).mockResolvedValue(1);

      // Create mock request
      const request = new NextRequest('http://localhost:3000/api/criminal-records');
      
      // Call the handler
      const response = await getCriminalRecords(request);
      const responseData = await response.json();

      // Assertions
      expect(response.status).toBe(200);
      expect(responseData.data).toEqual(mockRecords);
      expect(responseData.pagination).toBeDefined();
      expect(responseData.pagination.totalCount).toBe(1);
    });

    it('should handle search and filters', async () => {
      // Mock data
      const mockRecords = [
        {
          id: '1',
          recordId: 'CR001',
          firstName: 'John',
          lastName: 'Doe',
          dateOfBirth: '1990-01-01T00:00:00.000Z',
          gender: 'Male',
          nationalId: '123456789',
          address: '123 Main St',
          phoneNumber: '555-1234',
          createdAt: '2023-01-01T00:00:00.000Z',
          updatedAt: '2023-01-01T00:00:00.000Z',
          offenses: [],
        },
      ];

      // Mock prisma response
      (prisma.criminalRecord.findMany as jest.Mock).mockResolvedValue(mockRecords);
      (prisma.criminalRecord.count as jest.Mock).mockResolvedValue(1);

      // Create mock request with search params
      const request = new NextRequest('http://localhost:3000/api/criminal-records?search=John&page=1&limit=10');
      
      // Call the handler
      const response = await getCriminalRecords(request);
      const responseData = await response.json();

      // Assertions
      expect(response.status).toBe(200);
      expect(responseData.data).toEqual(mockRecords);
      expect(prisma.criminalRecord.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            OR: expect.arrayContaining([
              expect.objectContaining({
                firstName: expect.objectContaining({
                  contains: 'John',
                  mode: 'insensitive',
                }),
              }),
            ]),
          }),
        })
      );
    });

    it('should return 401 if not authenticated', async () => {
      // Mock unauthenticated session
      (getServerSession as jest.Mock).mockResolvedValue(null);

      // Create mock request
      const request = new NextRequest('http://localhost:3000/api/criminal-records');
      
      // Call the handler
      const response = await getCriminalRecords(request);

      // Assertions
      expect(response.status).toBe(401);
    });
  });

  // Additional test cases would be added here for other endpoints
});