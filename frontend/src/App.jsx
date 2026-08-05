import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import MyCourses from './pages/MyCourses';
import AddCourse from './pages/AddCourse';
import EditCourse from './pages/EditCourse';
import Profile from './pages/Profile';
import CourseDetails from './pages/CourseDetails';

function App() {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  // Simple authentication wrapper
  const ProtectedRoute = ({ children, allowedRoles }) => {
    if (!token) return <Navigate to="/login" />;
    if (allowedRoles && !allowedRoles.includes(role)) return <Navigate to="/dashboard" />;
    return children;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <div className="flex-grow container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Navigate to={token ? "/dashboard" : "/login"} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/courses" element={
            <ProtectedRoute>
              <Courses />
            </ProtectedRoute>
          } />
          
          <Route path="/my-courses" element={
            <ProtectedRoute allowedRoles={['Student']}>
              <MyCourses />
            </ProtectedRoute>
          } />
          
          <Route path="/add-course" element={
            <ProtectedRoute allowedRoles={['Instructor', 'Admin']}>
              <AddCourse />
            </ProtectedRoute>
          } />

          <Route path="/edit-course/:id" element={
            <ProtectedRoute allowedRoles={['Instructor', 'Admin']}>
              <EditCourse />
            </ProtectedRoute>
          } />

          <Route path="/courses/:id" element={
            <ProtectedRoute>
              <CourseDetails />
            </ProtectedRoute>
          } />

          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </div>
  );
}

export default App;
