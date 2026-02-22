function ErrorState({ message, onRetry }) {
  return (
    <div className="error-state">
      <p>{message}</p>
      {onRetry ? (
        <button type="button" className="btn primary" onClick={onRetry}>
          Спробувати ще
        </button>
      ) : null}
    </div>
  );
}

export default ErrorState;
