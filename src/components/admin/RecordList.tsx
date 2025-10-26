import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getRecords, getStudents } from '../../utils/dataManager';
import { Record } from '../../types';

const RecordList: React.FC = () => {
  const [searchParams] = useSearchParams();
  const studentIdFilter = searchParams.get('studentId');
  
  const [records, setRecords] = useState<Record[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  useEffect(() => {
    const loadData = () => {
      const recordsData = getRecords();
      const studentsData = getStudents();
      setRecords(recordsData);
      setStudents(studentsData);
    };
    
    loadData();
    
    // Refresh data every 3 seconds to show real-time updates
    const interval = setInterval(loadData, 3000);
    return () => clearInterval(interval);
  }, []);

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || record.type === typeFilter;
    const matchesStudent = !studentIdFilter || record.studentId === studentIdFilter;
    
    return matchesSearch && matchesType && matchesStudent;
  });

  const getStudentName = (studentId: string) => {
    const student = students.find(s => s.studentId === studentId);
    return student ? student.name : studentId;
  };

  const getStatusBadge = (status: string) => {
    const statusColors = {
      Graduate: { bg: 'rgba(16, 185, 129, 0.1)', color: '#10B981' },
      Undergraduate: { bg: 'rgba(190, 143, 39, 0.1)', color: 'var(--primary-gold)' }
    };
    
    // Handle undefined or empty status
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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Records</h1>
        <Link to="/admin/records/new" className="btn btn-primary">
          Add New Record
        </Link>
      </div>

      {studentIdFilter && (
        <div className="alert alert-info">
          Showing records for graduate: <strong>{getStudentName(studentIdFilter)}</strong>
          <Link to="/admin/records" style={{ marginLeft: '10px' }}>View All Records</Link>
        </div>
      )}

      <div className="card">
        <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <div style={{ flex: '1', minWidth: '200px' }}>
            <input
              type="text"
              placeholder="Search records..."
              className="form-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div style={{ minWidth: '150px' }}>
            <select
              className="form-select"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="all">All Types</option>
              <option value="academic">Academic</option>
              <option value="disciplinary">Disciplinary</option>
              <option value="achievement">Achievement</option>
              <option value="medical">Medical</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>STUDENT ID</th>
                <th>NAME</th>
                <th>COURSE</th>
                <th>STATUS</th>
                <th>LOCATION</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map(record => (
                <tr key={record.id}>
                  <td>{record.studentId}</td>
                  <td>{record.name || 'Unknown Student'}</td>
                  <td>{record.course || 'Unknown Course'}</td>
                  <td>{getStatusBadge(record.status)}</td>
                  <td>{record.location || 'Not Assigned'}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '5px' }}>
                      <Link 
                        to={`/admin/records/edit/${record.id}`}
                        className="btn btn-secondary"
                        style={{ padding: '5px 10px', fontSize: '12px' }}
                      >
                        Edit
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredRecords.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px', color: 'rgba(4, 39, 64, 0.7)' }}>
            No records found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
};

export default RecordList;
