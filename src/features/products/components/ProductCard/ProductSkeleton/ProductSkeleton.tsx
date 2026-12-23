import styles from '@/ProductSkeleton.module.css';
function ProductSkeleton() {
  return (
    <div>
        <div className={styles.skeletonCard}>
  <div className={styles.imageSkeleton}></div>
  <div className={styles.titleSkeleton}></div>
  <div className={styles.ratingSkeleton}></div>
  <div className={styles.priceSkeleton}></div>
  <div className={styles.buttonSkeleton}></div>
</div>

    </div>
  );
}

export default ProductSkeleton;