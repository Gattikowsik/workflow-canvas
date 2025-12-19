import { useMemo } from 'react';
import './Connection.css';

function Connection({ id, fromNode, toNode, onDelete }) {
  // Calculate connection line path
  const pathData = useMemo(() => {
    // Output port position (right side of from node)
    const x1 = fromNode.position.x + 200; // node width
    const y1 = fromNode.position.y + 60; // half of node height

    // Input port position (left side of to node)
    const x2 = toNode.position.x;
    const y2 = toNode.position.y + 60;

    // Create a curved path (Bezier curve)
    const dx = x2 - x1;
    const controlPointOffset = Math.abs(dx) * 0.5;

    // Control points for smooth curve
    const cx1 = x1 + controlPointOffset;
    const cy1 = y1;
    const cx2 = x2 - controlPointOffset;
    const cy2 = y2;

    return `M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`;
  }, [fromNode.position, toNode.position]);

  // Calculate midpoint for delete button
  const midpoint = useMemo(() => {
    const x1 = fromNode.position.x + 200;
    const y1 = fromNode.position.y + 60;
    const x2 = toNode.position.x;
    const y2 = toNode.position.y + 60;

    return {
      x: (x1 + x2) / 2,
      y: (y1 + y2) / 2
    };
  }, [fromNode.position, toNode.position]);

  return (
    <g className="connection-group">
      {/* Invisible thicker path for easier clicking */}
      <path
        d={pathData}
        stroke="transparent"
        strokeWidth="20"
        fill="none"
        className="connection-hitbox"
      />
      
      {/* Visible connection line */}
      <path
        d={pathData}
        stroke="#667eea"
        strokeWidth="3"
        fill="none"
        className="connection-line"
      />

      {/* Delete button at midpoint */}
      <g
        className="connection-delete"
        transform={`translate(${midpoint.x}, ${midpoint.y})`}
        onClick={(e) => {
          e.stopPropagation();
          onDelete(id);
        }}
        style={{ pointerEvents: 'all' }}
      >
        <circle
          r="12"
          fill="white"
          stroke="#ef4444"
          strokeWidth="2"
          className="delete-circle"
        />
        <text
          textAnchor="middle"
          dy="0.3em"
          fill="#ef4444"
          fontSize="16"
          fontWeight="bold"
          className="delete-text"
        >
          ×
        </text>
      </g>
    </g>
  );
}

export default Connection;
