import { Link } from 'react-router-dom';
import api from '../api/axios';

function CourseCard({ course, isEnrolled, onEnroll, onUnenroll, onDelete, role }) {
  
  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        await api.delete(`/courses/${course.id}`);
        if (onDelete) onDelete(course.id);
      } catch (error) {
        alert("Failed to delete course");
      }
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-100 flex flex-col">
      <h3 className="text-lg font-semibold mb-2">{course.title}</h3>
      <p className="text-gray-600 text-sm mb-4 flex-grow">{course.description}</p>
      
      {course.instructor && (
        <p className="text-xs text-gray-500 mb-4">Instructor: {course.instructor.name}</p>
      )}

      <div className="flex gap-2 mt-auto pt-4 border-t border-gray-100">
        {role === 'Student' && (
          isEnrolled ? (
            <Link 
              to={`/courses/${course.id}`}
              className="w-full text-center px-4 py-2 bg-green-50 text-green-700 rounded border border-green-200 hover:bg-green-100 transition-colors"
            >
              View Course
            </Link>
          ) : (
            <button 
              onClick={() => onEnroll(course.id)}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              Enroll
            </button>
          )
        )}

        {(role === 'Instructor' || role === 'Admin') && (
          <>
            <Link 
              to={`/courses/${course.id}`}
              className="flex-1 text-center px-4 py-2 bg-blue-50 text-blue-700 rounded hover:bg-blue-100 transition-colors"
            >
              View
            </Link>
            <Link 
              to={`/edit-course/${course.id}`}
              className="flex-1 text-center px-4 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
            >
              Edit
            </Link>
            <button 
              onClick={handleDelete}
              className="flex-1 px-4 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default CourseCard;
