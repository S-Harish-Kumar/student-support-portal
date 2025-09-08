export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
  studentId?: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  category: TicketCategory;
  priority: 'low' | 'medium' | 'high';
  status: 'open' | 'in-progress' | 'resolved';
  studentId: string;
  studentName: string;
  studentEmail: string;
  createdAt: string;
  updatedAt: string;
  adminResponse?: string;
  adminId?: string;
}

export type TicketCategory = 
  | 'sis'
  | 'lms'
  | 'mail_id'
  | 'abc_deb_id'
  | 'fees_payment'
  | 'name_dob_correction'
  | 'requests'
  | 'other';

export const TICKET_CATEGORIES: Record<TicketCategory, string> = {
  'sis': 'Issues related to SIS',
  'lms': 'Issues related to LMS',
  'mail_id': 'Issues related to official Mail ID',
  'abc_deb_id': 'Issues related to ABC ID , DEB ID',
  'fees_payment': 'Issues related to Fees Payment',
  'name_dob_correction': 'Name correction / DOB',
  'requests': 'Requests(Bonafide Certificate, Grade Card)',
  'other' : 'Other (General queries)'
};