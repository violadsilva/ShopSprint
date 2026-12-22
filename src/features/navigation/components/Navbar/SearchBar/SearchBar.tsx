import { useState, useRef} from 'react';
import styles from './SearchBar.module.css';
import type {FormEvent} from 'react';

type SearchBarProps = {
  onSearch: (query: string, category: string) => void;
  onQueryChange: (query: string, category: string) => void;
};

function SearchBar({ onSearch,onQueryChange }: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const searchInputRef = useRef<HTMLInputElement>(null);


  //Function runs when form is submitted

  function handleSearch(event: FormEvent<HTMLFormElement>): void {

    event.preventDefault();
    if (!searchQuery.trim()) {
      searchInputRef.current?.focus();
      return;
    }
    //notifies navbar when user submits the search
    onSearch(searchQuery.trim(), selectedCategory);
    //This is where the SearchBar communicates with its parent calls the parent component

  }

  return (
    <form className={styles.searchBar} onSubmit={handleSearch}>
      <select
        className={styles.categorySelect}
        value={selectedCategory}
        onChange={(event) => {
  const category = event.target.value;
  console.log('Selected category:', category)
  setSelectedCategory(category);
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
  onQueryChange(query, selectedCategory);
}}
        aria-label="Search products"
      />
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
