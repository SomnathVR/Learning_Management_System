import { useEffect, useState } from 'react';
import api from '../api/axios';

function Profile() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/users/me');
        setProfile(response.data);
      } catch (err) {
        setError('Failed to load profile');
      }
    };
    fetchProfile();
  }, []);

  if (error) return <div className="text-red-600">{error}</div>;
  if (!profile) return <div>Loading profile...</div>;

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-lg shadow border border-gray-100">
      <h2 className="text-2xl font-bold mb-6 border-b pb-2">My Profile</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-500">Name</label>
          <p className="text-lg font-semibold">{profile.name}</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-500">Email</label>
          <p className="text-lg">{profile.email}</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-500">Role</label>
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mt-1">
            {profile.role}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Profile;
