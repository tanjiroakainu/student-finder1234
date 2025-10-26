import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getStudentByEmail, getRecordsByStudentId } from '../../utils/dataManager';
import { Record } from '../../types';

const StudentRecords: React.FC = () => {
  const { user } = useAuth();
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [student, setStudent] = useState<any>(null);
  const [studentRecords, setStudentRecords] = useState<Record[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const loadStudentData = () => {
      if (user?.email) {
        const studentData = getStudentByEmail(user.email);
        setStudent(studentData);
        
        if (studentData) {
          const records = getRecordsByStudentId(studentData.studentId);
          setStudentRecords(records);
        }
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
          <p>Loading student records...</p>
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
  
  const filteredRecords = studentRecords.filter(record => {
    return typeFilter === 'all' || record.type === typeFilter;
  });

  const getTypeBadge = (type: string) => {
    const typeColors = {
      academic: { bg: 'rgba(190, 143, 39, 0.1)', color: 'var(--primary-gold)' },
      disciplinary: { bg: 'rgba(239, 68, 68, 0.1)', color: '#EF4444' },
      achievement: { bg: 'rgba(16, 185, 129, 0.1)', color: '#10B981' },
      medical: { bg: 'rgba(8, 76, 115, 0.1)', color: 'var(--accent-blue)' },
      other: { bg: 'rgba(4, 39, 64, 0.1)', color: 'var(--text-dark)' }
    };
    
    const colors = typeColors[type as keyof typeof typeColors] || typeColors.other;
    
    return (
      <span style={{
        padding: '4px 8px',
        borderRadius: '4px',
        fontSize: '12px',
        backgroundColor: colors.bg,
        color: colors.color
      }}>
        {type.charAt(0).toUpperCase() + type.slice(1)}
      </span>
    );
  };

  const getTypeIcon = (type: string) => {
    const icons = {
      academic: '📚',
      disciplinary: '⚠️',
      achievement: '🏆',
      medical: '🏥',
      other: '📄'
    };
    return icons[type as keyof typeof icons] || '📄';
  };

  const getStatusBadge = (status: string) => {
    const statusColors = {
      Graduate: { bg: 'rgba(16, 185, 129, 0.1)', color: '#10B981' },
      Undergraduate: { bg: 'rgba(190, 143, 39, 0.1)', color: 'var(--primary-gold)' }
    };
    
    const displayStatus = status || 'Graduate';
    const colors = statusColors[displayStatus as keyof typeof statusColors] || statusColors.Graduate;
    
    return (
      <span style={{
        padding: '4px 8px',
        borderRadius: '4px',
        fontSize: '12px',
        backgroundColor: colors.bg,
        color: colors.color,
        fontWeight: '500'
      }}>
        {displayStatus}
      </span>
    );
  };

  return (
    <div>
      <h1>My Records</h1>
      <p style={{ color: 'rgba(4, 39, 64, 0.8)', marginBottom: '30px' }}>
        View your academic and personal records
      </p>

      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-number">{studentRecords.length}</div>
          <div className="stat-label">Total Records</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-number">
            {studentRecords.filter(r => r.type === 'academic').length}
          </div>
          <div className="stat-label">Academic Records</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-number">
            {studentRecords.filter(r => r.type === 'achievement').length}
          </div>
          <div className="stat-label">Achievements</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-number">
            {studentRecords.filter(r => r.type === 'disciplinary').length}
          </div>
          <div className="stat-label">Disciplinary Records</div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <div style={{ minWidth: '200px' }}>
            <select
              className="form-select"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="all">All Record Types</option>
              <option value="academic">Academic</option>
              <option value="disciplinary">Disciplinary</option>
              <option value="achievement">Achievement</option>
              <option value="medical">Medical</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        {filteredRecords.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'rgba(4, 39, 64, 0.7)' }}>
            No records found matching your criteria.
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '20px' }}>
            {filteredRecords.map(record => (
              <div key={record.id} style={{
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                padding: '20px',
                backgroundColor: '#fafafa'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '20px' }}>{getTypeIcon(record.type)}</span>
                    <div>
                      <h4 style={{ margin: '0 0 5px 0', color: 'var(--text-dark)' }}>{record.name || 'No Name'}</h4>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {getTypeBadge(record.type)}
                        {getStatusBadge(record.status)}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div style={{ 
                  backgroundColor: 'white',
                  padding: '15px',
                  borderRadius: '4px',
                  border: '1px solid #e0e0e0'
                }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                    <div>
                      <strong>ID:</strong> {record.studentId || 'N/A'}
                    </div>
                    <div>
                      <strong>Course:</strong> {record.course || 'N/A'}
                    </div>
                    <div style={{ gridColumn: '1 / -1' }}>
                      <strong>Location:</strong> {record.location || 'Not Assigned'}
                    </div>
                  </div>
                </div>
                
                <div style={{ 
                  marginTop: '10px',
                  fontSize: '12px',
                  color: 'rgba(4, 39, 64, 0.6)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span>Created: {new Date(record.createdAt).toLocaleDateString()}</span>
                  <span>Updated: {new Date(record.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentRecords;
