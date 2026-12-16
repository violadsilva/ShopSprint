import styles from './SearchInput.module.css'

interface SearchInputProps {
  inputRef: React.RefObject<HTMLInputElement | null>;
  value: string;
  onChange: (value: string) => void;
}

function SearchInput({ inputRef, value, onChange }: SearchInputProps) {
  return (
    <input
      className={styles.input}
      ref={inputRef}
      type="text"
      placeholder="Search ShopSprint"
      aria-label="Search products"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

export default SearchInput;
