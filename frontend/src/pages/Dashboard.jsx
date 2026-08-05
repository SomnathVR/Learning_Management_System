import { useEffect, useState } from 'react';
import api from '../api/axios';

function Dashboard() {
  const [counts, setCounts] = useState(null);
  const [error, setError] = useState('');
  const role = localStorage.getItem('role');

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const response = await api.get('/dashboard/counts');
        setCounts(response.data);
      } catch (err) {
        const errorDetail = err.response?.data?.detail 
            ? (typeof err.response.data.detail === 'string' ? err.response.data.detail : JSON.stringify(err.response.data.detail))
            : err.message;
        setError(`Failed to load dashboard statistics. Error: ${errorDetail}`);
      }
    };
    fetchCounts();
  }, []);

  if (error) return <div className="text-red-600">{error}</div>;
  if (!counts) return <div>Loading dashboard...</div>;

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
          <h3 className="text-gray-500 text-sm font-semibold mb-1">Total Students</h3>
          <p className="text-3xl font-bold text-blue-600">{counts.total_students}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
          <h3 className="text-gray-500 text-sm font-semibold mb-1">Total Instructors</h3>
          <p className="text-3xl font-bold text-green-600">{counts.total_instructors}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
          <h3 className="text-gray-500 text-sm font-semibold mb-1">Total Courses</h3>
          <p className="text-3xl font-bold text-purple-600">{counts.total_courses}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
          <h3 className="text-gray-500 text-sm font-semibold mb-1">Total Enrollments</h3>
          <p className="text-3xl font-bold text-orange-600">{counts.total_enrollments}</p>
        </div>
      </div>

      <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-100">
        <h3 className="text-xl font-bold text-blue-800 mb-2">Welcome to your LMS</h3>
        <p className="text-blue-600">
          You are logged in as an <strong>{role}</strong>. Use the navigation bar above to explore the features available to your role.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
