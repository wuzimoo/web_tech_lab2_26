function Skeleton({ type = 'card' }) {
  if (type === 'list-item') {
    return (
      <div className="skeleton skeleton-list">
        <span />
        <span />
        <span />
      </div>
    );
  }

  return (
    <div className="skeleton skeleton-card">
      <span className="line" />
      <span className="line" />
      <span className="line short" />
    </div>
  );
}

export default Skeleton;
