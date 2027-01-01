import { useRef } from 'react';
import styles from './OrderButtons.module.css';

interface OrderButtonsProps {
  cancelled: boolean;
  onCancel: () => void;
  onOrderAgain: () => void;
}

export const OrderButtons = ({
  cancelled,
  onCancel,
  onOrderAgain
}: OrderButtonsProps) => {
  const cancelButton = useRef<HTMLButtonElement>(null);

  const orderAgain = () => {
    onOrderAgain();
    cancelButton.current?.focus();
  };

  return (
    <>
      <button
        type="button"
        className={styles.cancel}
        onClick={onCancel}
        ref={cancelButton}
      >
        {cancelled ? 'Tap cancel again' : 'Cancel the order'}
      </button>
      {cancelled && (
        <button type="button" className={styles.again} onClick={orderAgain}>
          Order again
        </button>
      )}
    </>
  );
};
