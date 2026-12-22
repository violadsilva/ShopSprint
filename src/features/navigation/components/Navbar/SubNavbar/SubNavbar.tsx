
import { useState } from 'react';
import { Link } from 'react-router-dom';

import AllMenu from './AllMenu';
import styles from './SubNavbar.module.css';

const categories = [
  { label: "Today's Deals", path: '/home' },
  { label: 'Mobiles', path: '/home?category=electronics' },
  { label: 'Coupons', path: '/home' },
  { label: 'Best Sellers', path: '/home' },
  { label: 'New Releases', path: '/home' },
  { label: 'Fashion', path: '/home?category=fashion' },
  { label: 'Electronics', path: '/home?category=electronics' },
  { label: 'Home', path: '/home?category=home' },
  { label: 'Books', path: '/home?category=books' },
  { label: 'Customer Service', path: '/home' },
];

function SubNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  function openMenu(): void {
    setIsOpen(true);
  }

  function closeMenu(): void {
    setIsOpen(false);
  }

  return (
    <>
      <nav
        className={styles.subNavbar}
        aria-label="Secondary navigation"
      >
        <button
          type="button"
          className={styles.allButton}
          onClick={openMenu}
          aria-expanded={isOpen}
          aria-controls="category-menu"
        >
          <span aria-hidden="true">☰</span>
          All
        </button>

        <div className={styles.categoryLinks}>
          {categories.map((category) => (
            <Link
              key={category.label}
              to={category.path}
            >
              {category.label}
            </Link>
          ))}
        </div>
      </nav>

      <AllMenu
        isOpen={isOpen}
        onClose={closeMenu}
      />
    </>
  );
}

export default SubNavbar;
