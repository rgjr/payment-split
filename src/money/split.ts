// #region shown
export const split = (total: number) => {
  const driver = 600;
  const cardFee = Math.round(total * 0.029 + 30);
  const beforeTax = total / 1.08;
  const tax = Math.round(total - beforeTax);
  const food = total - tax - driver;
  const app = Math.round(food * 0.2);
  const restaurant = total - driver - cardFee - tax - app;

  return { restaurant, driver, cardFee, tax, app };
};
// #endregion
