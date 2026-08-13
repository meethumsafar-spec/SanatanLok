export const truncateText = (text, maxLength = 100) => {
  if (!text) return "";

  if (text.length <= maxLength) {
    return text;
  }

  return text.slice(0, maxLength).trimEnd() + "...";
};

export const getRemainingDays = (endDate) => {
  const today = new Date();
  const end = new Date(endDate);

  // Remove time part so only dates are compared
  today.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);

  const diff = end - today;

  return Math.max(Math.ceil(diff / (1000 * 60 * 60 * 24)), 0);
};

export const getRemainingDaysText = (endDate) => {
  const days = getRemainingDays(endDate);

  return days > 0 ? `${days} days` : "Campaign ended";
};