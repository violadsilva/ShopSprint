
import Logo from './Logo/Logo';
import LocationSelector from './LocationSelector/LocationSelector';
import styles from './Navbar.module.css';
import LanguageSelector from './LanguageSelector/LanguageSelector';
import SearchBar from './SearchBar/SearchBar';
import { Link } from 'react-router-dom';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

import useDebounce from '@/features/navigation/hooks/useDebounce';

import { useCart } from '../../../cart/context/CartContext';
function Navbar() {
  
const { cartCount } = useCart();

  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(
    searchParams.get('q') ?? ''
  );

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') ?? 'all'
  );

  // Wait 500ms after the user stops typing
  const debouncedQuery = useDebounce(searchQuery, 500);

  // Receive search text and category changes from SearchBar
  function handleQueryChange(query: string, category: string): void {
    setSearchQuery(query);
    setSelectedCategory(category);
  }

  // Update URL after debounce
  useEffect(() => {
    setSearchParams(
      (currentParams) => {
        const params = new URLSearchParams(currentParams);

        if (debouncedQuery.trim()) {
          params.set('q', debouncedQuery.trim());
        } else {
          params.delete('q');
        }

        if (selectedCategory !== 'all') {
          params.set('category', selectedCategory);
        } else {
          params.delete('category');
        }

        return params;
      },
      { replace: true }
    );
  }, [debouncedQuery, selectedCategory, setSearchParams]);

  // Handle Enter key and search button
  function handleSearch(query: string, category: string): void {
    setSearchQuery(query);
    setSelectedCategory(category);
  }

  return (
    <header className={styles.navbar}>
      <Logo />
      <LocationSelector />
      <SearchBar
        onSearch={handleSearch}
        onQueryChange={handleQueryChange}
      />
      <LanguageSelector />
      <div className={styles.headerAction} aria-label="Account and lists">
        <span>Hello, sign in</span>
        <strong>Account &amp; Lists</strong>
      </div>
      <div className={styles.headerAction} aria-label="Returns and orders">
        <span>Returns</span>
        <strong>&amp; Orders</strong>
      </div>
      <div
        className={styles.cartSummary}
        aria-label={`Cart, ${cartCount} items`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 32 28"
          focusable="false"
        >
          <path d="M2 3h4l3.2 15.2a2 2 0 0 0 2 1.6h13.5a2 2 0 0 0 1.9-1.4L30 8H8" />
          <circle cx="12" cy="24" r="1.8" />
          <circle cx="24" cy="24" r="1.8" />
        </svg>
         <span className={styles.cartCount}>{cartCount}</span>
        <strong>Cart</strong>
      </div>
      <nav className={styles.departmentNav} aria-label="Shop departments">
        <Link to="/">☰ <strong>All</strong></Link>
        <Link to="/?category=electronics">Electronics</Link>
        <Link to="/?category=fashion">Fashion</Link>
        <Link to="/?category=books">Books</Link>
        <Link to="/?category=home">Home &amp; Kitchen</Link>
        <Link to="/">Today's Deals</Link>
        <Link to="/">Best Sellers</Link>
        <Link to="/">New Arrivals</Link>
      </nav>
    </header>
  );
}

export default Navbar;
