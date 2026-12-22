import { useState, useRef, useEffect } from 'react';
import styles from './LanguageSelector.module.css';
import useLanguages from '@/features/navigation/hooks/useLanguages';

function LanguageSelector() {
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [activeLanguage, setActiveLanguage] = useState('en');
  const [isOpen, setIsOpen] = useState(false);

  const { languages, isLoading, error } = useLanguages();

  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLanguage = languages.find(
    (language) => language.code === activeLanguage,
  );
//function executes when the user clicks APPly
  function handleApply(): void {
    setActiveLanguage(selectedLanguage);
    setIsOpen(false);
  }

  function handleCancel(): void {
    setSelectedLanguage(activeLanguage);
    setIsOpen(false);
  }

  function handleOutsideClick(event: MouseEvent): void {
    if (
      dropdownRef.current &&
      event.target instanceof Node &&
      !dropdownRef.current.contains(event.target)
    ) {
      setIsOpen(false);
      setSelectedLanguage(activeLanguage);
    }
  }

  function handleKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      setIsOpen(false);
      setSelectedLanguage(activeLanguage);
    }
  }

  useEffect(() => {
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeLanguage]);

  return (
    <div className={styles.languageSelector} ref={dropdownRef}>
      <button
        type="button"
        className={styles.languageButton}
        onClick={() => setIsOpen((current) => !current)}
        aria-expanded={isOpen}
        aria-label={`Selected language: ${currentLanguage?.name ?? 'English'}`}
      >
        <span aria-hidden="true">🇮🇳</span>
        <span>{currentLanguage?.code.toUpperCase() ?? 'EN'}</span>
        <span aria-hidden="true">▼</span>
      </button>

      {isOpen && (
        <div className={styles.dropdown}>
          <h3>Choose your language</h3>
          <p>Select your preferred language for ShopSprint.</p>

          {isLoading && <p>Loading languages...</p>}

          {error && <p role="alert">{error}</p>}

          {!isLoading && !error && languages.length === 0 && (
            <p>No languages available.</p>
          )}

          {!isLoading &&
            !error &&
            languages.map((language) => (
              <label key={language.code}>
                <input
                  type="radio"
                  name="language"
                  value={language.code}
                  checked={selectedLanguage === language.code}
                  onChange={() => setSelectedLanguage(language.code)}
                />

                <span>{language.name}</span>
                <span>{language.nativeName}</span>
              </label>
            ))}

          <div className={styles.actions}>
            <button type="button" onClick={handleCancel}>
              Cancel
            </button>

            <button
              type="button"
              onClick={handleApply}
              disabled={isLoading || !!error || languages.length === 0}
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default LanguageSelector;
