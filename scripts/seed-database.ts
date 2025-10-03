import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seeding...');

  // Clear existing data
  await clearDatabase();

  // Create users
  console.log('Creating users...');
  const adminUser = await createUser({
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password123',
    role: 'Admin',
    badgeNumber: 'ADMIN001',
    department: 'Administration',
  });

  const supervisorUser = await createUser({
    name: 'Supervisor User',
    email: 'supervisor@example.com',
    password: 'password123',
    role: 'Supervisor',
    badgeNumber: 'SUPER001',
    department: 'Investigations',
  });

  const officerUser1 = await createUser({
    name: 'Officer One',
    email: 'officer1@example.com',
    password: 'password123',
    role: 'Officer',
    badgeNumber: 'OFF001',
    department: 'Patrol',
  });

  const officerUser2 = await createUser({
    name: 'Officer Two',
    email: 'officer2@example.com',
    password: 'password123',
    role: 'Officer',
    badgeNumber: 'OFF002',
    department: 'Investigations',
  });

  // Create criminal records
  console.log('Creating criminal records...');
  const criminalRecord1 = await createCriminalRecord({
    firstName: 'John',
    lastName: 'Doe',
    dateOfBirth: new Date('1985-05-15'),
    gender: 'Male',
    nationalId: 'GH12345678',
    address: '123 Main St, Accra',
    phoneNumber: '+233123456789',
    createdById: officerUser1.id,
  });

  const criminalRecord2 = await createCriminalRecord({
    firstName: 'Jane',
    lastName: 'Smith',
    dateOfBirth: new Date('1990-10-20'),
    gender: 'Female',
    nationalId: 'GH87654321',
    address: '456 Park Ave, Kumasi',
    phoneNumber: '+233987654321',
    createdById: officerUser2.id,
  });

  // Create offenses
  console.log('Creating offenses...');
  const offense1 = await createOffense({
    criminalRecordId: criminalRecord1.id,
    offenseType: 'Theft',
    offenseDescription: 'Shoplifting from a local store',
    offenseDate: new Date('2023-01-15'),
    location: 'Accra Mall',
    severity: 'Medium',
    status: 'Convicted',
    courtCaseNumber: 'ACC-2023-001',
    sentence: '6 months probation',
    fineAmount: 500,
    createdById: officerUser1.id,
  });

  const offense2 = await createOffense({
    criminalRecordId: criminalRecord1.id,
    offenseType: 'Assault',
    offenseDescription: 'Bar fight resulting in minor injuries',
    offenseDate: new Date('2023-03-20'),
    location: 'Downtown Accra',
    severity: 'High',
    status: 'UnderInvestigation',
    createdById: officerUser2.id,
  });

  const offense3 = await createOffense({
    criminalRecordId: criminalRecord2.id,
    offenseType: 'Fraud',
    offenseDescription: 'Credit card fraud',
    offenseDate: new Date('2023-02-10'),
    location: 'Online',
    severity: 'High',
    status: 'Charged',
    courtCaseNumber: 'ACC-2023-042',
    createdById: officerUser2.id,
  });

  // Create crime reports
  console.log('Creating crime reports...');
  const crimeReport1 = await createCrimeReport({
    incidentType: 'Burglary',
    incidentDescription: 'Home break-in with items stolen',
    incidentDate: new Date('2023-04-05'),
    location: '789 Residential St, Accra',
    reporterName: 'Michael Johnson',
    reporterContact: '+233555123456',
    reporterAddress: '789 Residential St, Accra',
    priority: 'Medium',
    status: 'UnderInvestigation',
    assignedOfficerId: officerUser1.id,
    createdById: null, // Public submission
  });

  const crimeReport2 = await createCrimeReport({
    incidentType: 'Assault',
    incidentDescription: 'Physical altercation outside a nightclub',
    incidentDate: new Date('2023-04-10'),
    location: 'Nightclub District, Accra',
    reporterName: null,
    reporterContact: null,
    reporterAddress: null,
    priority: 'High',
    status: 'Reported',
    assignedOfficerId: null,
    createdById: officerUser2.id, // Officer submission
  });

  const crimeReport3 = await createCrimeReport({
    incidentType: 'Robbery',
    incidentDescription: 'Armed robbery at a convenience store',
    incidentDate: new Date('2023-04-15'),
    location: 'Corner Store, Kumasi',
    reporterName: 'Store Owner',
    reporterContact: '+233555987654',
    reporterAddress: 'Corner Store, Kumasi',
    priority: 'Emergency',
    status: 'UnderInvestigation',
    assignedOfficerId: officerUser2.id,
    createdById: supervisorUser.id, // Supervisor submission
  });

  // Create investigation notes
  console.log('Creating investigation notes...');
  await createInvestigationNote({
    crimeReportId: crimeReport1.id,
    offenseId: null,
    noteType: 'Observation',
    content: 'Found broken window at the back of the house. Entry point for burglar.',
    userId: officerUser1.id,
  });

  await createInvestigationNote({
    crimeReportId: crimeReport1.id,
    offenseId: null,
    noteType: 'Interview',
    content: 'Interviewed neighbor who saw suspicious person around the time of the burglary.',
    userId: officerUser1.id,
  });

  await createInvestigationNote({
    crimeReportId: crimeReport3.id,
    offenseId: null,
    noteType: 'Analysis',
    content: 'CCTV footage shows two masked individuals entering the store at 22:15.',
    userId: officerUser2.id,
  });

  await createInvestigationNote({
    crimeReportId: null,
    offenseId: offense2.id,
    noteType: 'Interview',
    content: 'Interviewed bar staff who witnessed the altercation.',
    userId: officerUser2.id,
  });

  // Create evidence
  console.log('Creating evidence...');
  await createEvidence({
    crimeReportId: crimeReport1.id,
    offenseId: null,
    evidenceType: 'Photo',
    description: 'Photos of broken window and entry point',
    fileUrl: 'https://example.com/evidence/photo1.jpg',
    fileHash: 'abc123hash',
    chainOfCustody: 'Collected by Officer One',
    collectedById: officerUser1.id,
  });

  await createEvidence({
    crimeReportId: crimeReport3.id,
    offenseId: null,
    evidenceType: 'Video',
    description: 'CCTV footage of robbery',
    fileUrl: 'https://example.com/evidence/video1.mp4',
    fileHash: 'def456hash',
    chainOfCustody: 'Collected by Officer Two',
    collectedById: officerUser2.id,
  });

  await createEvidence({
    crimeReportId: null,
    offenseId: offense2.id,
    evidenceType: 'Document',
    description: 'Medical report of victim injuries',
    fileUrl: 'https://example.com/evidence/doc1.pdf',
    fileHash: 'ghi789hash',
    chainOfCustody: 'Collected by Officer Two',
    collectedById: officerUser2.id,
  });

  console.log('Database seeding completed successfully!');
}

