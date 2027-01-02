import { useState } from 'react';
import { placeOrder } from '../money/order';
import { refund } from '../money/refund';
import type { Entry } from '../money/ledger';

export const useOrder = () => {
  const [total, setTotal] = useState(4000);
  const [refunds] = useState(() => new Map<string, Entry[]>());
  const [refunded, setRefunded] = useState<Entry[]>();
  const [taps, setTaps] = useState(0);
  const [orderId, setOrderId] = useState(1);

  const order = placeOrder(total);
  const ledger = refunded ?? order;

  const cancel = () => {
    setRefunded(refund(refunds, `order-${orderId}`, order));
    setTaps(taps + 1);
  };

  const startOrder = (newTotal: number) => {
    setTotal(newTotal);
    setOrderId(orderId + 1);
    setRefunded(undefined);
    setTaps(0);
  };

  return {
    total,
    order,
    ledger,
    taps,
    cancel,
    startOrder
  };
};
