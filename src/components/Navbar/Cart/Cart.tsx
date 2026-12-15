import {useState} from 'react';
import styles from './Cart.module.css';

function Cart() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <button
      type="button"
      className={styles.cart}
      aria-label={`Cart, ${cartCount} items`}
      onClick={()=> setCartCount((previousCount)=> previousCount + 1)}
    >
      <span className={styles.cartIconWrapper}>
        <span className={styles.cartCount}>{cartCount}</span>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 48 40"
          className={styles.cartIcon}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 4h6l5 24h25l6-17H12" />
          <path d="M16 34h22" />
          <circle cx="18" cy="35" r="2.5" fill="currentColor" />
          <circle cx="36" cy="35" r="2.5" fill="currentColor" />
        </svg>
      </span>

      <span className={styles.cartText}>Cart</span>
    </button>
  );
}

export default Cart;