async function clearDatabase() {
  // Delete in reverse order of dependencies
  await prisma.auditLog.deleteMany();
  await prisma.evidence.deleteMany();
  await prisma.investigationNote.deleteMany();
  await prisma.crimeReport.deleteMany();
  await prisma.offense.deleteMany();
  await prisma.criminalRecord.deleteMany();
  await prisma.user.deleteMany();
}

async function createUser(data: {
  name: string;
  email: string;
  password: string;
  role: 'Admin' | 'Officer' | 'Supervisor';
  badgeNumber: string;
  department: string;
}) {
  const hashedPassword = await bcrypt.hash(data.password, 10);
  
  return prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashedPassword,
      role: data.role,
      badgeNumber: data.badgeNumber,
      department: data.department,
      isActive: true,
    },
  });
}

async function createCriminalRecord(data: {
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  gender: 'Male' | 'Female' | 'Other';
  nationalId?: string;
  address?: string;
  phoneNumber?: string;
  createdById: string;
}) {
  // Generate a unique record ID
  const recordId = `CR${Date.now().toString().slice(-6)}`;
  
  return prisma.criminalRecord.create({
    data: {
      recordId,
      firstName: data.firstName,
      lastName: data.lastName,
      dateOfBirth: data.dateOfBirth,
      gender: data.gender,
      nationalId: data.nationalId,
      address: data.address,
      phoneNumber: data.phoneNumber,
      createdById: data.createdById,
    },
  });
}

