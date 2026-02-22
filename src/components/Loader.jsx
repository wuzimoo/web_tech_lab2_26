function Loader({ label = 'Завантаження...' }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="spinner" />
      <span>{label}</span>
    </div>
  );
}

export default Loader;
