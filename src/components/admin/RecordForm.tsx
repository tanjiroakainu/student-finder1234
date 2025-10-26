import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { getRecordById, addRecord, updateRecord } from '../../utils/dataManager';
import { RecordFormData } from '../../types';

const RecordForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const studentIdParam = searchParams.get('studentId');
  
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState<RecordFormData>({
    studentId: studentIdParam || '',
    name: '',
    course: '',
    status: 'Undergraduate',
    location: ''
  });

  const [errors, setErrors] = useState<Partial<RecordFormData>>({});

  useEffect(() => {
    if (isEdit && id) {
      const record = getRecordById(id);
      if (record) {
        setFormData({
          studentId: record.studentId,
          name: record.name,
          course: record.course,
          status: record.status,
          location: record.location
        });
      }
    }
  }, [id, isEdit]);

  const validateForm = (): boolean => {
    const newErrors: Partial<RecordFormData> = {};

    if (!formData.studentId.trim()) {
      newErrors.studentId = 'ID number is required';
    }

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.course.trim()) {
      newErrors.course = 'Course is required';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      try {
        if (isEdit && id) {
          // Update existing record
          const recordData = {
            studentId: formData.studentId,
            name: formData.name,
            course: formData.course,
            status: formData.status as 'Graduate' | 'Undergraduate',
            location: formData.location,
            type: 'academic' as any,
            title: '',
            description: '',
            date: new Date(),
            createdBy: 'admin'
          };
          
          const updated = updateRecord(id, recordData);
          if (updated) {
            alert('Record updated successfully!');
            navigate('/admin/records');
          } else {
            alert('Failed to update record!');
          }
        } else {
          // Create new record
          const recordData = {
            studentId: formData.studentId,
            name: formData.name,
            course: formData.course,
            status: formData.status as 'Graduate' | 'Undergraduate',
            location: formData.location,
            type: 'academic' as any,
            title: '',
            description: '',
            date: new Date(),
            createdBy: 'admin'
          };
          
          const newRecord = addRecord(recordData);
          if (newRecord) {
            alert('Record created successfully!');
            navigate('/admin/records');
          } else {
            alert('Failed to create record!');
          }
        }
      } catch (error) {
        console.error('Error saving record:', error);
        alert('An error occurred while saving the record!');
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name as keyof RecordFormData]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>{isEdit ? 'Edit Record' : 'Add New Record'}</h1>
        <button 
          onClick={() => navigate('/admin/records')}
          className="btn btn-secondary"
        >
          Back to Records
        </button>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="studentId">
                ID Number *
              </label>
              <input
                type="text"
                id="studentId"
                name="studentId"
                className="form-input"
                value={formData.studentId}
                onChange={handleChange}
                placeholder="Enter student ID"
                disabled={Boolean(studentIdParam)}
              />
              {errors.studentId && <div style={{ color: '#dc3545', fontSize: '14px', marginTop: '5px' }}>{errors.studentId}</div>}
            </div>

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
                placeholder="Enter student name"
              />
              {errors.name && <div style={{ color: '#dc3545', fontSize: '14px', marginTop: '5px' }}>{errors.name}</div>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="course">
                Course *
              </label>
              <input
                type="text"
                id="course"
                name="course"
                className="form-input"
                value={formData.course}
                onChange={handleChange}
                placeholder="Enter course"
              />
              {errors.course && <div style={{ color: '#dc3545', fontSize: '14px', marginTop: '5px' }}>{errors.course}</div>}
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
                <option value="Undergraduate">Undergraduate</option>
                <option value="Graduate">Graduate</option>
              </select>
            </div>

            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label className="form-label" htmlFor="location">
                Location *
              </label>
              <input
                type="text"
                id="location"
                name="location"
                className="form-input"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter location (e.g., VAULT 1; 1st Row 2nd Column)"
              />
              {errors.location && <div style={{ color: '#dc3545', fontSize: '14px', marginTop: '5px' }}>{errors.location}</div>}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <button type="submit" className="btn btn-primary">
              {isEdit ? 'Update Record' : 'Create Record'}
            </button>
            <button 
              type="button" 
              onClick={() => navigate('/admin/records')}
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

export default RecordForm;
