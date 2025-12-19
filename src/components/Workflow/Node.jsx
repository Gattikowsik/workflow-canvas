import { useState, useRef, useEffect } from 'react';
import Port from './Port';
import './Node.css';

function Node({
  id,
  title,
  position,
  onUpdatePosition,
  onPortClick,
  onDelete,
  isConnecting
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const nodeRef = useRef(null);

  // Handle mouse down on node (start dragging)
  const handleMouseDown = (e) => {
    // Don't start dragging if clicking on port or delete button
    if (e.target.closest('.port') || e.target.closest('.delete-button')) {
      return;
    }

    setIsDragging(true);
    const rect = nodeRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
    e.preventDefault();
  };

  // Handle mouse move (dragging)
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;

      const canvas = nodeRef.current.parentElement;
      const canvasRect = canvas.getBoundingClientRect();

      let newX = e.clientX - canvasRect.left - dragOffset.x;
      let newY = e.clientY - canvasRect.top - dragOffset.y;

      // Clamp to canvas bounds
      const nodeWidth = 200;
      const nodeHeight = 120;
      newX = Math.max(0, Math.min(newX, canvasRect.width - nodeWidth));
      newY = Math.max(0, Math.min(newY, canvasRect.height - nodeHeight));

      onUpdatePosition(id, { x: newX, y: newY });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset, id, onUpdatePosition]);

  return (
    <div
      ref={nodeRef}
      className={`node ${isDragging ? 'dragging' : ''} ${isConnecting ? 'connecting' : ''}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`
      }}
      onMouseDown={handleMouseDown}
    >
      <div className="node-header">
        <h3 className="node-title">{title}</h3>
        <button
          className="delete-button"
          onClick={() => onDelete(id)}
          title="Delete node"
        >
          ×
        </button>
      </div>
      
      <div className="node-body">
        <div className="node-content">
          <p className="node-description">Workflow node</p>
        </div>
      </div>

      <div className="node-ports">
        <Port
          nodeId={id}
          type="input"
          onClick={onPortClick}
        />
        <Port
          nodeId={id}
          type="output"
          onClick={onPortClick}
        />
      </div>
    </div>
  );
}

export default Node;
