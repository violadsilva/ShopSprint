
import { useEffect, useState } from 'react';
import useLocation from '../../../hooks/useLocation';
import styles from './LocationSelector.module.css';

function LocationSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const [pinCode, setPinCode] = useState<string>('');
  const [deliveryPin, setDeliveryPin] = useState('600077');
  const [deliveryCity, setDeliveryCity] = useState('Tiruvallur');
  const [error, setError] = useState<string>('');

  const {
    isLoading,
    error: apiError,
    lookupPinCode,
  } = useLocation();

  const deliveryLocation = `${deliveryCity} ${deliveryPin}`;

  // Validate the six-digit PIN code
  function isValidPinCode(): boolean {
    return pinCode.length === 6 && /^[0-9]{6}$/.test(pinCode);
  }

  // Apply the new delivery PIN
  async function handleApply(): Promise<void> {
    
    //API request is alredy in progressthe function stops
    if (isLoading) return;

    if (!isValidPinCode()) {
      setError('Please enter a valid 6-digit PIN code.');
      return;
    }

    setError('');

    const result = await lookupPinCode(pinCode);

    if (result) {
      setDeliveryPin(result.Pincode);
      setDeliveryCity(result.District);
      setPinCode('');
      setIsOpen(false);
    }
  }

  // Close popup
  function handleClose(): void {
    setIsOpen(false);
    setError('');
    setPinCode('');
  }

  // Listen for Escape key only while popup is open
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent): void {
      if (event.key === 'Escape') {
        handleClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      {/* Delivery location button */}
      <button
        type="button"
        aria-label={`Update delivery location. Current location: ${deliveryLocation}`}
        className={styles.locationSelector}
        onClick={() => setIsOpen(true)}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>

        <span className={styles.locationText}>
          <span className={styles.deliveryLabel}>
            Delivering to {deliveryLocation}
          </span>
          <strong className={styles.locationName}>Update location</strong>
        </span>
      </button>

      {/* Location popup */}
      {isOpen && (
        <div className={styles.overlay}>
          <div
            className={styles.popup}
            role="dialog"
            aria-modal="true"
            aria-labelledby="location-title"
          >
            <button
              type="button"
              className={styles.closeButton}
              onClick={handleClose}
              aria-label="Close location dialog"
            >
              ×
            </button>

            <h2 id="location-title">Choose your location</h2>

            <p>Enter your PIN code to check delivery availability.</p>

            <input
              type="text"
              inputMode="numeric"
              value={pinCode}
              onChange={(event) => {
                setPinCode(event.target.value);
                setError('');
              }}
              placeholder="Enter 6-digit PIN code"
              maxLength={6}
              aria-label="Enter your six-digit PIN code"
              aria-invalid={Boolean(error || apiError)}
            />

            {error && <p role="alert">{error}</p>}

            {apiError && <p role="alert">{apiError}</p>}

            {isLoading && (
              <p role="status">Checking location...</p>
            )}

            <button
              type="button"
              onClick={handleApply}
              disabled={isLoading}
            >
              {isLoading ? 'Checking...' : 'Apply'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default LocationSelector;
