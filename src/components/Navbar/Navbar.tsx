import styles from './Navbar.module.css';
import Logo from './Logo/Logo';
import DeliveryLocation from './DeliveryLocation/DeliveryLocation';
import SearchBar from './SearchBar/SearchBar';
import LanguageSelector from './LanguageSelector/LanguageSelector';
import AccountSection from './AccountSection/AccountSection';
import SubNavbar from './SubNavbar/SubNavbar';
import ReturnsOrders from './ReturnsOrders.tsx/ReturnsOrders';
import Cart from './Cart/Cart';

interface NavbarProps {
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
}

function Navbar({ searchQuery, onSearchQueryChange }: NavbarProps) {
  return (
    <header>
      <div className={styles.navbar}>
        <Logo />
        <DeliveryLocation />
        <SearchBar
          searchQuery={searchQuery}
          onSearchQueryChange={onSearchQueryChange}
        />
        <LanguageSelector />
        <AccountSection />
        <ReturnsOrders/>
        <Cart/>
      </div>

      <SubNavbar />
    </header>
  );
}

export default Navbar;