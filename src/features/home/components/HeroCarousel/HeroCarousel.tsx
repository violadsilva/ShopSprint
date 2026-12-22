
import { useState, useEffect, type KeyboardEvent } from 'react';
import styles from './HeroCarousel.module.css';
import electronicsSaleImage from '../../../../assets/images/71aIsAQxe2L._AC_AIweblab1431263,T1_FMavif_SF1282.5,2052_QL54_.avif';
import fashionSaleImage from '../../../../assets/images/61oE9cfBpjL._AC_AIweblab1431263,T1_FMavif_SF1282.5,2052_QL54_.avif';
import homeEssentialsImage from '../../../../assets/images/71TWH+i2hLL._AC_AIweblab1431263,T1_FMavif_SF1282.5,2052_QL54_.avif';

const banners = [
  {
    id: 1,
    image: electronicsSaleImage,
    title: 'Electronics Sale',
  },
  {
    id: 2,
    image: fashionSaleImage,
    title: 'Fashion Sale',
  },
  {
    id: 3,
    image: homeEssentialsImage,
    title: 'Home Essentials',
  },
];

function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const activeBanner = banners[activeIndex];

  function goToNext() {
    setActiveIndex((prevIndex) => (prevIndex + 1) % banners.length);
  }

  function goToPrevious() {
    setActiveIndex(
      (prevIndex) => (prevIndex - 1 + banners.length) % banners.length
    );
  }

  // Automatic banner rotation
  useEffect(() => {
    if (isPaused) {
      return;
    }

    const interval = setInterval(() => {
      goToNext();
    }, 4000);

    return () => {
      clearInterval(interval);
    };
  }, [isPaused]);

  // Keyboard navigation
  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'ArrowRight') {
      goToNext();
    }

    if (event.key === 'ArrowLeft') {
      goToPrevious();
    }
  }

  return (
    <section
      className={styles.hero}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <button className={styles.arrow} onClick={goToPrevious} aria-label="Previous banner">
        Prev
      </button>

      <img className={styles.bannerImage} src={activeBanner.image} alt={activeBanner.title} />

      <button className={styles.arrow} onClick={goToNext} aria-label="Next banner">
        Next
      </button>
    </section>
  );
}

export default HeroCarousel;
