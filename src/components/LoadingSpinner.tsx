import './LoadingSpinner.css';

interface LoadingSpinnerProps {
  label?: string;
}

// Enkel, gjenbrukbar loading-indikator med tekst for skjermlesere
export default function LoadingSpinner({ label = 'Laster...' }: LoadingSpinnerProps) {
  return (
    <div className="loading-spinner" role="status" aria-live="polite">
      <div className="spinner" />
      <span>{label}</span>
    </div>
  );
}