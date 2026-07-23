import './EmptyState.css';

interface EmptyStateProps {
  message: string;
}

// Vises når et søk/filter ikke gir noen treff
export default function EmptyState({ message }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <p>{message}</p>
    </div>
  );
}