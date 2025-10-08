import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import api, { baseURL } from '../api.js';
import { useAuth } from '../context/authContext.jsx';
import MindMap from '../components/MindMap';
import { ReactFlowProvider } from 'reactflow';

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mindMaps, setMindMaps] = useState([]);
  const [selectedMap, setSelectedMap] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMindMaps = async () => {
      try {
        const res = await api.get('/api/mindmaps');
        setMindMaps(res.data);
      } catch (err) {
        console.error('Failed to fetch mind maps', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMindMaps();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleCreateNewMap = async () => {
    const title = prompt('Please enter a title for your new mind map:');
    if (title) {
      try {
        const res = await api.post('/api/mindmaps', { title });
        const newMap = res.data;
        setMindMaps(prevMaps => [...prevMaps, newMap]);
        setSelectedMap(newMap);
      } catch (err) {
        console.error('Failed to create mind map', err);
      }
    }
  };

  const handleDeleteMap = async (mapId) => {
    if (window.confirm('Are you sure you want to delete this mind map?')) {
      try {
       await api.delete(`/api/mindmaps/${mapId}`);
        setMindMaps(prevMaps => prevMaps.filter(map => map._id !== mapId));
      } catch (err) {
        console.error('Failed to delete mind map', err);
      }
    }
  };
  // http://localhost:5000/api/mindmaps/

  if (loading || !user) {
    return <div className="min-h-screen bg-gray-900 flex justify-center items-center text-white">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 shadow-md">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold">🧠 MindMap Dashboard</h1>
          <div className="flex items-center">
            <span className="mr-4 hidden sm:inline">Welcome, {user.name}!</span>
           <img src={`${baseURL}${user.profilePicture}`} alt="Profile" className="w-10 h-10 rounded-full object-cover"/>
            <button onClick={handleLogout} className="ml-4 py-2 px-4 bg-indigo-600 rounded-md hover:bg-indigo-700 transition">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {selectedMap ? (
          // ---- EDITOR VIEW ----
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-3xl font-bold">Editing: {selectedMap.title}</h2>
              <button onClick={() => setSelectedMap(null)} className="py-2 px-4 bg-gray-600 rounded-md hover:bg-gray-700 transition">
                &larr; Back to All Maps
              </button>
            </div>
            <ReactFlowProvider>
              <MindMap key={selectedMap._id} mindMapData={selectedMap} />
            </ReactFlowProvider>
          </div>
        ) : (
          // ---- LIST VIEW ----
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold">Your Mind Maps</h2>
              <button onClick={handleCreateNewMap} className="py-2 px-5 bg-indigo-600 rounded-md hover:bg-indigo-700 transition text-lg">
                + Create New Map
              </button>
            </div>
            {mindMaps.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mindMaps.map(map => (
                  <div key={map._id} className="bg-gray-800 p-6 rounded-lg shadow-lg flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold mb-2">{map.title}</h3>
                      <p className="text-sm text-gray-400">Last updated: {new Date(map.updatedAt).toLocaleDateString()}</p>
                    </div>
                    <div className="mt-6 flex gap-4">
                      <button onClick={() => setSelectedMap(map)} className="w-full py-2 bg-blue-600 rounded-md hover:bg-blue-700 transition">
                        Edit
                      </button>
                      <button onClick={() => handleDeleteMap(map._id)} className="w-full py-2 bg-red-600 rounded-md hover:bg-red-700 transition">
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-400 mt-12">You haven't created any mind maps yet. Click "Create New Map" to get started!</p>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;