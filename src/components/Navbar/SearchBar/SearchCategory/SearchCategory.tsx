import styles from './SearchCategory.module.css';

function SearchCategory() {
  return (
    <select
      className={styles.category}
      defaultValue="All"
      aria-label="Search category"
    >
      <option value="All">All</option>
      <option value="Electronics">Electronics</option>
      <option value="Fashion">Fashion</option>
      <option value="Home & Kitchen">Home & Kitchen</option>
      <option value="Books">Books</option>
      <option value="Mobiles">Mobiles</option>
    </select>
  );
}

export default SearchCategory;