export function Loading() {
  return (
    <div className="feedback" role="status">
      <div className="spinner" />
      <p>Carregando…</p>
    </div>
  );
}

export function ErrorBox({ message, onRetry }) {
  return (
    <div className="feedback error" role="alert">
      <p>{message}</p>
      <button onClick={onRetry}>Tentar novamente</button>
    </div>
  );
}

export function Empty({ text }) {
  return (
    <div className="feedback">
      <p>{text}</p>
    </div>
  );
}
