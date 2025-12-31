
export enum LetterType {
  INTERNSHIP = 'Internship Letter',
  JOINING = 'Joining Letter',
  OFFER_IT = 'Offer Letter (IT)',
  OFFER_SALES = 'Offer Letter (Sales)',
  EXPERIENCE = 'Experience Letter'
}

export interface LetterData {
  employeeName: string;
  designation: string;
  date: string;
  startDate: string;
  endDate: string;
  stipendPackage: string;
  reportingManager: string;
  university: string;
  department: string;
  location: string;
  issuerName: string;
  issuerDesignation: string;
}

export const INITIAL_DATA: LetterData = {
  employeeName: 'John Doe',
  designation: 'Software Developer Intern',
  date: new Date().toISOString().split('T')[0],
  startDate: new Date().toISOString().split('T')[0],
  endDate: '',
  stipendPackage: '₹ 15,000 per month',
  reportingManager: 'Jane Smith',
  university: 'State Technological University',
  department: 'Technology',
  location: 'Mumbai, India',
  issuerName: 'HR Manager',
  issuerDesignation: 'Head of Human Resources'
};
