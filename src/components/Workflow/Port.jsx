import './Port.css';

function Port({ nodeId, type, onClick }) {
  const handleClick = (e) => {
    e.stopPropagation();
    onClick(nodeId, type);
  };

  return (
    <div
      className={`port port-${type}`}
      onClick={handleClick}
      title={type === 'input' ? 'Input port' : 'Output port'}
    >
      <div className="port-dot"></div>
    </div>
  );
}

export default Port;
