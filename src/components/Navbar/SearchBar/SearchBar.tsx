
import SearchCategory from './SearchCategory/SearchCategory';
import SearchInput from './SearchInput/SearchInput';
import SearchButton from './SearchButton/SearchButton';
import styles from './SearchBar.module.css';
import { useRef } from 'react';
function SearchBar() {
  const searchInputRef = useRef<HTMLInputElement>(null)
  return (
    <div className={styles.searchBar}>
      <SearchCategory />
      <SearchInput inputRef={searchInputRef}/>
      <SearchButton 
      onSearch={()=> searchInputRef.current?.focus()}/>
      {/* Accesses the actual input DOM element through the ref.?.focus() */}
    </div>
  );
}

export default SearchBar;
