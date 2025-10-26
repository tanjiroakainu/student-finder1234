import { Student, Record } from '../types';

export const mockStudents: Student[] = [
  {
    id: '1',
    studentId: 'STU001',
    name: 'John Doe',
    email: 'john.doe@student.com',
    phone: '+1234567890',
    address: '123 Main St, City, State',
    dateOfBirth: new Date('2000-01-15'),
    enrollmentDate: new Date('2022-09-01'),
    course: 'Computer Science',
    year: 2,
    semester: 1,
    gpa: 3.8,
    status: 'active',
    createdAt: new Date('2022-09-01'),
    updatedAt: new Date('2023-01-15')
  },
  {
    id: '2',
    studentId: 'STU002',
    name: 'Jane Smith',
    email: 'jane.smith@student.com',
    phone: '+1234567891',
    address: '456 Oak Ave, City, State',
    dateOfBirth: new Date('1999-05-20'),
    enrollmentDate: new Date('2021-09-01'),
    course: 'Business Administration',
    year: 3,
    semester: 2,
    gpa: 3.6,
    status: 'active',
    createdAt: new Date('2021-09-01'),
    updatedAt: new Date('2023-01-10')
  },
  {
    id: '3',
    studentId: 'STU003',
    name: 'Mike Johnson',
    email: 'mike.johnson@student.com',
    phone: '+1234567892',
    address: '789 Pine Rd, City, State',
    dateOfBirth: new Date('2001-03-10'),
    enrollmentDate: new Date('2023-09-01'),
    course: 'Engineering',
    year: 1,
    semester: 1,
    gpa: 3.9,
    status: 'active',
    createdAt: new Date('2023-09-01'),
    updatedAt: new Date('2023-12-20')
  }
];

export const mockRecords: Record[] = [
  {
    id: '1',
    studentId: '218123456',
    name: 'Shella Kernell',
    course: 'BS Nursing',
    status: 'Graduate',
    location: 'VAULT 1; 1st Row 2nd Column',
    type: 'academic',
    title: 'Dean\'s List Achievement',
    description: 'Student achieved Dean\'s List for Fall 2023 semester with GPA above 3.5',
    date: new Date('2023-12-15'),
    createdBy: 'admin',
    createdAt: new Date('2023-12-15'),
    updatedAt: new Date('2023-12-15')
  },
  {
    id: '2',
    studentId: '218123789',
    name: 'Barry Dela Cruz',
    course: 'Bs RadTech',
    status: 'Undergraduate',
    location: 'VAULT 5; 3rd Row 1st Column',
    type: 'achievement',
    title: 'Programming Competition Winner',
    description: 'First place in the annual programming competition',
    date: new Date('2023-11-20'),
    createdBy: 'admin',
    createdAt: new Date('2023-11-20'),
    updatedAt: new Date('2023-11-20')
  },
  {
    id: '3',
    studentId: '218123999',
    name: 'Maria Santos',
    course: 'BS Business Administration',
    status: 'Graduate',
    location: 'VAULT 2; 2nd Row 3rd Column',
    type: 'academic',
    title: 'Midterm Exam Results',
    description: 'Excellent performance in Business Strategy midterm exam',
    date: new Date('2023-10-15'),
    createdBy: 'admin',
    createdAt: new Date('2023-10-15'),
    updatedAt: new Date('2023-10-15')
  },
  {
    id: '4',
    studentId: '218123888',
    name: 'Carlos Rodriguez',
    course: 'BS Engineering',
    status: 'Undergraduate',
    location: 'VAULT 3; 1st Row 1st Column',
    type: 'disciplinary',
    title: 'Late Submission Warning',
    description: 'Warning issued for late submission of assignment',
    date: new Date('2023-12-01'),
    createdBy: 'admin',
    createdAt: new Date('2023-12-01'),
    updatedAt: new Date('2023-12-01')
  }
];
