
import SearchCategory from './SearchCategory/SearchCategory';
import SearchInput from './SearchInput/SearchInput';
import SearchButton from './SearchButton/SearchButton';
import styles from './SearchBar.module.css';
import { useRef } from 'react';

interface SearchBarProps {
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
}

function SearchBar({ searchQuery, onSearchQueryChange }: SearchBarProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className={styles.searchBar}>
      <SearchCategory />
      <SearchInput
        inputRef={searchInputRef}
        value={searchQuery}
        onChange={onSearchQueryChange}
      />
      <SearchButton onSearch={() => searchInputRef.current?.focus()} />
    </div>
  );
}

export default SearchBar;
