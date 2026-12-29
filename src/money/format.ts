// #region shown
export const format = (cents: number) => {
  const dollars = Math.abs(cents / 100);
  const sign = cents < 0 ? '-' : '';

  return `${sign}$${dollars.toFixed(2)}`;
};
// #endregion
