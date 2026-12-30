import { post } from './ledger';
import { split } from './split';

export const placeOrder = (total: number) => {
  const shares = split(total);

  return post(
    [],
    [
      { account: 'customer', cents: -total },
      { account: 'restaurant', cents: shares.restaurant },
      { account: 'driver', cents: shares.driver },
      { account: 'app', cents: shares.app },
      { account: 'tax', cents: shares.tax },
      { account: 'cardFee', cents: shares.cardFee }
    ]
  );
};
