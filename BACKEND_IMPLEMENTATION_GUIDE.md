# Backend Implementation Guide

## Overview

This guide outlines the implementation approach for the backend of the Criminal Report and Record Keeping System. It focuses on transforming the current frontend prototype into a full-stack application with proper data persistence and API functionality.

## Technology Selection

### Recommended Stack

- **Framework**: Next.js API Routes
  - Justification: Seamless integration with existing Next.js frontend, simplified deployment
  
- **Database**: PostgreSQL
  - Justification: Relational database well-suited for structured data with relationships, as defined in the existing schema
  
- **ORM**: Prisma
  - Justification: Type-safe database access, schema migrations, and excellent TypeScript integration
  
- **Authentication**: NextAuth.js
  - Justification: Built for Next.js, supports multiple authentication providers, and handles sessions

## Implementation Steps

### 1. Project Setup

#### Install Dependencies

```bash
npm install @prisma/client next-auth bcrypt jsonwebtoken
npm install prisma --save-dev
```

#### Initialize Prisma

```bash
npx prisma init
```

#### Configure Database Connection

Update the `.env` file with database connection string:

```
DATABASE_URL="postgresql://username:password@localhost:5432/icrcrms_ghana"
```

#### Create Prisma Schema

Convert the existing SQL schema to Prisma schema format in `prisma/schema.prisma`:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id                Int                @id @default(autoincrement())
  email             String             @unique
  password          String
  name              String
  role              String             // admin, officer, investigator, analyst, public
  created_at        DateTime           @default(now())
  updated_at        DateTime           @updatedAt
  criminal_records  CriminalRecord[]
  offenses          Offense[]
  crime_reports     CrimeReport[]
  evidence          Evidence[]
  investigation_notes InvestigationNote[]
  audit_logs        AuditLog[]
}

model CriminalRecord {
  id                Int                @id @default(autoincrement())
  first_name        String
  last_name         String
  date_of_birth     DateTime
  gender            String
  nationality       String
  address           String
  identification_number String?
  identification_type String?
  phone_number      String?
  email             String?
  photo_url         String?
  fingerprint_data  String?
  dna_data          String?
  created_at        DateTime           @default(now())
  updated_at        DateTime           @updatedAt
  created_by        Int
  user              User               @relation(fields: [created_by], references: [id])
  offenses          Offense[]

  @@index([first_name, last_name])
  @@index([identification_number])
}

model Offense {
  id                Int                @id @default(autoincrement())
  criminal_record_id Int
  offense_type      String
  offense_date      DateTime
  offense_location  String
  offense_details   String
  severity          String             // minor, moderate, major
  status            String             // pending, active, closed
  sentence          String?
  sentence_start_date DateTime?
  sentence_end_date DateTime?
  created_at        DateTime           @default(now())
  updated_at        DateTime           @updatedAt
  created_by        Int
  criminal_record   CriminalRecord     @relation(fields: [criminal_record_id], references: [id])
  user              User               @relation(fields: [created_by], references: [id])
  evidence          Evidence[]
  investigation_notes InvestigationNote[]

  @@index([criminal_record_id])
  @@index([offense_type])
  @@index([status])
}

model CrimeReport {
  id                Int                @id @default(autoincrement())
  incident_type     String
  incident_date     DateTime
  incident_location String
  incident_details  String
  reporter_name     String?
  reporter_contact  String?
  reporter_email    String?
  priority          String             // low, medium, high
  status            String             // submitted, under_investigation, resolved, closed
  assigned_to       Int?
  created_at        DateTime           @default(now())
  updated_at        DateTime           @updatedAt
  user              User               @relation(fields: [assigned_to], references: [id])
  evidence          Evidence[]
  investigation_notes InvestigationNote[]

  @@index([status])
  @@index([priority])
  @@index([incident_location])
}

model Evidence {
  id                Int                @id @default(autoincrement())
  crime_report_id   Int?
  offense_id        Int?
  evidence_type     String
  description       String
  file_url          String?
  file_hash         String?
  collected_by      String
  collection_date   DateTime
  chain_of_custody  Json?
  created_at        DateTime           @default(now())
  updated_at        DateTime           @updatedAt
  created_by        Int
  crime_report      CrimeReport?       @relation(fields: [crime_report_id], references: [id])
  offense           Offense?           @relation(fields: [offense_id], references: [id])
  user              User               @relation(fields: [created_by], references: [id])

  @@index([crime_report_id])
  @@index([offense_id])
}

