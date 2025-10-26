# QuickFind - Student Record Management System

A comprehensive TypeScript React application for managing student records with role-based access control for administrators and students.

**Developed by:** Raminder Jangao  
**Tech Stack:** React + TypeScript + CSS3  
**Theme:** Galaxy Violet Design System

## Features

### Admin Features
- **Dashboard**: Overview of system statistics and recent activity
- **Student Management**: 
  - View all students with search and filter capabilities
  - Add new students with comprehensive form validation
  - Edit existing student information
  - View student records
- **Record Management**:
  - Create and manage various types of records (Academic, Disciplinary, Achievement, Medical, Other)
  - Search and filter records by type and student
  - Edit existing records

### Student Features
- **Profile View**: Complete personal and academic information display
- **Records Access**: View all personal records with filtering by type
- **Responsive Design**: Mobile-friendly interface

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Routing**: React Router DOM v6
- **Styling**: Custom CSS with responsive design
- **State Management**: React Context API
- **Authentication**: Role-based access control

## Project Structure

```
src/
├── components/
│   ├── admin/           # Admin-specific components
│   │   ├── AdminStats.tsx
│   │   ├── StudentList.tsx
│   │   ├── StudentForm.tsx
│   │   ├── RecordList.tsx
│   │   └── RecordForm.tsx
│   ├── student/         # Student-specific components
│   │   ├── StudentProfile.tsx
│   │   └── StudentRecords.tsx
│   └── ProtectedRoute.tsx
├── context/
│   └── AuthContext.tsx  # Authentication context
├── pages/
│   ├── admin/
│   │   └── AdminDashboard.tsx
│   ├── student/
│   │   └── StudentDashboard.tsx
│   └── Login.tsx
├── types/
│   └── index.ts         # TypeScript interfaces
├── utils/
│   └── mockData.ts      # Sample data
├── App.tsx
├── App.css
└── index.tsx
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd quickfind
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Demo Credentials

**Admin Access:**
- Email: `admin@gmail.com`
- Password: `admin123`

**Student Access:**
- Email: `student@school.com`
- Password: `password`

## Key Features

### Role-Based Access Control
- Separate dashboards for administrators and students
- Protected routes based on user roles
- Automatic redirection based on user permissions

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interface

### Data Management
- Form validation with error handling
- Search and filter functionality
- Real-time data updates

### User Experience
- Intuitive navigation
- Clear visual feedback
- Consistent design patterns

## Available Scripts

- `npm start`: Runs the app in development mode
- `npm build`: Builds the app for production
- `npm test`: Launches the test runner
- `npm eject`: Ejects from Create React App (one-way operation)

## Future Enhancements

- Database integration
- File upload functionality for record attachments
- Email notifications
- Advanced reporting features
- Bulk operations for administrators
- Student self-service features

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.
