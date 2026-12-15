
import { useState } from 'react';
import styles from './LanguageSelector.module.css';

const languages = [
  { code: 'EN', label: 'English - EN' },
  { code: 'HI', label: 'हिन्दी - HI' },
  { code: 'TA', label: 'தமிழ் - TA' },
  { code: 'TE', label: 'తెలుగు - TE' },
  { code: 'KN', label: 'ಕನ್ನಡ - KN' },
  { code: 'ML', label: 'മലയാളം - ML' },
  { code: 'BN', label: 'বাংলা - BN' },
  { code: 'MR', label: 'मराठी - MR' },
];

function LanguageSelector() {
  const [isOpen, setIsOpen] = useState(false);
  //currently selected language
  const [selectedLanguage, setSelectedLanguage] = useState('EN');
  //currently applied language
  const [currentLanguage, setCurrentLanguage] = useState('EN');

  function handleSave() {
    setCurrentLanguage(selectedLanguage);
    setIsOpen(false);
  }

  return (
    <div className={styles.languageWrapper}>
      <button
        type="button"
        className={styles.languageButton}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Choose a language for shopping"
        aria-expanded={isOpen}
      >
        <span className={styles.flag}>🇮🇳</span>
        <span>{currentLanguage}</span>
        <span className={styles.arrow}>▼</span>
      </button>

      {isOpen && (
        <div className={styles.dropdown}>
          <div className={styles.dropdownHeader}>
            <strong>Choose your language</strong>
          </div>

          <div className={styles.languageOptions}>
            {languages.map((language) => (
              <label key={language.code} className={styles.languageOption}>
                <input
                  type="radio"
                  name="language"
                  value={language.code}
                  checked={selectedLanguage === language.code}
                  onChange={() => setSelectedLanguage(language.code)}
                />
                <span>{language.label}</span>
              </label>
            ))}
          </div>

          <button
            type="button"
            className={styles.saveButton}
            onClick={handleSave}
          >
            Save Changes
          </button>

          <p className={styles.note}>
            You can change your language preference at any time.
          </p>

          <div className={styles.country}>
            🇮🇳 You are shopping on ShopSprint.in
          </div>
        </div>
      )}
    </div>
  );
}

export default LanguageSelector;
