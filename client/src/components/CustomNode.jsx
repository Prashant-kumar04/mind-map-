
import React from 'react';
import { Handle, Position } from 'reactflow';

const CustomNode = ({ data }) => {
  const size = data.size || 150; // Use size from data, or default to 150px

  // Common styles for all nodes
  const commonStyle = {
    border: '2px solid #6366F1', // Indigo border
    borderRadius: '8px',
    background: '#1F2937', // Gray-800 background
    color: 'white',
    textAlign: 'center',
    fontFamily: 'sans-serif',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  // Shape-specific styles
  const shapeStyles = {
    rectangle: {
      width: `${size * 1.2}px`,
      height: `${size * 0.8}px`,
      padding: '10px 20px',
    },
    circle: {
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: '50%',
    },
    // Using a clip-path for a perfect diamond that doesn't rotate content
    diamond: {
      width: `${size}px`,
      height: `${size}px`,
      clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
      borderRadius: '0', 
    },
  };

  const combinedStyle = { ...commonStyle, ...shapeStyles[data.shape || 'rectangle'] };

  return (
    <div style={combinedStyle}>
      {/* Handles are the connection points for edges */}
      <Handle type="target" position={Position.Top} id="top" />
      <Handle type="source" position={Position.Bottom} id="bottom" />
      <Handle type="target" position={Position.Left} id="left" />
      <Handle type="source" position={Position.Right} id="right" />
      
      <div>{data.label}</div>
    </div>
  );
};

export default CustomNode;