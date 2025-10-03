/**
 * API Client for interacting with backend endpoints
 * This utility provides typed functions for all API endpoints
 */

import { CrimeReportStatus, EvidenceType, NoteType, OffenseStatus, Severity } from '@prisma/client';

// Base API request function with error handling
async function apiRequest<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.error || `API request failed with status ${response.status}`
    );
  }

  return response.json();
}

// Type definitions for API requests and responses
export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    totalCount: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

// User types
export interface UserCreateParams {
  name: string;
  email: string;
  password: string;
  role: 'Admin' | 'Officer' | 'Supervisor';
  badgeNumber: string;
  department?: string;
}

export interface UserUpdateParams {
  name?: string;
  email?: string;
  role?: 'Admin' | 'Officer' | 'Supervisor';
  badgeNumber?: string;
  department?: string;
  isActive?: boolean;
  password?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  badgeNumber: string;
  department: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Criminal Record types
export interface CriminalRecordCreateParams {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  nationalId?: string;
  address?: string;
  phoneNumber?: string;
  offenses: {
    offenseType: string;
    offenseDescription?: string;
    offenseDate: string;
    location?: string;
    severity: Severity;
    status: OffenseStatus;
    courtCaseNumber?: string;
    sentence?: string;
    fineAmount?: number;
  }[];
}

export interface CriminalRecordUpdateParams {
  firstName?: string;
  lastName?: string;
  dateOfBirth?: string;
  gender?: 'Male' | 'Female' | 'Other';
  nationalId?: string;
  address?: string;
  phoneNumber?: string;
  offenses?: {
    id?: string;
    offenseType?: string;
    offenseDescription?: string;
    offenseDate?: string;
    location?: string;
    severity?: Severity;
    status?: OffenseStatus;
    courtCaseNumber?: string;
    sentence?: string;
    fineAmount?: number;
  }[];
}

export interface CriminalRecord {
  id: string;
  recordId: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  nationalId: string | null;
  address: string | null;
  phoneNumber: string | null;
  createdAt: string;
  updatedAt: string;
  offenses: Offense[];
}

export interface Offense {
  id: string;
  criminalRecordId: string;
  offenseType: string;
  offenseDescription: string | null;
  offenseDate: string;
  location: string | null;
  severity: Severity;
  status: OffenseStatus;
  courtCaseNumber: string | null;
  sentence: string | null;
  fineAmount: number | null;
  createdAt: string;
  updatedAt: string;
  createdById: string;
  createdBy?: User;
}

// Crime Report types
export interface CrimeReportCreateParams {
  incidentType: string;
  incidentDescription: string;
  incidentDate: string;
  location: string;
  reporterName?: string;
  reporterContact?: string;
  reporterAddress?: string;
  priority?: 'Low' | 'Medium' | 'High' | 'Emergency';
  status?: CrimeReportStatus;
  assignedOfficerId?: string;
}

export interface CrimeReportUpdateParams {
  incidentType?: string;
  incidentDescription?: string;
  incidentDate?: string;
  location?: string;
  reporterName?: string;
  reporterContact?: string;
  reporterAddress?: string;
  priority?: 'Low' | 'Medium' | 'High' | 'Emergency';
  status?: CrimeReportStatus;
  assignedOfficerId?: string;
}

export interface CrimeReport {
  id: string;
  reportId: string;
  incidentType: string;
  incidentDescription: string;
  incidentDate: string;
  location: string;
  reporterName: string | null;
  reporterContact: string | null;
  reporterAddress: string | null;
  priority: string;
  status: CrimeReportStatus;
  assignedOfficerId: string | null;
  createdById: string | null;
  createdAt: string;
  updatedAt: string;
  assignedOfficer?: User;
  createdBy?: User;
  investigationNotes?: InvestigationNote[];
  evidence?: Evidence[];
}

// Evidence types
export interface EvidenceCreateParams {
  crimeReportId?: string;
  offenseId?: string;
  evidenceType: EvidenceType;
  description?: string;
  fileUrl?: string;
  fileHash?: string;
  chainOfCustody?: string;
}

export interface EvidenceUpdateParams {
  evidenceType?: EvidenceType;
  description?: string;
  fileUrl?: string;
  fileHash?: string;
  chainOfCustody?: string;
}

export interface Evidence {
  id: string;
  crimeReportId: string | null;
  offenseId: string | null;
  evidenceType: EvidenceType;
  description: string | null;
  fileUrl: string | null;
  fileHash: string | null;
  chainOfCustody: string | null;
  collectedById: string;
  collectedAt: string;
  crimeReport?: {
    reportId: string;
    incidentType: string;
  };
  offense?: {
    offenseType: string;
    criminalRecord: {
      recordId: string;
      firstName: string;
      lastName: string;
    };
  };
  collectedBy?: User;
}

// Investigation Note types
export interface InvestigationNoteCreateParams {
  crimeReportId?: string;
  offenseId?: string;
  noteType: NoteType;
  content: string;
}

export interface InvestigationNoteUpdateParams {
  noteType?: NoteType;
  content?: string;
}

export interface InvestigationNote {
  id: string;
  crimeReportId: string | null;
  offenseId: string | null;
  noteType: NoteType;
  content: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  crimeReport?: {
    reportId: string;
    incidentType: string;
    status: CrimeReportStatus;
  };
  offense?: {
    offenseType: string;
    status: OffenseStatus;
    criminalRecord: {
      recordId: string;
      firstName: string;
      lastName: string;
    };
  };
  user?: User;
}

// Audit Log types
export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  tableName: string;
  recordId: string;
  oldValues: any;
  newValues: any;
  createdAt: string;
  user?: User;
}

