import { Outlet, Link } from 'react-router-dom';
import styles from './AuthLayout.module.css';

function AuthLayout() {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>
          ShopSprint
        </Link>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <Link to="/">Back to shopping</Link>
        <p>© 2026 ShopSprint. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default AuthLayout;