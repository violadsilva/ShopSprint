
import useAuth from '@/features/auth/hooks/useAuth';
import { Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

import styles from './AllMenu.module.css';

type AllMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

const trendingItems = [
  { label: 'Bestsellers', path: '/home' },
  { label: 'New Releases', path: '/home' },
  { label: 'Movers and Shakers', path: '/home' },
];

const digitalItems = [
  'Echo & Alexa',
  'Fire TV',
  'Kindle E-Readers & eBooks',
  'Audible Audiobooks',
  'Amazon Prime Video',
  'Amazon Music',
];

const categoryItems = [
  { label: 'Mobiles, Computers', category: 'electronics' },
  { label: 'TV, Appliances, Electronics', category: 'electronics' },
  { label: "Men's Fashion", category: 'fashion' },
  { label: "Women's Fashion", category: 'fashion' },
  { label: 'Home, Kitchen, Pets', category: 'home' },
  { label: 'Beauty, Health, Grocery', category: 'home' },
  { label: 'Sports, Fitness, Bags, Luggage', category: 'fashion' },
  { label: 'Books', category: 'books' },
  { label: 'Toys and Games', category: 'home' },
];

const helpItems = [
  'Your Account',
  'Customer Service',
];

function AllMenu({ isOpen, onClose }: AllMenuProps) {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent): void {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  function handleHeaderClick(): void {
    onClose();
    navigate(isAuthenticated ? '/home' : '/login');
  }

  return (
    <div className={styles.menuWrapper}>
      <button
        type="button"
        className={styles.overlay}
        onClick={onClose}
        aria-label="Close menu"
      />

      <aside
        id="category-menu"
        className={styles.sideMenu}
        aria-label="ShopSprint navigation menu"
        role="dialog"
        aria-modal="true"
      >
        <button
          type="button"
          className={styles.menuHeader}
          onClick={handleHeaderClick}
        >
          <span className={styles.userIcon} aria-hidden="true">
            <svg viewBox="0 0 32 32" focusable="false">
              <circle cx="16" cy="16" r="15" fill="currentColor" />
              <circle cx="16" cy="11" r="5" fill="#232f3e" />
              <path
                d="M6.5 26a9.5 9.5 0 0 1 19 0"
                fill="#232f3e"
                stroke="#232f3e"
                strokeLinecap="round"
                strokeWidth="2"
              />
            </svg>
          </span>

          <h2>
            Hello, {isAuthenticated ? user?.name : 'sign in'}
          </h2>
        </button>

        <div className={styles.menuContent}>
          <section className={styles.menuSection}>
            <h3>Trending</h3>

            {trendingItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className={styles.menuLink}
                onClick={onClose}
              >
                {item.label}
              </Link>
            ))}
          </section>

          <section className={styles.menuSection}>
            <h3>Digital Content and Devices</h3>

            {digitalItems.map((item) => (
              <Link
                key={item}
                to="/home"
                className={styles.menuLink}
                onClick={onClose}
              >
                {item}
                <span aria-hidden="true">›</span>
              </Link>
            ))}
          </section>

          <section className={styles.menuSection}>
            <h3>Shop by Category</h3>

            {categoryItems.map((item) => (
              <Link
                key={item.label}
                to={`/home?category=${item.category}`}
                className={styles.menuLink}
                onClick={onClose}
              >
                {item.label}
                <span aria-hidden="true">›</span>
              </Link>
            ))}
          </section>

          <section className={styles.menuSection}>
            <h3>Help and Settings</h3>

            {helpItems.map((item) => (
              <Link
                key={item}
                to={item === 'Your Account' ? '/login' : '/home'}
                className={styles.menuLink}
                onClick={onClose}
              >
                {item}
              </Link>
            ))}
          </section>
        </div>
      </aside>
    </div>
  );
}

export default AllMenu;
