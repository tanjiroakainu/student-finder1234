import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getStudentById, addStudent, updateStudent } from '../../utils/dataManager';
import { StudentFormData, StudentFormErrors } from '../../types';

const StudentForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState<StudentFormData>({
    name: '',
    phone: '',
    status: 'active',
    username: '',
    password: ''
  });

  const [errors, setErrors] = useState<StudentFormErrors>({});

  useEffect(() => {
    if (isEdit && id) {
      const student = getStudentById(id);
      if (student) {
        setFormData({
          name: student.name,
          phone: student.phone,
          status: student.status,
          username: student.email, // username is the email
          password: ''
        });
      }
    }
  }, [id, isEdit]);

  const validateForm = (): boolean => {
    const newErrors: StudentFormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }

    if (!formData.status.trim()) {
      newErrors.status = 'Status is required';
    }

    if (!isEdit && !formData.password.trim()) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      try {
        if (isEdit && id) {
          // Update existing student
          const student = getStudentById(id);
          const studentData = {
            studentId: student?.studentId || '',
            name: formData.name,
            email: formData.username, // username becomes email
            phone: formData.phone,
            address: student?.address || '',
            dateOfBirth: student?.dateOfBirth || new Date(),
            enrollmentDate: student?.enrollmentDate || new Date(),
            course: student?.course || '',
            year: student?.year || 1,
            semester: student?.semester || 1,
            gpa: student?.gpa || 0,
            status: formData.status as 'active' | 'inactive' | 'graduated' | 'suspended'
          };
          
          const updated = updateStudent(id, studentData);
          if (updated) {
            // Update password if provided
            if (formData.password.trim()) {
              localStorage.setItem(`user_password_${formData.username}`, formData.password);
            }
            alert('User updated successfully!');
            navigate('/admin/students');
          } else {
            alert('Failed to update user!');
          }
        } else {
          // Create new user
          const randomId = Date.now().toString();
          const studentData = {
            studentId: `STU${randomId.slice(-6)}`,
            name: formData.name,
            email: formData.username,
            phone: formData.phone,
            address: '',
            dateOfBirth: new Date('2000-01-01'),
            enrollmentDate: new Date(),
            course: '',
            year: 1,
            semester: 1,
            gpa: 0,
            status: formData.status as 'active' | 'inactive' | 'graduated' | 'suspended'
          };
          
          const newStudent = addStudent(studentData);
          if (newStudent) {
            // Set the password
            localStorage.setItem(`user_password_${formData.username}`, formData.password);
            alert('User created successfully!');
            navigate('/admin/students');
          } else {
            alert('Failed to create user!');
          }
        }
      } catch (error) {
        console.error('Error saving user:', error);
        alert('An error occurred while saving the user!');
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name as keyof StudentFormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>{isEdit ? 'Edit User' : 'Add New User'}</h1>
        <button 
          onClick={() => navigate('/admin/students')}
          className="btn btn-secondary"
        >
          Back to Users
        </button>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="name">
                Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-input"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter full name"
              />
              {errors.name && <div className="alert alert-danger" style={{ fontSize: '14px', marginTop: '5px', padding: '8px 12px' }}>{errors.name}</div>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="phone">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                className="form-input"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />
              {errors.phone && <div className="alert alert-danger" style={{ fontSize: '14px', marginTop: '5px', padding: '8px 12px' }}>{errors.phone}</div>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="status">
                Status *
              </label>
              <select
                id="status"
                name="status"
                className="form-select"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
              {errors.status && <div className="alert alert-danger" style={{ fontSize: '14px', marginTop: '5px', padding: '8px 12px' }}>{errors.status}</div>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="username">
                Username *
              </label>
              <input
                type="text"
                id="username"
                name="username"
                className="form-input"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter username"
              />
              {errors.username && <div className="alert alert-danger" style={{ fontSize: '14px', marginTop: '5px', padding: '8px 12px' }}>{errors.username}</div>}
            </div>

            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label className="form-label" htmlFor="password">
                Password {!isEdit && '*'}
              </label>
              <input
                type="password"
                id="password"
                name="password"
                className="form-input"
                value={formData.password}
                onChange={handleChange}
                placeholder={isEdit ? "Leave blank to keep current password" : "Enter password for login"}
              />
              {errors.password && <div className="alert alert-danger" style={{ fontSize: '14px', marginTop: '5px', padding: '8px 12px' }}>{errors.password}</div>}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <button type="submit" className="btn btn-primary">
                {isEdit ? 'Update User' : 'Create User'}
            </button>
            <button 
              type="button" 
              onClick={() => navigate('/admin/students')}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentForm;
