
import { useState, useRef } from 'react';
import type { FormEvent, KeyboardEvent } from 'react';

import styles from './SearchBar.module.css';

import useProducts from '@/features/products/hooks/useProducts';
import useDebounce from '@/features/navigation/hooks/useDebounce';

type SearchBarProps = {
  onSearch: (query: string, category: string) => void;
  onQueryChange: (query: string, category: string) => void;
};

function SearchBar({ onSearch, onQueryChange }: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isSuggestionsOpen, setIsSuggestionsOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const debouncedQuery = useDebounce(searchQuery, 300);

  const {
    products: suggestions,
    isLoading,
    error,
  } = useProducts(selectedCategory, debouncedQuery);
console.log('Search debugging:', {
  searchQuery,
  debouncedQuery,
  isLoading,
  suggestions,
  error,
});
  // Handles form submission.
  function handleSearch(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    if (!searchQuery.trim()) {
      searchInputRef.current?.focus();
      return;
    }

    onSearch(searchQuery.trim(), selectedCategory);
    setIsSuggestionsOpen(false);
    setActiveIndex(-1);
  }

  // Handles keyboard navigation through suggestions.
  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>): void {
    if (event.key === 'Escape') {
      setIsSuggestionsOpen(false);
      setActiveIndex(-1);
      return;
    }

    if (!isSuggestionsOpen || suggestions.length === 0) {
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();

      setActiveIndex((previous) =>
        previous < suggestions.length - 1 ? previous + 1 : 0
      );
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();

      setActiveIndex((previous) =>
        previous > 0 ? previous - 1 : suggestions.length - 1
      );
    }

    if (event.key === 'Enter' && activeIndex >= 0) {
      event.preventDefault();

      const selectedProduct = suggestions[activeIndex];

      if (selectedProduct) {
        setSearchQuery(selectedProduct.title);
        setIsSuggestionsOpen(false);
        setActiveIndex(-1);
        onSearch(selectedProduct.title, selectedCategory);
      }
    }
  }

  return (
    <form className={styles.searchBar} onSubmit={handleSearch}>
      <select
        className={styles.categorySelect}
        value={selectedCategory}
        onChange={(event) => {
          const category = event.target.value;

          setSelectedCategory(category);
          setActiveIndex(-1);
          onQueryChange(searchQuery, category);
        }}
        aria-label="Search category"
      >
        <option value="all">All</option>
        <option value="electronics">Electronics</option>
        <option value="fashion">Fashion</option>
        <option value="books">Books</option>
        <option value="home">Home & Kitchen</option>
      </select>

      <input
        ref={searchInputRef}
        type="search"
        className={styles.searchInput}
        placeholder="Search ShopSprint"
        value={searchQuery}
        onChange={(event) => {
          const query = event.target.value;

          setSearchQuery(query);
          setActiveIndex(-1);
          onQueryChange(query, selectedCategory);
          setIsSuggestionsOpen(Boolean(query.trim()));
        }}
        onFocus={() => {
          if (searchQuery.trim()) {
            setIsSuggestionsOpen(true);
          }
        }}
        onKeyDown={handleKeyDown}
        aria-label="Search products"
        aria-autocomplete="list"
        aria-expanded={isSuggestionsOpen}
        aria-controls="search-suggestions"
      />

      {isSuggestionsOpen && searchQuery.trim() && (
        <>
       {/* /* / isSuggestionsOpen — show the suggestions area only when it is open.
           searchQuery.trim() — don't show suggestions if the search field is empty or contains only spaces.
          !isLoading — wait until the API request finishes.
         suggestions.length > 0 — show the list only if matching products exist.**/ }
          {!isLoading && suggestions.length > 0 && (
            <ul
              id="search-suggestions"
              className={styles.suggestionsList}
              role="listbox"
            >
              {suggestions.slice(0, 6).map((product, index) => (
                <li key={product.id} role="option" aria-selected={activeIndex === index}>
                  <button
                    type="button"
                    className={
                      activeIndex === index
                        ? styles.activeSuggestion
                        : ''
                    }
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => {
                      setSearchQuery(product.title);
                      setIsSuggestionsOpen(false);
                      setActiveIndex(-1);
                      onSearch(product.title, selectedCategory);
                    }}
                  >
                    {product.title}
                  </button>
                </li>
              ))}
            </ul>
          )}

          {!isLoading && suggestions.length === 0 && (
            <p className={styles.noSuggestions}>
              No matching products found.
            </p>
          )}
        </>
      )}

      <button
        type="submit"
        className={styles.searchButton}
        aria-label="Search"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="16.65" y1="16.65" x2="21" y2="21" />
        </svg>
      </button>
    </form>
  );
}

export default SearchBar;
