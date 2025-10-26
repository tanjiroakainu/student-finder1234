import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import StudentProfile from '../../components/student/StudentProfile';
import StudentRecords from '../../components/student/StudentRecords';

const StudentDashboard: React.FC = () => {
  const { logout } = useAuth();
  const location = useLocation();

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-content">
          <Link to="/student" className="navbar-brand">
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
                to="/student" 
                className={location.pathname === '/student' ? 'active' : ''}
              >
                Profile
              </Link>
            </li>
            <li>
              <Link 
                to="/student/records" 
                className={location.pathname.startsWith('/student/records') ? 'active' : ''}
              >
                My Records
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
          <Route path="/" element={<StudentProfile />} />
          <Route path="/records" element={<StudentRecords />} />
        </Routes>
      </div>
    </div>
  );
};

export default StudentDashboard;
