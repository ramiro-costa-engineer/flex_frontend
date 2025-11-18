// API Configuration
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  APPROVED_REVIEWS: 'approvedReviews'
};

// Filter Constants
export const FILTER_OPTIONS = {
  DATE_RANGES: [
    { label: 'All Time', value: 'all' },
    { label: 'Last 7 Days', value: 'week' },
    { label: 'Last Month', value: 'month' },
    { label: 'Last Quarter', value: 'quarter' }
  ],
  SORT_OPTIONS: [
    { label: 'Date (Newest)', value: 'date' },
    { label: 'Rating (Highest)', value: 'rating' },
    { label: 'Listing Name', value: 'listing' }
  ]
};

// Notification Messages
export const MESSAGES = {
  LOGOUT_SUCCESS: 'Logged out successfully',
  LOAD_ERROR: 'Failed to load reviews',
  APPROVAL_SUCCESS: 'Review approval updated',
  APPROVAL_ERROR: 'Failed to update approval'
};

// Review Status
export const REVIEW_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected'
};
