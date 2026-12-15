import styles from './AllMenu.module.css';
interface AllMenuProps {
  onClose: () => void;
}

function AllMenu({ onClose }: AllMenuProps) {
  return (
    <div className={styles.menu}>
      {/* Sidebar Header */}
      <div className={styles.menuHeader}>
        <h2>Hello, sign in</h2>

        <button
          type="button"
          className={styles.closeButton}
          aria-label="Close menu"
          onClick={onClose}
        >
          ×
        </button>
      </div>

      {/* Sidebar Content */}
      <div className={styles.menuContent}>

        {/* Trending */}
        <section className={styles.menuSection}>
          <h3>Trending</h3>

          <ul>
            <li>Best Sellers</li>
            <li>New Releases</li>
            <li>Movers and Shakers</li>
          </ul>
        </section>

        {/* Digital Content & Devices */}
        <section className={styles.menuSection}>
          <h3>Digital Content & Devices</h3>

          <ul>
            <li>Echo & Alexa</li>
            <li>Fire TV</li>
            <li>Kindle E-Readers & eBooks</li>
            <li>Audible Audiobooks</li>
          </ul>
        </section>

        {/* Shop by Category */}
        <section className={styles.menuSection}>
          <h3>Shop by Category</h3>

          <ul>
            <li>Mobiles, Computers</li>
            <li>TV, Appliances, Electronics</li>
            <li>Men's Fashion</li>
            <li>Women's Fashion</li>
            <li>Home, Kitchen, Pets</li>
            <li>Beauty, Health, Grocery</li>
            <li>Sports, Fitness, Bags, Luggage</li>
            <li>Toys, Baby Products, Kids' Fashion</li>
          </ul>
        </section>

        {/* Programs & Features */}
        <section className={styles.menuSection}>
          <h3>Programs & Features</h3>

          <ul>
            <li>Amazon Pay</li>
            <li>Gift Cards</li>
            <li>Amazon Launchpad</li>
            <li>International Shopping</li>
          </ul>
        </section>

        {/* Help & Settings */}
        <section className={styles.menuSection}>
          <h3>Help & Settings</h3>

          <ul>
            <li>Your Account</li>
            <li>Customer Service</li>
            <li>Sign In</li>
          </ul>
        </section>

      </div>
    </div>
  );
}

export default AllMenu;
