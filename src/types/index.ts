export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin';
  createdAt: Date;
  updatedAt: Date;
}

export interface Student {
  id: string;
  studentId: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  dateOfBirth: Date;
  enrollmentDate: Date;
  course: string;
  year: number;
  semester: number;
  gpa: number;
  status: 'active' | 'inactive' | 'graduated' | 'suspended';
  createdAt: Date;
  updatedAt: Date;
}

export interface Record {
  id: string;
  studentId: string;
  name: string;
  course: string;
  status: 'Graduate' | 'Undergraduate';
  location: string;
  type: 'academic' | 'disciplinary' | 'achievement' | 'medical' | 'other';
  title: string;
  description: string;
  date: Date;
  createdBy: string;
  attachments?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

export interface LoginFormData {
  email: string;
  password: string;
}


export interface StudentFormData {
  name: string;
  phone: string;
  status: string;
  username: string;
  password: string;
}

export interface StudentFormErrors {
  name?: string;
  phone?: string;
  status?: string;
  username?: string;
  password?: string;
}

export interface RecordFormData {
  studentId: string;
  name: string;
  course: string;
  status: string;
  location: string;
}
