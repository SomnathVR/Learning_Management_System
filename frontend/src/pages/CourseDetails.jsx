import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';

function CourseDetails() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await api.get(`/courses/${id}`);
        setCourse(res.data);
      } catch (err) {
        setError(err.response?.data?.detail || "Failed to load course");
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

  if (loading) return <div className="text-center mt-10">Loading course...</div>;
  if (error) return <div className="text-center mt-10 text-red-600">{error}</div>;
  if (!course) return null;

  return (
    <div className="max-w-4xl mx-auto mt-6 bg-white p-8 rounded-lg shadow border border-gray-100">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-3xl font-bold mb-2">{course.title}</h2>
          <p className="text-gray-500">Instructor: {course.instructor.name}</p>
        </div>
        <Link to="/courses" className="text-blue-600 hover:underline">Back to Courses</Link>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-2">About this Course</h3>
        <p className="text-gray-700 whitespace-pre-wrap">{course.description}</p>
      </div>

      <div className="border-t border-gray-200 pt-8">
        <h3 className="text-2xl font-bold mb-6">Learning Materials</h3>

        {/* Video Player */}
        {course.video_path ? (
          <div className="mb-8">
            <h4 className="text-lg font-semibold mb-3">Course Video</h4>
            <div className="bg-black rounded-lg overflow-hidden flex justify-center w-full max-w-3xl mx-auto shadow-lg">
              <video 
                controls 
                className="w-full max-h-[500px]"
                src={`http://15.207.117.55:8000/${course.video_path}`}
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        ) : (
          <p className="text-gray-500 italic mb-6">No video uploaded for this course.</p>
        )}

        {/* Document Downloads */}
        <div className="flex flex-col md:flex-row gap-4 mt-6">
          {course.pdf_path ? (
            <a 
              href={`http://15.207.117.55:8000/${course.pdf_path}`}
              target="_blank" 
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-red-50 text-red-700 border border-red-200 py-3 rounded-lg hover:bg-red-100 transition-colors font-medium"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              Download PDF Notes
            </a>
          ) : (
            <div className="flex-1 p-3 bg-gray-50 border border-gray-200 rounded-lg text-center text-gray-400 italic">No PDF Available</div>
          )}

          {course.ppt_path ? (
            <a 
              href={`http://15.207.117.55:8000/${course.ppt_path}`}
              target="_blank" 
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-orange-50 text-orange-700 border border-orange-200 py-3 rounded-lg hover:bg-orange-100 transition-colors font-medium"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
              Download Presentation
            </a>
          ) : (
            <div className="flex-1 p-3 bg-gray-50 border border-gray-200 rounded-lg text-center text-gray-400 italic">No PPT Available</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CourseDetails;
