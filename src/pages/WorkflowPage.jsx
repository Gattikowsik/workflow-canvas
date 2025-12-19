import { useState, useRef, useEffect, useCallback } from 'react';
import Canvas from '../components/Workflow/Canvas';
import './WorkflowPage.css';

function WorkflowPage({ onLogout }) {
  const [nodes, setNodes] = useState([]);
  const [connections, setConnections] = useState([]);
  const [selectedConnection, setSelectedConnection] = useState(null);
  const nodeIdCounter = useRef(1);

  // Add a new node to the canvas
  const addNode = () => {
    const newNode = {
      id: `node-${nodeIdCounter.current++}`,
      title: `Node ${nodeIdCounter.current - 1}`,
      position: { x: 100 + (nodes.length * 50) % 400, y: 100 + (nodes.length * 50) % 300 },
    };
    setNodes([...nodes, newNode]);
  };

  // Update node position when dragged
  const updateNodePosition = (nodeId, newPosition) => {
    setNodes(nodes.map(node =>
      node.id === nodeId ? { ...node, position: newPosition } : node
    ));
  };

  // Handle connection creation
  const handleCreateConnection = useCallback((fromNodeId, toNodeId) => {
    // Check if connection already exists
    const exists = connections.some(
      conn => conn.from === fromNodeId && conn.to === toNodeId
    );

    if (!exists && fromNodeId !== toNodeId) {
      const newConnection = {
        id: `conn-${Date.now()}`,
        from: fromNodeId,
        to: toNodeId,
      };
      setConnections([...connections, newConnection]);
    }
    setSelectedConnection(null);
  }, [connections]);

  // Handle port selection for connection
  const handlePortClick = (nodeId, portType) => {
    if (portType === 'output') {
      // Start a new connection from output
      setSelectedConnection({ from: nodeId, to: null });
    } else if (portType === 'input' && selectedConnection?.from) {
      // Complete connection to input
      handleCreateConnection(selectedConnection.from, nodeId);
    }
  };

  // Delete a node and its connections
  const deleteNode = (nodeId) => {
    setNodes(nodes.filter(node => node.id !== nodeId));
    setConnections(connections.filter(
      conn => conn.from !== nodeId && conn.to !== nodeId
    ));
  };

  // Delete a connection
  const deleteConnection = (connectionId) => {
    setConnections(connections.filter(conn => conn.id !== connectionId));
  };

  const userEmail = localStorage.getItem('userEmail');

  return (
    <div className="workflow-page">
      <header className="workflow-header">
        <div className="header-left">
          <h1>Workflow Canvas</h1>
          <span className="user-email">{userEmail}</span>
        </div>
        <div className="header-right">
          <button className="add-node-button" onClick={addNode}>
            + Add Node
          </button>
          <button className="logout-button" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      <Canvas
        nodes={nodes}
        connections={connections}
        selectedConnection={selectedConnection}
        onUpdateNodePosition={updateNodePosition}
        onPortClick={handlePortClick}
        onDeleteNode={deleteNode}
        onDeleteConnection={deleteConnection}
      />
    </div>
  );
}

export default WorkflowPage;
