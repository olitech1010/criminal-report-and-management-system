import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { CrimeReportStatus } from '@prisma/client';

// Mock the getServerSession function
jest.mock('next-auth', () => ({
  getServerSession: jest.fn(),
}));

// Mock the prisma client
jest.mock('@/lib/prisma', () => ({
  prisma: {
    crimeReport: {
      findMany: jest.fn(),
      count: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
    investigationNote: {
      create: jest.fn(),
      findMany: jest.fn(),
    },
    auditLog: {
      create: jest.fn(),
    },
    $transaction: jest.fn((callback) => callback(prisma)),
  },
}));

// Import the route handlers
import { GET as getCrimeReports, POST as createCrimeReport } from '@/app/api/crime-reports/route';
import { GET as getCrimeReport, PUT as updateCrimeReport, DELETE as deleteCrimeReport } from '@/app/api/crime-reports/[id]/route';

describe('Crime Reports API', () => {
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

  describe('GET /api/crime-reports', () => {
    it('should return a list of crime reports', async () => {
      // Mock data
      const mockReports = [
        {
          id: '1',
          reportId: 'CR001',
          incidentType: 'Theft',
          incidentDescription: 'Stolen laptop',
          incidentDate: '2023-01-01T00:00:00.000Z',
          location: '123 Main St',
          reporterName: 'Jane Doe',
          reporterContact: '555-5678',
          reporterAddress: '456 Oak St',
          priority: 'High',
          status: CrimeReportStatus.Reported,
          assignedOfficerId: null,
          createdById: '1',
          createdAt: '2023-01-01T00:00:00.000Z',
          updatedAt: '2023-01-01T00:00:00.000Z',
        },
      ];

      // Mock prisma response
      (prisma.crimeReport.findMany as jest.Mock).mockResolvedValue(mockReports);
      (prisma.crimeReport.count as jest.Mock).mockResolvedValue(1);

      // Create mock request
      const request = new NextRequest('http://localhost:3000/api/crime-reports');
      
      // Call the handler
      const response = await getCrimeReports(request);
      const responseData = await response.json();

      // Assertions
      expect(response.status).toBe(200);
      expect(responseData.data).toEqual(mockReports);
      expect(responseData.pagination).toBeDefined();
      expect(responseData.pagination.totalCount).toBe(1);
    });

    it('should handle search and filters', async () => {
      // Mock data
      const mockReports = [
        {
          id: '1',
          reportId: 'CR001',
          incidentType: 'Theft',
          incidentDescription: 'Stolen laptop',
          incidentDate: '2023-01-01T00:00:00.000Z',
          location: '123 Main St',
          reporterName: 'Jane Doe',
          reporterContact: '555-5678',
          reporterAddress: '456 Oak St',
          priority: 'High',
          status: CrimeReportStatus.Reported,
          assignedOfficerId: null,
          createdById: '1',
          createdAt: '2023-01-01T00:00:00.000Z',
          updatedAt: '2023-01-01T00:00:00.000Z',
        },
      ];

      // Mock prisma response
      (prisma.crimeReport.findMany as jest.Mock).mockResolvedValue(mockReports);
      (prisma.crimeReport.count as jest.Mock).mockResolvedValue(1);

      // Create mock request with search params
      const request = new NextRequest(
        'http://localhost:3000/api/crime-reports?search=Theft&status=Reported&priority=High&page=1&limit=10'
      );
      
      // Call the handler
      const response = await getCrimeReports(request);
      const responseData = await response.json();

      // Assertions
      expect(response.status).toBe(200);
      expect(responseData.data).toEqual(mockReports);
      expect(prisma.crimeReport.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            OR: expect.arrayContaining([
              expect.objectContaining({
                incidentType: expect.objectContaining({
                  contains: 'Theft',
                  mode: 'insensitive',
                }),
              }),
            ]),
            status: CrimeReportStatus.Reported,
            priority: 'High',
          }),
        })
      );
    });

    it('should return 401 if not authenticated', async () => {
      // Mock unauthenticated session
      (getServerSession as jest.Mock).mockResolvedValue(null);

      // Create mock request
      const request = new NextRequest('http://localhost:3000/api/crime-reports');
      
      // Call the handler
      const response = await getCrimeReports(request);

      // Assertions
      expect(response.status).toBe(401);
    });
  });

  // Additional test cases would be added here for other endpoints
});