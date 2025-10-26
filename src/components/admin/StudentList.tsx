import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getStudents } from '../../utils/dataManager';
import { Student } from '../../types';

const StudentList: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  useEffect(() => {
    const loadStudents = () => {
      const studentsData = getStudents();
      setStudents(studentsData);
    };
    
    loadStudents();
    
    // Refresh data every 3 seconds to show real-time updates
    const interval = setInterval(loadStudents, 3000);
    return () => clearInterval(interval);
  }, []);

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || student.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const statusColors = {
      active: { bg: 'rgba(16, 185, 129, 0.1)', color: '#10B981' },
      inactive: { bg: 'rgba(239, 68, 68, 0.1)', color: '#EF4444' },
      graduated: { bg: 'rgba(8, 76, 115, 0.1)', color: 'var(--accent-blue)' },
      suspended: { bg: 'rgba(190, 143, 39, 0.1)', color: 'var(--primary-gold)' }
    };
    
    const colors = statusColors[status as keyof typeof statusColors] || statusColors.active;
    
    return (
      <span style={{
        padding: '4px 8px',
        borderRadius: '4px',
        fontSize: '12px',
        backgroundColor: colors.bg,
        color: colors.color
      }}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Users</h1>
        <Link to="/admin/students/new" className="btn btn-primary">
          Add new user
        </Link>
      </div>

      <div className="card">
        <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <div style={{ flex: '1', minWidth: '200px' }}>
            <input
              type="text"
              placeholder="Search users..."
              className="form-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div style={{ minWidth: '150px' }}>
            <select
              className="form-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>NAME</th>
                <th>PHONE NUMBER</th>
                <th>STATUS</th>
                <th>USERNAME</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map(student => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.phone}</td>
                  <td>{getStatusBadge(student.status)}</td>
                  <td>{student.email}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '5px' }}>
                      <Link 
                        to={`/admin/students/edit/${student.id}`}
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

        {filteredStudents.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px', color: 'rgba(4, 39, 64, 0.7)' }}>
            No students found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentList;
