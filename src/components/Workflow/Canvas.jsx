import { useRef, useEffect } from 'react';
import Node from './Node';
import Connection from './Connection';
import './Canvas.css';

function Canvas({
  nodes,
  connections,
  selectedConnection,
  onUpdateNodePosition,
  onPortClick,
  onDeleteNode,
  onDeleteConnection
}) {
  const canvasRef = useRef(null);

  return (
    <div className="canvas" ref={canvasRef}>
      {/* SVG Layer for connections */}
      <svg className="connections-layer">
        {connections.map(connection => {
          const fromNode = nodes.find(n => n.id === connection.from);
          const toNode = nodes.find(n => n.id === connection.to);
          
          if (!fromNode || !toNode) return null;

          return (
            <Connection
              key={connection.id}
              id={connection.id}
              fromNode={fromNode}
              toNode={toNode}
              onDelete={onDeleteConnection}
            />
          );
        })}
        
        {/* Preview connection line while connecting */}
        {selectedConnection?.from && (
          <line
            className="connection-preview"
            x1={0}
            y1={0}
            x2={0}
            y2={0}
            stroke="#667eea"
            strokeWidth="2"
            strokeDasharray="5,5"
          />
        )}
      </svg>

      {/* Nodes Layer */}
      <div className="nodes-layer">
        {nodes.map(node => (
          <Node
            key={node.id}
            id={node.id}
            title={node.title}
            position={node.position}
            onUpdatePosition={onUpdateNodePosition}
            onPortClick={onPortClick}
            onDelete={onDeleteNode}
            isConnecting={selectedConnection?.from === node.id}
          />
        ))}
      </div>

      {nodes.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">📊</div>
          <h2>No nodes yet</h2>
          <p>Click "Add Node" to start building your workflow</p>
        </div>
      )}
    </div>
  );
}

export default Canvas;
