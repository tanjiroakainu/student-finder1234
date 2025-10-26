import React, { useEffect } from 'react';
import { getStudents, getRecords } from '../utils/dataManager';

const DataInitializer: React.FC = () => {
  useEffect(() => {
    // Initialize data when the app starts
    const initializeData = async () => {
      try {
        // This will load default data if localStorage is empty
        const students = getStudents();
        const records = getRecords();
        
        console.log('✓ Data initialized successfully');
        console.log('✓ System ready for admin access');
        console.log(`✓ Loaded ${students.length} users`);
        console.log(`✓ Loaded ${records.length} records`);
      } catch (error) {
        console.error('Error initializing data:', error);
      }
    };

    // Add a small delay to ensure this runs before any authentication attempts
    const timer = setTimeout(initializeData, 100);
    
    return () => clearTimeout(timer);
  }, []);

  return null; // This component doesn't render anything
};

export default DataInitializer;
