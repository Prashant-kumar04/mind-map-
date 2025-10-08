import React, { useState, useCallback, useMemo, useEffect } from 'react';
import ReactFlow, { MiniMap, Controls, Background, addEdge, useNodesState, useEdgesState, MarkerType, useReactFlow } from 'reactflow';
import domtoimage from 'dom-to-image-more';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast'; 
import 'reactflow/dist/style.css';
import CustomNode from './CustomNode';

// Helper component for a cleaner control panel layout
const Control = ({ label, children }) => (
  <div>
    <label className="text-sm font-medium text-gray-300">{label}</label>
    <div className="mt-1">{children}</div>
  </div>
);

const MindMap = ({ mindMapData }) => {
  const getInitialState = (key, fallback) => {
    const stored = localStorage.getItem(`${mindMapData._id}-${key}`);
    return stored ? JSON.parse(stored) : fallback;
  };
  
  const [nodes, setNodes, onNodesChange] = useNodesState(getInitialState('nodes', mindMapData.nodes || []));
  const [edges, setEdges, onEdgesChange] = useEdgesState(getInitialState('edges', mindMapData.edges || []));

  useEffect(() => {
    localStorage.setItem(`${mindMapData._id}-nodes`, JSON.stringify(nodes));
  }, [nodes, mindMapData._id]);

  useEffect(() => {
    localStorage.setItem(`${mindMapData._id}-edges`, JSON.stringify(edges));
  }, [edges, mindMapData._id]);

  const [nodeName, setNodeName] = useState('');
  const [selectedShape, setSelectedShape] = useState('rectangle');
  const [nodeSize, setNodeSize] = useState(150);
  const [edgeType, setEdgeType] = useState('default');
  const [selectedElements, setSelectedElements] = useState([]);
  const { deleteElements, project } = useReactFlow(); // UPDATED: Destructure 'project'

  const nodeTypes = useMemo(() => ({ custom: CustomNode }), []);

  const onConnect = useCallback((params) => {
    const newEdge = { 
      ...params, 
      type: edgeType,
      markerEnd: { type: MarkerType.ArrowClosed, color: '#A78BFA' }
    };
    setEdges((eds) => addEdge(newEdge, eds));
  }, [setEdges, edgeType]);

  //  Double-click handler to edit node labels directly
  const onNodeDoubleClick = useCallback((event, node) => {
    const newLabel = prompt('Enter new node label:', node.data.label);
    if (newLabel !== null && newLabel.trim() !== '') {
      setNodes((nds) =>
        nds.map((n) => {
          if (n.id === node.id) {
            return { ...n, data: { ...n.data, label: newLabel } };
          }
          return n;
        })
      );
    }
  }, [setNodes]);

  // Places new nodes in the center of the current view
  const addNode = () => {
    if (!nodeName) return toast.error('Please enter a name for the new node.');
    
    const screenCenter = project({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    });

    const newNode = {
      id: `node-${Date.now()}`, type: 'custom',
      data: { label: nodeName, shape: selectedShape, size: nodeSize },
      position: screenCenter,
    };
    setNodes((nds) => nds.concat(newNode));
    setNodeName('');
  };

  //  Uses toast notifications for feedback
  const handleSaveChanges = async () => {
    const promise = axios.put(`http://localhost:5000/api/mindmaps/${mindMapData._id}`, { nodes, edges });
    toast.promise(promise, {
      loading: 'Saving to database...',
      success: () => {
        localStorage.removeItem(`${mindMapData._id}-nodes`);
        localStorage.removeItem(`${mindMapData._id}-edges`);
        return <b>Changes saved successfully!</b>;
      },
      error: <b>Could not save changes.</b>,
    });
  };

  const onDeleteElements = () => {
    if (selectedElements.length === 0) return toast.error('Please select an element to delete.');
    deleteElements({ nodes: selectedElements, edges: selectedElements });
  };

  const onDownload = () => {
    const flowElement = document.querySelector('.react-flow');
    toast.loading('Generating image...');
    domtoimage.toPng(flowElement, {
        width: flowElement.clientWidth * 2, height: flowElement.clientHeight * 2,
        style: { transform: 'scale(2)', transformOrigin: 'top left' },
        filter: (node) => (node.tagName !== 'i' && node.tagName !== 'button' && !node.classList?.contains('react-flow__controls'))
    }).then((dataUrl) => {
        const a = document.createElement('a');
        a.setAttribute('download', `${mindMapData.title.replace(/\s/g, '_')}.png`);
        a.setAttribute('href', dataUrl);
        a.click();
        toast.dismiss();
        toast.success('Image downloaded!');
    }).catch((error) => {
        toast.dismiss();
        toast.error('Could not generate image.');
        console.error('Download image failed!', error);
    });
  };

  return (
    <div className="flex h-[80vh] flex-col md:flex-row gap-4">
      <Toaster position="top-center" toastOptions={{ style: { background: '#374151', color: '#FFF' } }} />
      <div className="w-full h-full md:w-3/4 border-2 border-gray-700 rounded-lg shadow-lg react-flow">
        <ReactFlow nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onConnect={onConnect} nodeTypes={nodeTypes} onSelectionChange={(params) => setSelectedElements([...params.nodes, ...params.edges])} onNodeDoubleClick={onNodeDoubleClick} fitView >
          <Controls className="react-flow__controls" />
          <MiniMap nodeStrokeColor="#A78BFA" nodeColor="#1F2937" />
          <Background variant="dots" gap={16} size={1} />
        </ReactFlow>
      </div>
      <div className="w-full md:w-1/4 p-4 bg-gray-800 rounded-lg flex flex-col space-y-4">
        <h3 className="text-xl font-bold text-center">Controls</h3>
        
        <Control label="Node Name">
          <input type="text" value={nodeName} onChange={(e) => setNodeName(e.target.value)} placeholder="Enter name..." className="w-full p-2 bg-gray-700 rounded-md" />
        </Control>
        <Control label="Node Shape">
          <select value={selectedShape} onChange={(e) => setSelectedShape(e.target.value)} className="w-full p-2 bg-gray-700 rounded-md"><option value="rectangle">Rectangle</option><option value="circle">Circle</option><option value="diamond">Diamond</option></select>
        </Control>
        <Control label={`Node Size: ${nodeSize}px`}>
          <input type="range" min="50" max="300" value={nodeSize} onChange={(e) => setNodeSize(Number(e.target.value))} className="w-full" />
        </Control>
        <Control label="Connection Line">
          <select value={edgeType} onChange={(e) => setEdgeType(e.target.value)} className="w-full p-2 bg-gray-700 rounded-md"><option value="default">Straight</option><option value="step">Step</option><option value="smoothstep">Smooth</option></select>
        </Control>

        <button onClick={addNode} className="py-2 bg-indigo-600 rounded-md hover:bg-indigo-700">Add Node</button>
        <button onClick={onDeleteElements} className="py-2 bg-red-600 rounded-md hover:bg-red-700">Delete Selected</button>
        <div className="flex-grow"></div>
        <button onClick={onDownload} className="py-2 bg-teal-600 rounded-md hover:bg-teal-700">Download as PNG</button>
        <button onClick={handleSaveChanges} className="py-2 bg-green-600 rounded-md hover:bg-green-700">Save to Database</button>
      </div>
    </div>
  );
};

export default MindMap;