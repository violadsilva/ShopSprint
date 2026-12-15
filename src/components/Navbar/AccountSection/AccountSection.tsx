import styles from './AccountSection.module.css';
import { useState } from 'react';

function AccountSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.accountSection}>
      <span className={styles.greeting}>Hello, sign in</span>

      <button
        type="button"
        className={styles.accountText}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        Account & Lists
      </button>

      {isOpen && (
        <div className={styles.dropdown}>
          <h3>Welcome to ShopSprint</h3>
          <p>Sign in for the best shopping experience.</p>

          <button
            type="button"
            className={styles.signInButton}
          >
            Sign in
          </button>

          <p>New customer? Start here</p>

          <div className={styles.menuColumns}>
           
            <div className={styles.menuColumn}>
              <h3>Your Lists</h3>
              <p>Shopping </p>

              <ul>
                <li>Create a Wish List</li>
                <li>Wish from  Website</li>
                <li>Baby Wishlist</li>
                <li>Discover Your Style</li>
              </ul>
            </div>

            <div className={styles.menuColumn}>
              <h3>Your Account</h3>

              <ul>
                <li>Your Account</li>
                <li>Your Orders</li>
                <li>Your Recommendation</li>
                <li>Your Addresses</li>
                <li>Your Payments</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AccountSection;
