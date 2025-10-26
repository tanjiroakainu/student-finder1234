import React, { useState, useEffect } from 'react';
import { getSystemStats, getRecords } from '../../utils/dataManager';

const AdminStats: React.FC = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    activeStudents: 0,
    totalRecords: 0,
    recentRecords: 0
  });
  const [recentRecords, setRecentRecords] = useState<any[]>([]);

  useEffect(() => {
    const loadData = () => {
      const systemStats = getSystemStats();
      setStats(systemStats);
      
      // Get all records and sort by date (most recent first)
      const records = getRecords();
      const sortedRecords = records.sort((a, b) => {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      });
      
      // Show the 5 most recent records
      setRecentRecords(sortedRecords.slice(0, 5));
    };
    
    loadData();
    
    // Refresh data every 5 seconds to show real-time updates
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fade-in-up">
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
          <h1 style={{ margin: 0 }}>San Pedro College</h1>
          <p style={{ color: 'rgba(4, 39, 64, 0.8)', margin: '5px 0 0 0' }}>
            Student Records Management System
          </p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-number">{stats.totalStudents}</div>
          <div className="stat-label">Total Users</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-number">{stats.activeStudents}</div>
          <div className="stat-label">Active Users</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-number">{stats.totalRecords}</div>
          <div className="stat-label">Total Records</div>
        </div>
      </div>

      <div className="card">
        <h3>Quick Actions</h3>
        <div className="btn-group">
          <a href="/admin/students/new" className="btn btn-primary">
            Add new user
          </a>
          <a href="/admin/records/new" className="btn btn-success">
            Add New Record
          </a>
          <a href="/admin/students" className="btn btn-secondary">
            View all users
          </a>
          <a href="/admin/records" className="btn btn-secondary">
            View All Records
          </a>
        </div>
      </div>

      <div className="card">
        <h3>Recent Activity</h3>
        <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
          {recentRecords.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: 'rgba(4, 39, 64, 0.7)' }}>
              No recent activity. Records will appear here when created.
            </div>
          ) : (
            recentRecords.map(record => (
              <div key={record.id} style={{ 
                padding: '10px', 
                borderBottom: '1px solid #eee',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
              <div>
                <strong>{record.name || 'Unnamed Record'}</strong>
                <br />
                <small style={{ color: 'rgba(4, 39, 64, 0.7)' }}>
                  ID: {record.studentId} • Course: {record.course} • {new Date(record.date).toLocaleDateString()}
                </small>
              </div>
                <span style={{ 
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  backgroundColor: record.type === 'academic' ? 'rgba(190, 143, 39, 0.1)' : 
                                  record.type === 'disciplinary' ? 'rgba(239, 68, 68, 0.1)' : 
                                  record.type === 'achievement' ? 'rgba(16, 185, 129, 0.1)' :
                                  'rgba(8, 76, 115, 0.1)',
                  color: record.type === 'academic' ? 'var(--primary-gold)' : 
                         record.type === 'disciplinary' ? '#EF4444' : 
                         record.type === 'achievement' ? '#10B981' :
                         'var(--accent-blue)'
                }}>
                  {record.type}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
      
    </div>
  );
};

export default AdminStats;
