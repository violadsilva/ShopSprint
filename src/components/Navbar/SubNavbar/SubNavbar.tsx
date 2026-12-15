import styles from './SubNavbar.module.css';
import { useState,useEffect } from 'react';
import AllMenu from './AllMenu/AllMenu';

const navItems: string[] = [
  'Amazon Pay',
  'Mobiles',
  "Today's Deals",
  'Coupons',
  'Flights',
  'Bestsellers',
  'New Releases',
  'Fashion',
  'Electronics',
  'Customer Service',
];

function SubNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useEffect(()=>{
    if(isMenuOpen){
      document.body.style.overflow = "hidden";
    }else{
      document .body.style.overflow = '';
    }
  },[isMenuOpen]);

  return (
    <>
      <nav className={styles.subNavbar}>
        <button
          type="button"
          className={styles.allButton}
          onClick={() => setIsMenuOpen(true)}
        >
          ☰ All
        </button>

        <div className={styles.navItems}>
          {navItems.map((item) => (
            <a key={item} href="#">
              {item}
            </a>
          ))}
        </div>
      </nav>

      {isMenuOpen && (
        <>
          <div
            className={styles.overlay}
            onClick={() => setIsMenuOpen(false)}
          />

          <AllMenu
            onClose={() => setIsMenuOpen(false)}
          />
        </>
      )}
    </>
  );
}

export default SubNavbar;
