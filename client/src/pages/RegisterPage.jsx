
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/authContext.jsx';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [profilePicture, setProfilePicture] = useState(null);
  const [preview, setPreview] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth(); // Get the login function from context

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePicture(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(); // Use FormData for file uploads
    formData.append('name', name);
    formData.append('email', email);
    formData.append('password', password);
    if (profilePicture) {
      formData.append('profilePicture', profilePicture);
    }

    try {
      const res = await axios.post('https://mind-map-1.onrender.com/api/users/register', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      
      // Log the user in immediately after successful registration
      login(res.data);
      navigate('/dashboard'); // Redirect to the dashboard
    } catch (err) {
      console.error('Registration error:', err.response?.data || err.message);
      // TODO: Display error message to the user
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col justify-center items-center text-white p-4">
      <div className="bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center">Create Your Account</h1>
        <form onSubmit={onSubmit}>
          <div className="flex flex-col items-center mb-6">
            <label htmlFor="profilePictureInput" className="cursor-pointer">
              <div className="w-24 h-24 rounded-full bg-gray-700 flex items-center justify-center mb-2 overflow-hidden border-2 border-gray-600 hover:border-indigo-500 transition-colors">
                {preview ? (
                  <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-gray-400 text-sm text-center">Upload Pic</span>
                )}
              </div>
            </label>
            <input id="profilePictureInput" type="file" onChange={handleFileChange} className="hidden" accept="image/*" />
          </div>
          <div className="mb-4">
            <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-4 py-2 bg-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div className="mb-4">
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-4 py-2 bg-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div className="mb-6">
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength="6" className="w-full px-4 py-2 bg-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md transition duration-300">
            Sign Up
          </button>
        </form>
        <p className="text-center text-gray-400 mt-4 text-sm">
          Already have an account? <Link to="/login" className="text-indigo-400 hover:underline">Log In</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;