

const MindMap = require('../models/MindMap');

const getMindMaps = async (req, res) => {
  try {
    // req.user.id is available from our 'protect' middleware
    const mindMaps = await MindMap.find({ userId: req.user.id });
    res.status(200).json(mindMaps);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};


const createMindMap = async (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: 'Title is required' });
  }

  try {
    const newMindMap = new MindMap({
      title,
      userId: req.user.id,
  
    });

    const savedMindMap = await newMindMap.save();
    res.status(201).json(savedMindMap);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};


const updateMindMap = async (req, res) => {
  try {
    const mindMap = await MindMap.findById(req.params.id);

    if (!mindMap) {
      return res.status(404).json({ message: 'Mind map not found' });
    }

   
    if (mindMap.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    // Update fields from the request body
    mindMap.title = req.body.title || mindMap.title;
    mindMap.nodes = req.body.nodes || mindMap.nodes;
    mindMap.edges = req.body.edges || mindMap.edges;

    const updatedMindMap = await mindMap.save();
    res.status(200).json(updatedMindMap);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};


const deleteMindMap = async (req, res) => {
  try {
    const mindMap = await MindMap.findById(req.params.id);

    if (!mindMap) {
      return res.status(404).json({ message: 'Mind map not found' });
    }

    // Authorization Check
    if (mindMap.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await mindMap.deleteOne();
    res.status(200).json({ id: req.params.id, message: 'Mind map removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};


module.exports = {
  getMindMaps,
  createMindMap,
  updateMindMap,
  deleteMindMap,
};