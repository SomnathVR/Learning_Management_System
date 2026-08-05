import { useEffect, useState } from 'react';
import api from '../api/axios';
import CourseCard from '../components/CourseCard';

function MyCourses() {
  const [enrollments, setEnrollments] = useState([]);
  const role = localStorage.getItem('role');

  useEffect(() => {
    const fetchMyCourses = async () => {
      try {
        const response = await api.get('/enrollments/my');
        setEnrollments(response.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMyCourses();
  }, []);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">My Enrolled Courses</h2>
      
      {enrollments.length === 0 ? (
        <p className="text-gray-500">You are not enrolled in any courses yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrollments.map(enrollment => (
            <CourseCard 
              key={enrollment.id} 
              course={enrollment.course} 
              role={role}
              isEnrolled={true}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default MyCourses;
