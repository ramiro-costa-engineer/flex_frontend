/**
 * Format date to readable string
 */
export const formatDate = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

/**
 * Format date with time
 */
export const formatDateTime = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

/**
 * Truncate text to specified length
 */
export const truncateText = (text, length = 100) => {
  if (!text) return '';
  return text.length > length ? text.substring(0, length) + '...' : text;
};

/**
 * Get rating color based on value
 */
export const getRatingColor = (rating) => {
  if (rating >= 4.5) return '#52c41a'; // green
  if (rating >= 3.5) return '#faad14'; // orange
  return '#f5222d'; // red
};

/**
 * Calculate statistics from reviews
 */
export const calculateStats = (reviews) => {
  if (!reviews || reviews.length === 0) {
    return {
      totalReviews: 0,
      averageRating: 0,
      approvedCount: 0,
      approvalRate: 0
    };
  }

  const totalReviews = reviews.length;
  const averageRating = (
    reviews.reduce((sum, r) => sum + (r.rating || 0), 0) / totalReviews
  ).toFixed(1);
  const approvedCount = reviews.filter(r => r.approved).length;
  const approvalRate = ((approvedCount / totalReviews) * 100).toFixed(0);

  return {
    totalReviews,
    averageRating: parseFloat(averageRating),
    approvedCount,
    approvalRate: parseInt(approvalRate)
  };
};

/**
 * Local storage helpers
 */
export const storage = {
  get: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },
  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch {
      return false;
    }
  }
};