async function createOffense(data: {
  criminalRecordId: string;
  offenseType: string;
  offenseDescription?: string;
  offenseDate: Date;
  location?: string;
  severity: 'Low' | 'Medium' | 'High';
  status: 'Reported' | 'UnderInvestigation' | 'Charged' | 'Convicted' | 'Acquitted' | 'Dismissed';
  courtCaseNumber?: string;
  sentence?: string;
  fineAmount?: number;
  createdById: string;
}) {
  return prisma.offense.create({
    data: {
      criminalRecordId: data.criminalRecordId,
      offenseType: data.offenseType,
      offenseDescription: data.offenseDescription,
      offenseDate: data.offenseDate,
      location: data.location,
      severity: data.severity,
      status: data.status,
      courtCaseNumber: data.courtCaseNumber,
      sentence: data.sentence,
      fineAmount: data.fineAmount,
      createdById: data.createdById,
    },
  });
}

async function createCrimeReport(data: {
  incidentType: string;
  incidentDescription: string;
  incidentDate: Date;
  location: string;
  reporterName?: string | null;
  reporterContact?: string | null;
  reporterAddress?: string | null;
  priority: 'Low' | 'Medium' | 'High' | 'Emergency';
  status: 'Reported' | 'UnderInvestigation' | 'Resolved' | 'Closed' | 'Archived';
  assignedOfficerId?: string | null;
  createdById?: string | null;
}) {
  // Generate a unique report ID
  const reportId = `RPT${Date.now().toString().slice(-6)}`;
  
  return prisma.crimeReport.create({
    data: {
      reportId,
      incidentType: data.incidentType,
      incidentDescription: data.incidentDescription,
      incidentDate: data.incidentDate,
      location: data.location,
      reporterName: data.reporterName,
      reporterContact: data.reporterContact,
      reporterAddress: data.reporterAddress,
      priority: data.priority,
      status: data.status,
      assignedOfficerId: data.assignedOfficerId,
      createdById: data.createdById,
    },
  });
}

async function createInvestigationNote(data: {
  crimeReportId: string | null;
  offenseId: string | null;
  noteType: 'Interview' | 'Observation' | 'Analysis' | 'LeadFollowUp' | 'Other';
  content: string;
  userId: string;
}) {
  return prisma.investigationNote.create({
    data: {
      crimeReportId: data.crimeReportId,
      offenseId: data.offenseId,
      noteType: data.noteType,
      content: data.content,
      userId: data.userId,
    },
  });
}

async function createEvidence(data: {
  crimeReportId: string | null;
  offenseId: string | null;
  evidenceType: 'Photo' | 'Video' | 'Document' | 'Physical' | 'Digital' | 'Other';
  description?: string;
  fileUrl?: string;
  fileHash?: string;
  chainOfCustody?: string;
  collectedById: string;
}) {
  return prisma.evidence.create({
    data: {
      crimeReportId: data.crimeReportId,
      offenseId: data.offenseId,
      evidenceType: data.evidenceType,
      description: data.description,
      fileUrl: data.fileUrl,
      fileHash: data.fileHash,
      chainOfCustody: data.chainOfCustody,
      collectedById: data.collectedById,
    },
  });
}

main()
  .catch((e) => {
    console.error('Error during database seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });