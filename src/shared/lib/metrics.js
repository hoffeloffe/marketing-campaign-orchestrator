export const computeCTR = (clicks = 0, impressions = 0) =>
  impressions > 0 ? ((clicks / impressions) * 100).toFixed(2) : '0.00';
