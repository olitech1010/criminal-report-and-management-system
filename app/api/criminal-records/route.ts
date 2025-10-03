import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

// Define validation schema for criminal record creation
const criminalRecordSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  middleName: z.string().optional(),
  dateOfBirth: z.string().optional().transform(val => val ? new Date(val) : undefined),
  gender: z.enum(['Male', 'Female', 'Other']).optional(),
  nationality: z.string().default('Ghanaian'),
  idNumber: z.string().optional(),
  address: z.string().optional(),
  phone: z.string().optional(),
  occupation: z.string().optional(),
  fingerprintData: z.string().optional(),
  photoUrl: z.string().optional(),
  offenses: z.array(
    z.object({
      offenseType: z.string(),
      offenseDescription: z.string().optional(),
      offenseDate: z.string().transform(val => new Date(val)),
      location: z.string().optional(),
      latitude: z.number().optional(),
      longitude: z.number().optional(),
      severity: z.enum(['Low', 'Medium', 'High', 'Critical']).default('Medium'),
      status: z.enum(['UnderInvestigation', 'Charged', 'Convicted', 'Acquitted', 'Dismissed']).default('UnderInvestigation'),
      courtCaseNumber: z.string().optional(),
      sentence: z.string().optional(),
      fineAmount: z.number().optional(),
      investigatingOfficerId: z.string().optional(),
    })
  ).optional(),
});

// GET handler for fetching criminal records with pagination and filtering
export async function GET(req: NextRequest) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Parse query parameters
    const searchParams = req.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const search = searchParams.get('search') || '';
    
    // Calculate pagination
    const skip = (page - 1) * limit;

    // Build search filter
    const searchFilter = search
      ? {
          OR: [
            { firstName: { contains: search, mode: 'insensitive' } },
            { lastName: { contains: search, mode: 'insensitive' } },
            { idNumber: { contains: search, mode: 'insensitive' } },
            { recordId: { contains: search, mode: 'insensitive' } },
          ],
        }
      : {};

    // Fetch records with pagination and search
    const [records, total] = await Promise.all([
      prisma.criminalRecord.findMany({
        where: searchFilter,
        include: {
          offenses: true,
          createdBy: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.criminalRecord.count({ where: searchFilter }),
    ]);

    return NextResponse.json({
      records,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching criminal records:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST handler for creating a new criminal record
export async function POST(req: NextRequest) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    
    // Validate request body
    const result = criminalRecordSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: result.error.issues },
        { status: 400 }
      );
    }
    
    const { offenses, ...criminalRecordData } = result.data;
    
    // Generate a unique record ID (format: CR-YYYYMMDD-XXXX)
    const date = new Date();
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
    const randomPart = Math.floor(1000 + Math.random() * 9000);
    const recordId = `CR-${dateStr}-${randomPart}`;
    
    // Create criminal record with offenses in a transaction
    const record = await prisma.$transaction(async (tx) => {
      // Create the criminal record
      const newRecord = await tx.criminalRecord.create({
        data: {
          ...criminalRecordData,
          recordId,
          createdById: session.user.id,
          offenses: {
            create: offenses?.map(offense => ({
              ...offense,
            })) || [],
          },
        },
        include: {
          offenses: true,
          createdBy: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
      });
      
      // Create audit log
      await tx.auditLog.create({
        data: {
          userId: session.user.id,
          action: 'CRIMINAL_RECORD_CREATED',
          tableName: 'CriminalRecord',
          recordId: newRecord.id,
          newValues: { ...newRecord },
        },
      });
      
      return newRecord;
    });
    
    return NextResponse.json(record, { status: 201 });
  } catch (error) {
    console.error('Error creating criminal record:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}