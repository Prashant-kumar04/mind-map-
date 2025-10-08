
require('dotenv').config(); 
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const mindMapRoutes = require('./routes/mindMapRoutes');

connectDB();
const app = express();

// --- Middleware ---
app.use(cors()); // Allows your frontend to communicate with this backend
app.use(express.json()); // Allows the server to accept JSON data in request bodies
app.use(express.urlencoded({ extended: false }))

app.use('/uploads', express.static(path.join(__dirname, '/uploads')));


// A simple route to check if the server is working
app.get('/', (req, res) => {
  res.json({ message: "👋 Hello from the Mind Map API Server!" });
});

// --- API Routes ---
app.use('/api/users', userRoutes);
app.use('/api/mindmaps', mindMapRoutes); 


// --- Start the Server ---
const PORT = process.env.PORT || 5000; // Use port from .env or default to 5000 [cite: 112]
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});