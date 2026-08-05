import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    window.location.href = '/login';
  };

  if (!token) return null;

  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/dashboard" className="text-xl font-bold text-blue-600">
          Simple LMS
        </Link>
        <div className="flex space-x-4 items-center">
          <Link to="/dashboard" className="text-gray-600 hover:text-blue-600">Dashboard</Link>
          <Link to="/courses" className="text-gray-600 hover:text-blue-600">All Courses</Link>
          
          {role === 'Student' && (
            <Link to="/my-courses" className="text-gray-600 hover:text-blue-600">My Courses</Link>
          )}
          
          {(role === 'Instructor' || role === 'Admin') && (
            <Link to="/add-course" className="text-gray-600 hover:text-blue-600">Add Course</Link>
          )}

          <Link to="/profile" className="text-gray-600 hover:text-blue-600">Profile</Link>
          <button 
            onClick={handleLogout}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
