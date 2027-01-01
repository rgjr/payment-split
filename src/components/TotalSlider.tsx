import styles from './TotalSlider.module.css';

interface TotalSliderProps {
  total: number;
  onTotalChange: (newTotal: number) => void;
}

export const TotalSlider = ({ total, onTotalChange }: TotalSliderProps) => {
  return (
    <>
      <div className={styles.total}>
        <label htmlFor="total">Order total</label>
        <strong>${total / 100}</strong>
      </div>
      <input
        className={styles.slider}
        id="total"
        type="range"
        min={15}
        max={100}
        value={total / 100}
        onChange={(event) => onTotalChange(Number(event.target.value) * 100)}
      />
    </>
  );
};
