import { Student, Record } from '../types';

// Default mock data
const defaultStudents: Student[] = [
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

const defaultRecords: Record[] = [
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

// Storage keys
const STUDENTS_KEY = 'quickfind_students';
const RECORDS_KEY = 'quickfind_records';

// Helper function to parse dates from localStorage
const parseDates = (data: any[]): any[] => {
  return data.map(item => ({
    ...item,
    dateOfBirth: item.dateOfBirth ? new Date(item.dateOfBirth) : null,
    enrollmentDate: item.enrollmentDate ? new Date(item.enrollmentDate) : null,
    date: item.date ? new Date(item.date) : null,
    createdAt: item.createdAt ? new Date(item.createdAt) : null,
    updatedAt: item.updatedAt ? new Date(item.updatedAt) : null,
  }));
};

// Students Management
export const getStudents = (): Student[] => {
  try {
    const stored = localStorage.getItem(STUDENTS_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return parseDates(parsed) as Student[];
    }
    // Initialize with default data
    saveStudents(defaultStudents);
    return defaultStudents;
  } catch (error) {
    console.error('Error loading students:', error);
    return defaultStudents;
  }
};

export const saveStudents = (students: Student[]): void => {
  try {
    localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
  } catch (error) {
    console.error('Error saving students:', error);
  }
};

export const addStudent = (student: Omit<Student, 'id' | 'createdAt' | 'updatedAt'>): Student => {
  const students = getStudents();
  const newStudent: Student = {
    ...student,
    id: Date.now().toString(),
    createdAt: new Date(),
    updatedAt: new Date()
  };
  students.push(newStudent);
  saveStudents(students);
  return newStudent;
};

export const updateStudent = (id: string, updates: Partial<Student>): Student | null => {
  const students = getStudents();
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    students[index] = {
      ...students[index],
      ...updates,
      updatedAt: new Date()
    };
    saveStudents(students);
    return students[index];
  }
  return null;
};

export const deleteStudent = (id: string): boolean => {
  const students = getStudents();
  const filtered = students.filter(s => s.id !== id);
  if (filtered.length !== students.length) {
    saveStudents(filtered);
    // Also delete related records
    const records = getRecords();
    const filteredRecords = records.filter(r => {
      const student = students.find(s => s.id === id);
      return student ? r.studentId !== student.studentId : true;
    });
    saveRecords(filteredRecords);
    return true;
  }
  return false;
};

// Records Management
export const getRecords = (): Record[] => {
  try {
    const stored = localStorage.getItem(RECORDS_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      const recordsWithDates = parseDates(parsed) as Record[];
      
      // Migrate old records to new format
      const migratedRecords = recordsWithDates.map(record => {
        // If record doesn't have new fields, migrate it
        if (!record.name || !record.course || !record.status || !record.location) {
          const students = getStudents();
          const student = students.find(s => s.studentId === record.studentId);
          
          return {
            ...record,
            name: student?.name || 'Unknown Student',
            course: student?.course || 'Unknown Course',
            status: (student?.status === 'graduated' ? 'Graduate' : 'Undergraduate') as 'Graduate' | 'Undergraduate',
            location: `VAULT ${Math.floor(Math.random() * 5) + 1}; ${Math.floor(Math.random() * 3) + 1}st Row ${Math.floor(Math.random() * 3) + 1}st Column`
          };
        }
        return record;
      });
      
      // Save migrated records if any were updated
      const needsMigration = migratedRecords.some((record, index) => 
        record !== recordsWithDates[index]
      );
      
      if (needsMigration) {
        saveRecords(migratedRecords);
      }
      
      return migratedRecords;
    }
    // Initialize with default data
    saveRecords(defaultRecords);
    return defaultRecords;
  } catch (error) {
    console.error('Error loading records:', error);
    return defaultRecords;
  }
};

export const saveRecords = (records: Record[]): void => {
  try {
    localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
  } catch (error) {
    console.error('Error saving records:', error);
  }
};

export const addRecord = (record: Omit<Record, 'id' | 'createdAt' | 'updatedAt'>): Record => {
  const records = getRecords();
  const newRecord: Record = {
    ...record,
    id: Date.now().toString(),
    createdAt: new Date(),
    updatedAt: new Date()
  };
  records.push(newRecord);
  saveRecords(records);
  return newRecord;
};

export const updateRecord = (id: string, updates: Partial<Record>): Record | null => {
  const records = getRecords();
  const index = records.findIndex(r => r.id === id);
  if (index !== -1) {
    records[index] = {
      ...records[index],
      ...updates,
      updatedAt: new Date()
    };
    saveRecords(records);
    return records[index];
  }
  return null;
};

export const deleteRecord = (id: string): boolean => {
  const records = getRecords();
  const filtered = records.filter(r => r.id !== id);
  if (filtered.length !== records.length) {
    saveRecords(filtered);
    return true;
  }
  return false;
};

// Utility functions
export const getStudentById = (id: string): Student | null => {
  const students = getStudents();
  return students.find(s => s.id === id) || null;
};

export const getStudentByEmail = (email: string): Student | null => {
  const students = getStudents();
  return students.find(s => s.email === email) || null;
};

export const getRecordsByStudentId = (studentId: string): Record[] => {
  const records = getRecords();
  return records.filter(r => r.studentId === studentId);
};

export const getRecordById = (id: string): Record | null => {
  const records = getRecords();
  return records.find(r => r.id === id) || null;
};

// Statistics
export const getSystemStats = () => {
  const students = getStudents();
  const records = getRecords();
  
  return {
    totalStudents: students.length,
    activeStudents: students.filter(s => s.status === 'active').length,
    totalRecords: records.length,
    recentRecords: records.filter(r => {
      const recordDate = new Date(r.date);
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      return recordDate >= thirtyDaysAgo;
    }).length
  };
};

// Reset data (for development/testing)
export const resetData = (): void => {
  localStorage.removeItem(STUDENTS_KEY);
  localStorage.removeItem(RECORDS_KEY);
  getStudents(); // This will initialize with default data
  getRecords(); // This will initialize with default data
};
