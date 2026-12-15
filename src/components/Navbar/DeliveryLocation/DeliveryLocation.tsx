import styles from './DeliveryLocation.module.css';

function DeliveryLocation() {
  return (
    <div className={styles.deliveryLocation}>
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>

      <div className={styles.locationText}>
        <p>Deliver to</p>
        <strong>Chennai 600031</strong>
      </div>
    </div>
  );
}

export default DeliveryLocation;

