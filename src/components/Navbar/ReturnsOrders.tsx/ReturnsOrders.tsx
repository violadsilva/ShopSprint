import styles from './ReturnsOrders.module.css';

function ReturnsOrders() {
  return (
    <div className={styles.returnsOrders}>
      <span className={styles.returns}>Returns</span>
      <strong className={styles.orders}>& Orders</strong>
    </div>
  );
}

export default ReturnsOrders;