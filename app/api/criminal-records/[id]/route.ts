import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

// Define validation schema for criminal record update
const criminalRecordUpdateSchema = z.object({
  firstName: z.string().min(2).optional(),
  lastName: z.string().min(2).optional(),
  middleName: z.string().optional(),
  dateOfBirth: z.string().optional().transform(val => val ? new Date(val) : undefined),
  gender: z.enum(['Male', 'Female', 'Other']).optional(),
  nationality: z.string().optional(),
  idNumber: z.string().optional(),
  address: z.string().optional(),
  phone: z.string().optional(),
  occupation: z.string().optional(),
  fingerprintData: z.string().optional(),
  photoUrl: z.string().optional(),
  offenses: z.array(
    z.object({
      id: z.string().optional(), // Existing offense ID for updates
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

// GET handler for fetching a single criminal record by ID
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;

    // Fetch the criminal record with its offenses
    const record = await prisma.criminalRecord.findUnique({
      where: { id },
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

    if (!record) {
      return NextResponse.json({ error: 'Criminal record not found' }, { status: 404 });
    }

    return NextResponse.json(record);
  } catch (error) {
    console.error('Error fetching criminal record:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT handler for updating a criminal record
export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    const body = await req.json();
    
    // Validate request body
    const result = criminalRecordUpdateSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: result.error.issues },
        { status: 400 }
      );
    }
    
    // Check if record exists
    const existingRecord = await prisma.criminalRecord.findUnique({
      where: { id },
      include: { offenses: true },
    });
    
    if (!existingRecord) {
      return NextResponse.json({ error: 'Criminal record not found' }, { status: 404 });
    }
    
    const { offenses, ...updateData } = result.data;
    
    // Update criminal record and handle offenses in a transaction
    const updatedRecord = await prisma.$transaction(async (tx) => {
      // Update the criminal record
      const record = await tx.criminalRecord.update({
        where: { id },
        data: updateData,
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
      
      // Handle offenses if provided
      if (offenses && offenses.length > 0) {
        // Process each offense
        for (const offense of offenses) {
          const { id: offenseId, ...offenseData } = offense;
          
          if (offenseId) {
            // Update existing offense
            await tx.offense.update({
              where: { id: offenseId },
              data: offenseData,
            });
          } else {
            // Create new offense
            await tx.offense.create({
              data: {
                ...offenseData,
                criminalRecordId: id,
              },
            });
          }
        }
      }
      
      // Create audit log
      await tx.auditLog.create({
        data: {
          userId: session.user.id,
          action: 'CRIMINAL_RECORD_UPDATED',
          tableName: 'CriminalRecord',
          recordId: record.id,
          oldValues: { ...existingRecord },
          newValues: { ...record },
        },
      });
      
      // Fetch the updated record with all offenses
      return tx.criminalRecord.findUnique({
        where: { id },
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
    });
    
    return NextResponse.json(updatedRecord);
  } catch (error) {
    console.error('Error updating criminal record:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE handler for removing a criminal record
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized. Only admins can delete records.' }, { status: 403 });
    }

    const { id } = params;
    
    // Check if record exists
    const existingRecord = await prisma.criminalRecord.findUnique({
      where: { id },
      include: { offenses: true },
    });
    
    if (!existingRecord) {
      return NextResponse.json({ error: 'Criminal record not found' }, { status: 404 });
    }
    
    // Delete criminal record and create audit log in a transaction
    await prisma.$transaction(async (tx) => {
      // Delete the criminal record (will cascade delete offenses)
      await tx.criminalRecord.delete({
        where: { id },
      });
      
      // Create audit log
      await tx.auditLog.create({
        data: {
          userId: session.user.id,
          action: 'CRIMINAL_RECORD_DELETED',
          tableName: 'CriminalRecord',
          recordId: id,
          oldValues: { ...existingRecord },
        },
      });
    });
    
    return NextResponse.json({ message: 'Criminal record deleted successfully' });
  } catch (error) {
    console.error('Error deleting criminal record:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}