model InvestigationNote {
  id                Int                @id @default(autoincrement())
  crime_report_id   Int?
  offense_id        Int?
  note_text         String
  note_type         String             // interview, observation, analysis
  created_at        DateTime           @default(now())
  updated_at        DateTime           @updatedAt
  created_by        Int
  crime_report      CrimeReport?       @relation(fields: [crime_report_id], references: [id])
  offense           Offense?           @relation(fields: [offense_id], references: [id])
  user              User               @relation(fields: [created_by], references: [id])

  @@index([crime_report_id])
  @@index([offense_id])
}

model AuditLog {
  id                Int                @id @default(autoincrement())
  user_id           Int
  action            String
  table_name        String
  record_id         Int
  old_values        Json?
  new_values        Json?
  ip_address        String?
  user_agent        String?
  created_at        DateTime           @default(now())
  user              User               @relation(fields: [user_id], references: [id])

  @@index([user_id])
  @@index([table_name])
  @@index([created_at])
}
```

#### Generate Prisma Client

```bash
npx prisma generate
```

### 2. Authentication Implementation

#### Configure NextAuth.js

Create `pages/api/auth/[...nextauth].ts`:

```typescript
import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

export default NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        userType: { label: "User Type", type: "text" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const user = await prisma.user.findUnique({
          where: {
            email: credentials.email,
          },
        });

        if (!user || !(await bcrypt.compare(credentials.password, user.password))) {
          return null;
        }

        return {
          id: user.id.toString(),
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    },
  },
  pages: {
    signIn: '/auth/signin',
  },
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET,
});
```

#### Create User Registration API

Create `pages/api/users/register.ts`:

```typescript
import { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { name, email, password, role } = req.body;

    // Validate input
    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
      },
    });

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    return res.status(201).json(userWithoutPassword);
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}
```

### 3. API Implementation for Criminal Records

#### Create Criminal Records API

Create `pages/api/criminal-records/index.ts`:

```typescript
import { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';
import { getServerSession } from 'next-auth/next';
import authOptions from '../auth/[...nextauth]';

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Check authentication
  const session = await getServerSession(req, res, authOptions);
  if (!session) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  // Handle GET request
  if (req.method === 'GET') {
    try {
      const { search, status } = req.query;
      
      // Build filter conditions
      let whereClause: any = {};
      
      if (search) {
        whereClause.OR = [
          { first_name: { contains: search as string, mode: 'insensitive' } },
          { last_name: { contains: search as string, mode: 'insensitive' } },
          { identification_number: { contains: search as string, mode: 'insensitive' } },
        ];
      }
      
      // Get records with pagination
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const skip = (page - 1) * limit;
      
      const [records, total] = await Promise.all([
        prisma.criminalRecord.findMany({
          where: whereClause,
          skip,
          take: limit,
          include: {
            offenses: true,
            user: {
              select: {
                name: true,
                email: true,
              },
            },
          },
          orderBy: { created_at: 'desc' },
        }),
        prisma.criminalRecord.count({ where: whereClause }),
      ]);
      
      return res.status(200).json({
        records,
        pagination: {
          total,
          pages: Math.ceil(total / limit),
          page,
          limit,
        },
      });
    } catch (error) {
      console.error('Error fetching criminal records:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
  
  // Handle POST request
  if (req.method === 'POST') {
    try {
      const userId = parseInt(session.user.id);
      const {
        first_name,
        last_name,
        date_of_birth,
        gender,
        nationality,
        address,
        identification_number,
        identification_type,
        phone_number,
        email,
        photo_url,
        fingerprint_data,
        dna_data,
        offenses,
      } = req.body;
      
      // Validate required fields
      if (!first_name || !last_name || !date_of_birth || !gender || !nationality || !address) {
        return res.status(400).json({ message: 'Missing required fields' });
      }
      
      // Create record with transaction to ensure data consistency
      const result = await prisma.$transaction(async (tx) => {
        // Create criminal record
        const record = await tx.criminalRecord.create({
          data: {
            first_name,
            last_name,
            date_of_birth: new Date(date_of_birth),
            gender,
            nationality,
            address,
            identification_number,
            identification_type,
            phone_number,
            email,
            photo_url,
            fingerprint_data,
            dna_data,
            created_by: userId,
          },
        });
        
        // Create offenses if provided
        if (offenses && offenses.length > 0) {
          for (const offense of offenses) {
            await tx.offense.create({
              data: {
                criminal_record_id: record.id,
                offense_type: offense.offense_type,
                offense_date: new Date(offense.offense_date),
                offense_location: offense.offense_location,
                offense_details: offense.offense_details,
                severity: offense.severity,
                status: offense.status,
                sentence: offense.sentence,
                sentence_start_date: offense.sentence_start_date ? new Date(offense.sentence_start_date) : null,
                sentence_end_date: offense.sentence_end_date ? new Date(offense.sentence_end_date) : null,
                created_by: userId,
              },
            });
          }
        }
        
        // Create audit log
        await tx.auditLog.create({
          data: {
            user_id: userId,
            action: 'CREATE',
            table_name: 'criminal_record',
            record_id: record.id,
            new_values: req.body,
            ip_address: req.headers['x-forwarded-for'] as string || req.socket.remoteAddress,
            user_agent: req.headers['user-agent'],
          },
        });
        
        return record;
      });
      
      return res.status(201).json(result);
    } catch (error) {
      console.error('Error creating criminal record:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
  
  // Method not allowed
  return res.status(405).json({ message: 'Method not allowed' });
}
```

Create `pages/api/criminal-records/[id].ts`:

```typescript
import { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';
import { getServerSession } from 'next-auth/next';
import authOptions from '../auth/[...nextauth]';

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Check authentication
  const session = await getServerSession(req, res, authOptions);
  if (!session) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  
  const { id } = req.query;
  const recordId = parseInt(id as string);
  
  if (isNaN(recordId)) {
    return res.status(400).json({ message: 'Invalid ID' });
  }
  
  // Handle GET request
  if (req.method === 'GET') {
    try {
      const record = await prisma.criminalRecord.findUnique({
        where: { id: recordId },
        include: {
          offenses: true,
          user: {
            select: {
              name: true,
              email: true,
            },
          },
        },
      });
      
      if (!record) {
        return res.status(404).json({ message: 'Record not found' });
      }
      
      return res.status(200).json(record);
    } catch (error) {
      console.error('Error fetching criminal record:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
  
  // Handle PUT request
  if (req.method === 'PUT') {
    try {
      const userId = parseInt(session.user.id);
      const {
        first_name,
        last_name,
        date_of_birth,
        gender,
        nationality,
        address,
        identification_number,
        identification_type,
        phone_number,
        email,
        photo_url,
        fingerprint_data,
        dna_data,
      } = req.body;
      
      // Get existing record for audit
      const existingRecord = await prisma.criminalRecord.findUnique({
        where: { id: recordId },
      });
      
      if (!existingRecord) {
        return res.status(404).json({ message: 'Record not found' });
      }
      
      // Update record with transaction
      const result = await prisma.$transaction(async (tx) => {
        // Update criminal record
        const updatedRecord = await tx.criminalRecord.update({
          where: { id: recordId },
          data: {
            first_name,
            last_name,
            date_of_birth: new Date(date_of_birth),
            gender,
            nationality,
            address,
            identification_number,
            identification_type,
            phone_number,
            email,
            photo_url,
            fingerprint_data,
            dna_data,
            updated_at: new Date(),
          },
        });
        
        // Create audit log
        await tx.auditLog.create({
          data: {
            user_id: userId,
            action: 'UPDATE',
            table_name: 'criminal_record',
            record_id: recordId,
            old_values: existingRecord,
            new_values: req.body,
            ip_address: req.headers['x-forwarded-for'] as string || req.socket.remoteAddress,
            user_agent: req.headers['user-agent'],
          },
        });
        
        return updatedRecord;
      });
      
      return res.status(200).json(result);
    } catch (error) {
      console.error('Error updating criminal record:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
  
  // Handle DELETE request
  if (req.method === 'DELETE') {
    try {
      const userId = parseInt(session.user.id);
      
      // Check user permissions (only admin can delete)
      if (session.user.role !== 'admin') {
        return res.status(403).json({ message: 'Forbidden: Insufficient permissions' });
      }
      
      // Get existing record for audit
      const existingRecord = await prisma.criminalRecord.findUnique({
        where: { id: recordId },
      });
      
      if (!existingRecord) {
        return res.status(404).json({ message: 'Record not found' });
      }
      
      // Delete record with transaction
      await prisma.$transaction(async (tx) => {
        // Delete related offenses first
        await tx.offense.deleteMany({
          where: { criminal_record_id: recordId },
        });
        
        // Delete criminal record
        await tx.criminalRecord.delete({
          where: { id: recordId },
        });
        
        // Create audit log
        await tx.auditLog.create({
          data: {
            user_id: userId,
            action: 'DELETE',
            table_name: 'criminal_record',
            record_id: recordId,
            old_values: existingRecord,
            ip_address: req.headers['x-forwarded-for'] as string || req.socket.remoteAddress,
            user_agent: req.headers['user-agent'],
          },
        });
      });
      
      return res.status(200).json({ message: 'Record deleted successfully' });
    } catch (error) {
      console.error('Error deleting criminal record:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
  
  // Method not allowed
  return res.status(405).json({ message: 'Method not allowed' });
}
```

### 4. API Implementation for Crime Reports

Create `pages/api/crime-reports/index.ts`:

```typescript
import { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';
import { getServerSession } from 'next-auth/next';
import authOptions from '../auth/[...nextauth]';

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Public submission doesn't require authentication
  const isPublicSubmission = req.method === 'POST' && req.headers['x-public-submission'] === 'true';
  
  if (!isPublicSubmission) {
    // Check authentication for non-public routes
    const session = await getServerSession(req, res, authOptions);
    if (!session) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
  }
  
  // Handle GET request
  if (req.method === 'GET') {
    try {
      const { search, status, priority } = req.query;
      
      // Build filter conditions
      let whereClause: any = {};
      
      if (search) {
        whereClause.OR = [
          { incident_type: { contains: search as string, mode: 'insensitive' } },
          { incident_location: { contains: search as string, mode: 'insensitive' } },
          { reporter_name: { contains: search as string, mode: 'insensitive' } },
        ];
      }
      
      if (status) {
        whereClause.status = status as string;
      }
      
      if (priority) {
        whereClause.priority = priority as string;
      }
      
      // Get reports with pagination
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const skip = (page - 1) * limit;
      
      const [reports, total] = await Promise.all([
        prisma.crimeReport.findMany({
          where: whereClause,
          skip,
          take: limit,
          include: {
            user: {
              select: {
                name: true,
                email: true,
              },
            },
          },
          orderBy: { created_at: 'desc' },
        }),
        prisma.crimeReport.count({ where: whereClause }),
      ]);
      
      return res.status(200).json({
        reports,
        pagination: {
          total,
          pages: Math.ceil(total / limit),
          page,
          limit,
        },
      });
    } catch (error) {
      console.error('Error fetching crime reports:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
  
  // Handle POST request
  if (req.method === 'POST') {
    try {
      const {
        incident_type,
        incident_date,
        incident_location,
        incident_details,
        reporter_name,
        reporter_contact,
        reporter_email,
        priority,
      } = req.body;
      
      // Validate required fields
      if (!incident_type || !incident_date || !incident_location || !incident_details) {
        return res.status(400).json({ message: 'Missing required fields' });
      }
      
      // Determine priority if not provided
      const determinedPriority = priority || 'medium';
      
      // Create report
      const report = await prisma.crimeReport.create({
        data: {
          incident_type,
          incident_date: new Date(incident_date),
          incident_location,
          incident_details,
          reporter_name,
          reporter_contact,
          reporter_email,
          priority: determinedPriority,
          status: 'submitted',
          // If not public submission, assign to current user
          assigned_to: !isPublicSubmission ? parseInt((await getServerSession(req, res, authOptions))?.user.id) : null,
        },
      });
      
      // Generate case number
      const caseNumber = `CR-${new Date().getFullYear()}-${report.id.toString().padStart(6, '0')}`;
      
      return res.status(201).json({
        ...report,
        caseNumber,
      });
    } catch (error) {
      console.error('Error creating crime report:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
  
  // Method not allowed
  return res.status(405).json({ message: 'Method not allowed' });
}
```

### 5. Frontend Integration

#### Create API Client

Create `lib/api-client.ts`:

```typescript
import axios from 'axios';

const apiClient = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for authentication
apiClient.interceptors.request.use((config) => {
  // No need to add token as NextAuth.js handles this automatically
  return config;
});

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle common errors
    if (error.response) {
      // Server responded with non-2xx status
      if (error.response.status === 401) {
        // Redirect to login page if unauthorized
        window.location.href = '/auth/signin';
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
```

#### Update Authentication Flow

Update `app/auth/signin/page.tsx` to use NextAuth.js:

```typescript
// Replace the handleSubmit function with:

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);
  
  try {
    const result = await signIn('credentials', {
      email,
      password,
      userType,
      redirect: false,
    });
    
    if (result?.error) {
      toast({
        title: "Authentication Error",
        description: "Invalid credentials. Please try again.",
        variant: "destructive",
      });
    } else {
      // Redirect to dashboard
      router.push('/dashboard');
    }
  } catch (error) {
    console.error('Login error:', error);
    toast({
      title: "Error",
      description: "An unexpected error occurred. Please try again.",
      variant: "destructive",
    });
  } finally {
    setIsLoading(false);
  }
};
```

#### Update Criminal Records Page

Update `app/criminal-records/page.tsx` to use the API:

```typescript
// Add imports
import { useEffect, useState } from 'react';
import apiClient from '@/lib/api-client';

// Replace mock data with API call
const CriminalRecordsPage = () => {
  // ... existing state variables
  
  const [isLoading, setIsLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 1,
  });
  
  const fetchCriminalRecords = async () => {
    setIsLoading(true);
    try {
      const response = await apiClient.get('/criminal-records', {
        params: {
          search: searchTerm,
          status: statusFilter !== 'all' ? statusFilter : undefined,
          page: pagination.page,
          limit: pagination.limit,
        },
      });
      
      setCriminalRecords(response.data.records);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error('Error fetching criminal records:', error);
      toast({
        title: "Error",
        description: "Failed to load criminal records.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    fetchCriminalRecords();
  }, [searchTerm, statusFilter, pagination.page]);
  
  // ... rest of the component
};
```

## Testing the Implementation

### 1. Database Setup

```bash
# Create database
npx prisma db push

# Seed database with initial data
npx prisma db seed
```

### 2. API Testing

Create a simple test script to verify API functionality:

```bash
# Install testing tools
npm install -D jest @types/jest ts-jest supertest @types/supertest
```

Create `__tests__/api/criminal-records.test.ts`:

```typescript
import { createMocks } from 'node-mocks-http';
import handler from '../../pages/api/criminal-records';

// Mock NextAuth session
jest.mock('next-auth/next', () => ({
  getServerSession: jest.fn(() => ({
    user: {
      id: '1',
      name: 'Test User',
      email: 'test@example.com',
      role: 'admin',
    },
  })),
}));

// Mock Prisma client
jest.mock('@prisma/client', () => {
  const mockRecords = [
    {
      id: 1,
      first_name: 'John',
      last_name: 'Doe',
      // ... other fields
    },
  ];
  
  return {
    PrismaClient: jest.fn().mockImplementation(() => ({
      criminalRecord: {
        findMany: jest.fn().mockResolvedValue(mockRecords),
        count: jest.fn().mockResolvedValue(1),
      },
    })),
  };
});

describe('/api/criminal-records', () => {
  test('GET returns criminal records', async () => {
    const { req, res } = createMocks({
      method: 'GET',
    });
    
    await handler(req, res);
    
    expect(res._getStatusCode()).toBe(200);
    expect(JSON.parse(res._getData())).toHaveProperty('records');
  });
});
```

## Conclusion

This implementation guide provides a structured approach to developing the backend for the Criminal Report and Record Keeping System. By following these steps, you can transform the current frontend prototype into a full-stack application with proper data persistence, authentication, and API functionality.

The guide focuses on the core components needed for the system to function, including:

1. Database setup with Prisma ORM
2. Authentication with NextAuth.js
3. API implementation for criminal records and crime reports
4. Frontend integration with the new backend

Additional features like file uploads for evidence, advanced analytics, and map integration can be implemented following similar patterns once the core functionality is in place.