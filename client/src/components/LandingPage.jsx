
import { Link } from 'react-router-dom';

const LandingPage = () => (
   <div className="min-h-screen bg-gray-900 text-white">
    <nav className="flex justify-between items-center p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold">🧠 MindMap Pro</h1>
      <div>
        <Link to="/login" className="py-2 px-4 rounded-md hover:bg-gray-800 transition">Login</Link>
        <Link to="/register" className="ml-2 py-2 px-4 bg-indigo-600 rounded-md hover:bg-indigo-700 transition">Sign Up</Link>
      </div>
    </nav>
    <main className="flex flex-col items-center justify-center text-center px-4" style={{ height: 'calc(100vh - 80px)' }}>
      <h2 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
        Visualize Your Ideas, <br />
        <span className="text-indigo-400">Effortlessly.</span>
      </h2>
      <p className="text-lg text-gray-400 max-w-2xl mb-8">
        MindMap Pro is a modern, intuitive tool designed to help you organize your thoughts, brainstorm new ideas, and plan your projects with clarity.
      </p>
      <Link to="/register" className="py-3 px-8 bg-indigo-600 rounded-full text-lg font-semibold hover:bg-indigo-700 transition transform hover:scale-105">
        Get Started for Free
      </Link>
    </main>
  </div>
);

export default LandingPage;