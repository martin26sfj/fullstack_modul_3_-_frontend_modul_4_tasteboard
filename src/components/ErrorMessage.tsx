import './ErrorMessage.css';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

// Vises når et API-kall feiler. Tilbyr "Prøv igjen" dersom en retry-funksjon er gitt.
export default function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="error-message" role="alert">
      <p>{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="retry-button">
          Prøv igjen
        </button>
      )}
    </div>
  );
}