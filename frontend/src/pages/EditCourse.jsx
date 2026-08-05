import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';

function EditCourse() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ title: '', description: '' });
  const [course, setCourse] = useState(null);
  const [files, setFiles] = useState({ video: null, pdf: null, ppt: null });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchCourse = async () => {
    try {
      const response = await api.get(`/courses/${id}`);
      setCourse(response.data);
      setFormData({ title: response.data.title, description: response.data.description });
    } catch (err) {
      setError('Failed to fetch course details');
    }
  };

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const handleFileChange = (e, type) => {
    setFiles({ ...files, [type]: e.target.files[0] });
  };

  const handleFileDelete = async (type) => {
    if (window.confirm(`Are you sure you want to delete the ${type}?`)) {
      try {
        await api.delete(`/courses/${id}/upload/${type}`);
        fetchCourse(); // Refresh course data
      } catch (err) {
        alert(err.response?.data?.detail || `Failed to delete ${type}`);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      // 1. Update Course details
      await api.put(`/courses/${id}`, formData);

      // 2. Upload Files if any
      const uploadPromises = [];
      for (const type of ['video', 'pdf', 'ppt']) {
        if (files[type]) {
          const fileData = new FormData();
          fileData.append('file_type', type);
          fileData.append('file', files[type]);
          uploadPromises.push(
            api.post(`/courses/${id}/upload`, fileData, {
              headers: { 'Content-Type': 'multipart/form-data' }
            })
          );
        }
      }

      if (uploadPromises.length > 0) {
        await Promise.all(uploadPromises);
      }

      navigate('/courses');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to update course or upload files');
    } finally {
      setLoading(false);
    }
  };

  if (!course) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white p-8 rounded-lg shadow border border-gray-100">
      <h2 className="text-2xl font-bold mb-6">Edit Course</h2>
      {error && <div className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm">{error}</div>}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Course Title</label>
          <input
            type="text"
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            required
            rows="5"
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
          ></textarea>
        </div>

        <div className="border-t border-gray-200 pt-4">
          <h3 className="text-lg font-semibold mb-4">Course Materials</h3>
          
          <div className="space-y-6">
            {/* Video */}
            <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">Video (.mp4)</label>
                {course.video_path && (
                  <button type="button" onClick={() => handleFileDelete('video')} className="text-red-600 text-sm hover:underline">
                    Delete Current Video
                  </button>
                )}
              </div>
              {course.video_path && <p className="text-xs text-green-600 mb-2">✓ Video is currently uploaded</p>}
              <input
                type="file"
                accept=".mp4"
                onChange={(e) => handleFileChange(e, 'video')}
                className="w-full text-sm text-gray-500 file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
            </div>
            
            {/* PDF */}
            <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">PDF Notes (.pdf)</label>
                {course.pdf_path && (
                  <button type="button" onClick={() => handleFileDelete('pdf')} className="text-red-600 text-sm hover:underline">
                    Delete Current PDF
                  </button>
                )}
              </div>
              {course.pdf_path && <p className="text-xs text-green-600 mb-2">✓ PDF is currently uploaded</p>}
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => handleFileChange(e, 'pdf')}
                className="w-full text-sm text-gray-500 file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
            </div>

            {/* PPT */}
            <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">Presentation (.ppt, .pptx)</label>
                {course.ppt_path && (
                  <button type="button" onClick={() => handleFileDelete('ppt')} className="text-red-600 text-sm hover:underline">
                    Delete Current PPT
                  </button>
                )}
              </div>
              {course.ppt_path && <p className="text-xs text-green-600 mb-2">✓ Presentation is currently uploaded</p>}
              <input
                type="file"
                accept=".ppt,.pptx"
                onChange={(e) => handleFileChange(e, 'ppt')}
                className="w-full text-sm text-gray-500 file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
            </div>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 w-full md:w-auto"
        >
          {loading ? 'Updating...' : 'Update Course'}
        </button>
      </form>
    </div>
  );
}

export default EditCourse;
