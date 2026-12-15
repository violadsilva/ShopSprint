import styles from './SearchInput.module.css'

interface SearchInputProps {
  inputRef: React.RefObject<HTMLInputElement | null>;
}

function SearchInput({ inputRef }: SearchInputProps) {
  return (
    <input
      className={styles.input}
      ref={inputRef}
      type="text"
      placeholder="Search ShopSprint"
      aria-label="Search products"
    />
  );
}

export default SearchInput;
