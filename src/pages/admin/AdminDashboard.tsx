import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import StudentList from '../../components/admin/StudentList';
import StudentForm from '../../components/admin/StudentForm';
import RecordList from '../../components/admin/RecordList';
import RecordForm from '../../components/admin/RecordForm';
import AdminStats from '../../components/admin/AdminStats';

const AdminDashboard: React.FC = () => {
  const { logout } = useAuth();
  const location = useLocation();

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-content">
          <Link to="/admin" className="navbar-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <img 
                src="/logo/logo123.png" 
                alt="QuickFind Logo" 
                style={{ 
                  height: '40px', 
                  width: 'auto',
                  borderRadius: '4px'
                }}
              />
              <div>
                <div>Quick find students Records Finder</div>
              </div>
            </div>
          </Link>
          <ul className="navbar-nav">
            <li>
              <Link 
                to="/admin" 
                className={location.pathname === '/admin' ? 'active' : ''}
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link 
                to="/admin/students" 
                className={location.pathname.startsWith('/admin/students') ? 'active' : ''}
              >
                Users
              </Link>
            </li>
            <li>
              <Link 
                to="/admin/records" 
                className={location.pathname.startsWith('/admin/records') ? 'active' : ''}
              >
                Records
              </Link>
            </li>
            <li>
              <button 
                onClick={logout}
                className="btn btn-secondary"
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<AdminStats />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/students/new" element={<StudentForm />} />
          <Route path="/students/edit/:id" element={<StudentForm />} />
          <Route path="/records" element={<RecordList />} />
          <Route path="/records/new" element={<RecordForm />} />
          <Route path="/records/edit/:id" element={<RecordForm />} />
        </Routes>
      </div>
    </div>
  );
};

export default AdminDashboard;
