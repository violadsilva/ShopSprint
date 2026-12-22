
import styles from './Footer.module.css';
function Footer() {
  function handleBackToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }

  return (
    <footer className={styles.footer}>
      <button
        className={styles.backToTop}
        type="button"
        onClick={handleBackToTop}
      >
        Back to top
      </button>

      <nav className={styles.footerContent} aria-label="Footer">
        <section className={styles.footerColumn}>
          <h3>Get to Know Us</h3>
          <ul>
            <li><a href="#about">About ShopSprint</a></li>
            <li><a href="#careers">Careers</a></li>
            <li><a href="#press">Press Releases</a></li>
          </ul>
        </section>

        <section className={styles.footerColumn}>
          <h3>Connect with Us</h3>
          <ul>
            <li><a href="#facebook">Facebook</a></li>
            <li><a href="#instagram">Instagram</a></li>
            <li><a href="#youtube">YouTube</a></li>
          </ul>
        </section>

        <section className={styles.footerColumn}>
          <h3>Make Money with Us</h3>
          <ul>
            <li><a href="#sell">Sell on ShopSprint</a></li>
            <li><a href="#advertise">Advertise Your Products</a></li>
          </ul>
        </section>

        <section className={styles.footerColumn}>
          <h3>Let Us Help You</h3>
          <ul>
            <li><a href="#account">Your Account</a></li>
            <li><a href="#orders">Your Orders</a></li>
            <li><a href="#returns">Returns and Refunds</a></li>
            <li><a href="#help">Help Centre</a></li>
          </ul>
        </section>
      </nav>

      <div className={styles.footerBottom}>
        <h2>ShopSprint</h2>
        <p>© 2026 ShopSprint. All rights reserved.</p>
        <p className={styles.legalLinks}>
          <a href="#privacy">Privacy Notice</a>
          <span aria-hidden="true">·</span>
          <a href="#terms">Terms and Conditions</a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;