// API Client functions
export const apiClient = {
  // Authentication
  register: (data: UserCreateParams) =>
    apiRequest<User>('/api/users/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Users
  getUsers: (params?: PaginationParams & {
    search?: string;
    role?: string;
    isActive?: boolean;
    department?: string;
  }) => {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.search) searchParams.append('search', params.search);
    if (params?.role) searchParams.append('role', params.role);
    if (params?.isActive !== undefined) searchParams.append('isActive', params.isActive.toString());
    if (params?.department) searchParams.append('department', params.department);
    
    return apiRequest<PaginatedResponse<User>>(`/api/users?${searchParams.toString()}`);
  },

  getUser: (id: string) => apiRequest<User>(`/api/users/${id}`),

  updateUser: (id: string, data: UserUpdateParams) =>
    apiRequest<User>(`/api/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteUser: (id: string) =>
    apiRequest<{ message: string }>(`/api/users/${id}`, {
      method: 'DELETE',
    }),

  // Criminal Records
  getCriminalRecords: (params?: PaginationParams & {
    search?: string;
    startDate?: string;
    endDate?: string;
  }) => {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.search) searchParams.append('search', params.search);
    if (params?.startDate) searchParams.append('startDate', params.startDate);
    if (params?.endDate) searchParams.append('endDate', params.endDate);
    
    return apiRequest<PaginatedResponse<CriminalRecord>>(`/api/criminal-records?${searchParams.toString()}`);
  },

  getCriminalRecord: (id: string) => apiRequest<CriminalRecord>(`/api/criminal-records/${id}`),

  createCriminalRecord: (data: CriminalRecordCreateParams) =>
    apiRequest<CriminalRecord>('/api/criminal-records', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateCriminalRecord: (id: string, data: CriminalRecordUpdateParams) =>
    apiRequest<CriminalRecord>(`/api/criminal-records/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteCriminalRecord: (id: string) =>
    apiRequest<{ message: string }>(`/api/criminal-records/${id}`, {
      method: 'DELETE',
    }),

  // Crime Reports
  getCrimeReports: (params?: PaginationParams & {
    search?: string;
    status?: CrimeReportStatus;
    priority?: string;
    startDate?: string;
    endDate?: string;
    assignedOfficerId?: string;
  }) => {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.search) searchParams.append('search', params.search);
    if (params?.status) searchParams.append('status', params.status);
    if (params?.priority) searchParams.append('priority', params.priority);
    if (params?.startDate) searchParams.append('startDate', params.startDate);
    if (params?.endDate) searchParams.append('endDate', params.endDate);
    if (params?.assignedOfficerId) searchParams.append('assignedOfficerId', params.assignedOfficerId);
    
    return apiRequest<PaginatedResponse<CrimeReport>>(`/api/crime-reports?${searchParams.toString()}`);
  },

  getCrimeReport: (id: string) => apiRequest<CrimeReport>(`/api/crime-reports/${id}`),

  createCrimeReport: (data: CrimeReportCreateParams) =>
    apiRequest<CrimeReport>('/api/crime-reports', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateCrimeReport: (id: string, data: CrimeReportUpdateParams) =>
    apiRequest<CrimeReport>(`/api/crime-reports/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteCrimeReport: (id: string) =>
    apiRequest<{ message: string }>(`/api/crime-reports/${id}`, {
      method: 'DELETE',
    }),

  // Investigation Notes
  getInvestigationNotes: (params?: {
    crimeReportId?: string;
    offenseId?: string;
    noteType?: NoteType;
    userId?: string;
  }) => {
    const searchParams = new URLSearchParams();
    if (params?.crimeReportId) searchParams.append('crimeReportId', params.crimeReportId);
    if (params?.offenseId) searchParams.append('offenseId', params.offenseId);
    if (params?.noteType) searchParams.append('noteType', params.noteType);
    if (params?.userId) searchParams.append('userId', params.userId);
    
    return apiRequest<InvestigationNote[]>(`/api/investigation-notes?${searchParams.toString()}`);
  },

  getInvestigationNote: (id: string) => apiRequest<InvestigationNote>(`/api/investigation-notes/${id}`),

  createInvestigationNote: (data: InvestigationNoteCreateParams) =>
    apiRequest<InvestigationNote>('/api/investigation-notes', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateInvestigationNote: (id: string, data: InvestigationNoteUpdateParams) =>
    apiRequest<InvestigationNote>(`/api/investigation-notes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteInvestigationNote: (id: string) =>
    apiRequest<{ message: string }>(`/api/investigation-notes/${id}`, {
      method: 'DELETE',
    }),

  // Evidence
  getEvidence: (params?: {
    crimeReportId?: string;
    offenseId?: string;
    evidenceType?: EvidenceType;
  }) => {
    const searchParams = new URLSearchParams();
    if (params?.crimeReportId) searchParams.append('crimeReportId', params.crimeReportId);
    if (params?.offenseId) searchParams.append('offenseId', params.offenseId);
    if (params?.evidenceType) searchParams.append('evidenceType', params.evidenceType);
    
    return apiRequest<Evidence[]>(`/api/evidence?${searchParams.toString()}`);
  },

  getEvidenceItem: (id: string) => apiRequest<Evidence>(`/api/evidence/${id}`),

  createEvidence: (data: EvidenceCreateParams) =>
    apiRequest<Evidence>('/api/evidence', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateEvidence: (id: string, data: EvidenceUpdateParams) =>
    apiRequest<Evidence>(`/api/evidence/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteEvidence: (id: string) =>
    apiRequest<{ message: string }>(`/api/evidence/${id}`, {
      method: 'DELETE',
    }),

  // Audit Logs
  getAuditLogs: (params?: PaginationParams & {
    userId?: string;
    action?: string;
    tableName?: string;
    recordId?: string;
    startDate?: string;
    endDate?: string;
  }) => {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.userId) searchParams.append('userId', params.userId);
    if (params?.action) searchParams.append('action', params.action);
    if (params?.tableName) searchParams.append('tableName', params.tableName);
    if (params?.recordId) searchParams.append('recordId', params.recordId);
    if (params?.startDate) searchParams.append('startDate', params.startDate);
    if (params?.endDate) searchParams.append('endDate', params.endDate);
    
    return apiRequest<PaginatedResponse<AuditLog>>(`/api/audit-logs?${searchParams.toString()}`);
  },
};