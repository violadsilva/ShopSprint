import type { ReactNode } from 'react';
import styles from './Carousel.module.css';
import { useRef, useState, useEffect } from 'react';

type CarouselProps = {
  children: ReactNode;
  scrollAmount?: number;
};

function Carousel({ children, scrollAmount = 500 }: CarouselProps) {
  // 1. Reference to the scrolling DOM element
  const track = useRef<HTMLDivElement>(null);

  // 2. State to control arrow availability
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // 3. Calculate whether scrolling is possible
  function updateScrollButtons() {
    const element = track.current;

    if (!element) {
      return;
    }

    const canGoLeft = element.scrollLeft > 0;

    const canGoRight =
      element.scrollLeft + element.clientWidth < element.scrollWidth - 1;

    setCanScrollLeft(canGoLeft);
    setCanScrollRight(canGoRight);
  }

  // 4. Check scroll positions when children change
  useEffect(() => {
    updateScrollButtons();
  }, [children]);

  // 5. Scroll right
  const scrollRight = () => {
    track.current?.scrollBy({
      left: scrollAmount,
      behavior: 'smooth',
    });
  };

  // 6. Scroll left
  const scrollLeft = () => {
    track.current?.scrollBy({
      left: -scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <div className={styles.carousel}>
      <button
        aria-label="Scroll left"
        onClick={scrollLeft}
        disabled={!canScrollLeft}
      >
        ❮
      </button>

      <div
        className={styles.track}
        ref={track}
        onScroll={updateScrollButtons}
      >
        {children}
      </div>

      <button
        aria-label="Scroll right"
        onClick={scrollRight}
        disabled={!canScrollRight}
      >
        ❯
      </button>
    </div>
  );
}

export default Carousel;
