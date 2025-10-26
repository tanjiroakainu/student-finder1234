import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getStudentByEmail } from '../../utils/dataManager';

const StudentProfile: React.FC = () => {
  const { user } = useAuth();
  const [student, setStudent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const loadStudentData = () => {
      if (user?.email) {
        const studentData = getStudentByEmail(user.email);
        setStudent(studentData);
      }
      setLoading(false);
    };
    
    loadStudentData();
    
    // Refresh data every 5 seconds
    const interval = setInterval(loadStudentData, 5000);
    return () => clearInterval(interval);
  }, [user?.email]);

  if (loading) {
    return (
      <div className="card">
        <div className="loading">
          <p>Loading student profile...</p>
        </div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="card">
        <div className="alert alert-danger">
          Student profile not found. Please contact the administrator.
        </div>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    const statusColors = {
      active: { bg: '#d4edda', color: '#155724' },
      inactive: { bg: '#f8d7da', color: '#721c24' },
      graduated: { bg: '#d1ecf1', color: '#0c5460' },
      suspended: { bg: '#fff3cd', color: '#856404' }
    };
    
    const colors = statusColors[status as keyof typeof statusColors] || statusColors.active;
    
    return (
      <span style={{
        padding: '6px 12px',
        borderRadius: '4px',
        fontSize: '14px',
        fontWeight: '500',
        backgroundColor: colors.bg,
        color: colors.color
      }}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
        <img 
          src="/logo/logo123.png" 
          alt="QuickFind Logo" 
          style={{ 
            height: '50px', 
            width: 'auto',
            borderRadius: '6px'
          }}
        />
        <div>
          <h1 style={{ margin: 0 }}>My Profile</h1>
          <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: '5px 0 0 0' }}>
            View and manage your student information
          </p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-number">{student.gpa.toFixed(2)}</div>
          <div className="stat-label">Current GPA</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-number">{student.year}</div>
          <div className="stat-label">Academic Year</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-number">{student.semester}</div>
          <div className="stat-label">Current Semester</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-number">
            {getStatusBadge(student.status)}
          </div>
          <div className="stat-label">Status</div>
        </div>
      </div>

      <div className="card">
        <h3>Personal Information</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          <div>
            <label style={{ fontWeight: '600', color: 'var(--text-dark)', display: 'block', marginBottom: '5px' }}>
              Student ID
            </label>
            <p style={{ margin: '0 0 15px 0', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
              {student.studentId}
            </p>
          </div>

          <div>
            <label style={{ fontWeight: '600', color: 'var(--text-dark)', display: 'block', marginBottom: '5px' }}>
              Full Name
            </label>
            <p style={{ margin: '0 0 15px 0', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
              {student.name}
            </p>
          </div>

          <div>
            <label style={{ fontWeight: '600', color: 'var(--text-dark)', display: 'block', marginBottom: '5px' }}>
              Email Address
            </label>
            <p style={{ margin: '0 0 15px 0', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
              {student.email}
            </p>
          </div>

          <div>
            <label style={{ fontWeight: '600', color: 'var(--text-dark)', display: 'block', marginBottom: '5px' }}>
              Phone Number
            </label>
            <p style={{ margin: '0 0 15px 0', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
              {student.phone}
            </p>
          </div>

          <div>
            <label style={{ fontWeight: '600', color: 'var(--text-dark)', display: 'block', marginBottom: '5px' }}>
              Date of Birth
            </label>
            <p style={{ margin: '0 0 15px 0', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
              {new Date(student.dateOfBirth).toLocaleDateString()}
            </p>
          </div>

          <div>
            <label style={{ fontWeight: '600', color: 'var(--text-dark)', display: 'block', marginBottom: '5px' }}>
              Enrollment Date
            </label>
            <p style={{ margin: '0 0 15px 0', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
              {new Date(student.enrollmentDate).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div style={{ marginTop: '20px' }}>
          <label style={{ fontWeight: '600', color: '#333', display: 'block', marginBottom: '5px' }}>
            Address
          </label>
          <p style={{ margin: '0', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
            {student.address}
          </p>
        </div>
      </div>

      <div className="card">
        <h3>Academic Information</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          <div>
            <label style={{ fontWeight: '600', color: 'var(--text-dark)', display: 'block', marginBottom: '5px' }}>
              Course/Program
            </label>
            <p style={{ margin: '0 0 15px 0', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
              {student.course}
            </p>
          </div>

          <div>
            <label style={{ fontWeight: '600', color: 'var(--text-dark)', display: 'block', marginBottom: '5px' }}>
              Academic Year
            </label>
            <p style={{ margin: '0 0 15px 0', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
              Year {student.year}
            </p>
          </div>

          <div>
            <label style={{ fontWeight: '600', color: 'var(--text-dark)', display: 'block', marginBottom: '5px' }}>
              Current Semester
            </label>
            <p style={{ margin: '0 0 15px 0', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
              Semester {student.semester}
            </p>
          </div>

          <div>
            <label style={{ fontWeight: '600', color: 'var(--text-dark)', display: 'block', marginBottom: '5px' }}>
              Grade Point Average
            </label>
            <p style={{ margin: '0 0 15px 0', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
              {student.gpa.toFixed(2)}
            </p>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default StudentProfile;
