export const getUnlockedBadges = (points, badges) =>
  badges.filter((badge) => points >= badge.requiredPoints);

export const completionRate = (total, completed) => {
  if (!total) return 0;
  return Math.round((completed / total) * 100);
};
