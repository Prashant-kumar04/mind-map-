
const mongoose = require('mongoose');

const mindMapSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, // References a user's ID
    required: true,
    ref: 'User' // Links to the User model
  },
  title: { 
    type: String, 
    required: true, 
    default: 'My Mind Map' 
  },
  nodes: { 
    type: Array, 
    default: [] 
  }, // We will store node data here
  edges: { 
    type: Array, 
    default: [] 
  }  
}, { timestamps: true });

const MindMap = mongoose.model('MindMap', mindMapSchema);
module.exports = MindMap;