import React from 'react';

/**
 * Loading Spinner Component
 * Used for loading states across the application
 */
export const LoadingSpinner = ({ size = 'large', tip = 'Loading...' }) => {
  return (
    <div className="loading-spinner">
      <p>{tip}</p>
    </div>
  );
};

/**
 * Empty State Component
 * Display when no data is available
 */
export const EmptyState = ({ icon, title, description, action }) => {
  return (
    <div className="empty-state">
      {icon && <div className="empty-state-icon">{icon}</div>}
      <h3>{title}</h3>
      <p>{description}</p>
      {action && <div className="empty-state-action">{action}</div>}
    </div>
  );
};

/**
 * Error Alert Component
 * Display error messages
 */
export const ErrorAlert = ({ message, onClose }) => {
  return (
    <div className="error-alert">
      <p>{message}</p>
      {onClose && <button onClick={onClose}>×</button>}
    </div>
  );
};

/**
 * Success Alert Component
 * Display success messages
 */
export const SuccessAlert = ({ message, onClose }) => {
  return (
    <div className="success-alert">
      <p>{message}</p>
      {onClose && <button onClick={onClose}>×</button>}
    </div>
  );
};
