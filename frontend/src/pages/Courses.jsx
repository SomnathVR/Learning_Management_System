import { useEffect, useState } from 'react';
import api from '../api/axios';
import CourseCard from '../components/CourseCard';

function Courses() {
  const [courses, setCourses] = useState([]);
  const [myEnrollments, setMyEnrollments] = useState([]);
  const role = localStorage.getItem('role');

  const fetchData = async () => {
    try {
      const coursesRes = await api.get('/courses/');
      setCourses(coursesRes.data);

      if (role === 'Student') {
        const enrollmentsRes = await api.get('/enrollments/my');
        setMyEnrollments(enrollmentsRes.data.map(e => e.course_id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [role]);

  const handleEnroll = async (courseId) => {
    try {
      await api.post('/enrollments/', { course_id: courseId });
      fetchData(); // Refresh to update enrollment status
      alert("Successfully enrolled!");
    } catch (err) {
      alert(err.response?.data?.detail || "Enrollment failed");
    }
  };

  const handleDelete = (courseId) => {
    setCourses(courses.filter(c => c.id !== courseId));
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">All Courses</h2>
      
      {courses.length === 0 ? (
        <p className="text-gray-500">No courses available at the moment.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map(course => (
            <CourseCard 
              key={course.id} 
              course={course} 
              role={role}
              isEnrolled={myEnrollments.includes(course.id)}
              onEnroll={handleEnroll}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Courses;
