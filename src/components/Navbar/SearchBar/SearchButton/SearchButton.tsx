import styles from './SearchButton.module.css';

interface SearchButtonProps {
  onSearch: () => void;
}

function SearchButton({ onSearch }: SearchButtonProps) {
  return (
    <button className={styles.button} type="button" aria-label="Search" onClick={onSearch}>
      <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21">
        <path
          d="M10.8 3.5a7.3 7.3 0 1 0 4.5 13l4.8 4.8 1.4-1.4-4.8-4.8a7.3 7.3 0 0 0-5.9-11.6Zm0 2a5.3 5.3 0 1 1 0 10.6 5.3 5.3 0 0 1 0-10.6Z"
          fill="currentColor"
        />
      </svg>
    </button>
  );
}

export default SearchButton;
