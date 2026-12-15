The Navbar
Consists of 
1.Logo
Build using basic html
CSS consisits of
- .dropdown → selects an element with the class dropdown.
- ::before → creates a virtual element before the actual content of that element.
- content: '' → tells CSS to generate the pseudo-element. It can be empty.

2.Delivery Location
Used Basic html and jsx

3.Language Selector
It uses the useState hook

const [isOpen, setIsOpen] = useState(false);
<!-- isOpen stores the current dropdown visibility
setIsOpen stores the current dropdown visibility
setIsOpen updats the value
false is the initial value -->

  const [selectedLanguage, setSelectedLanguage] = useState('EN');

  <!-- selectedLanguage stores the language selected by the user
  setSelectedlanguage updates the selected language 
  EN is the initail value -->

  const [currentLanguage, setCurrentLanguage] = useState('EN');
  <!-- - currentLanguage stores the currently applied language.
- setCurrentLanguage updates the applied language.
- 'EN' is the initial value. -->

function handleSave() {
  setCurrentLanguage(selectedLanguage);
  setIsOpen(false);
}
<!-- - function declares a function.
- handleSave is the function name.
- setCurrentLanguage(selectedLanguage) copies the selected language into the current language state.
- setIsOpen(false) closes the dropdown. -->

4. Return Orders
Basics used

5. Search Bar
1.SearchButton

interface SearchButtonProps {
  onSearch: () => void;
}

function SearchButton({ onSearch }: SearchButtonProps)
- interface – defines a contract or structure.
- SearchButtonProps – the name of the interface.
- onSearch – the name of the property.
- () – indicates that this property is a function that takes no arguments.
- void – indicates that the function does not return a meaningful value.

2.Search Category
Basics

3.SearchInput
This is the parent Ref and it is then passed on to the child searchbar

4.SearchBar
useRef Hook is used
It allows to create a reference object that persists between renders

Here it is used to access the actual input element in the browser DOM

<!-- function SearchBar
//Component
() {
  const searchInputRef
  (name of the ref)
   = useRef(react hook)<HTMLInputElement>(Type of DoM element the ref will reference)
   (null)=> initila value
  return (
    <div className={styles.searchBar}>
      <SearchCategory />
      <SearchInput inputRef={searchInputRef}/>
      <SearchButton 
      onSearch={()=> searchInputRef.current?.focus()}/>
    </div>
  );
} -->

5. AllMenu
Defines an objects structure
interface AllMenuProps {

Props Name = >  onClose: () => void;
}

function AllMenu({ onClose }: AllMenuProps) {
  return (
    <div className={styles.menu}>
      {/* Sidebar Header */}
      <div className={styles.menuHeader}>
        <h2>Hello, sign in</h2>

        <button
          type="button"
          className={styles.closeButton}
          aria-label="Close menu"
          onClick={onClose}
        >
          ×
        </button>
      </div>

      {/* Sidebar Content */}
      <div className={styles.menuContent}>

        {/* Trending */}
        <section className={styles.menuSection}>
          <h3>Trending</h3>

          <ul>
            <li>Best Sellers</li>
            <li>New Releases</li>
            <li>Movers and Shakers</li>
          </ul>
        </section>

        {/* Digital Content & Devices */}
        <section className={styles.menuSection}>
          <h3>Digital Content & Devices</h3>

          <ul>
            <li>Echo & Alexa</li>
            <li>Fire TV</li>
            <li>Kindle E-Readers & eBooks</li>
            <li>Audible Audiobooks</li>
          </ul>
        </section>

5.SubNavbar
uses The usEffect hook
useState : controls whether the sidebar opens
useEffect - synchronizes the browser documnet with state react
<!-- useEffect(() => {
  if (isMenuOpen) {
    document.body.style.overflow = "hidden";
    document	Browser's DOM document object
.body	Accesses the HTML body element
.style	Accesses its inline CSS styles
.overflow	Accesses the CSS overflow property
=	Assignment operator
"""hidden"""	Value assigned to overflow
  } else {
    document.body.style.overflow = '';
  }
}, [isMenuOpen])=>It tells React which reactive values the effect depends on.; -->





ALL THE HOOKS USED IN NAVBAR
1.LanguageSelector 
: useState
2. SearchInput
useRef parent component
passed to child searchbar

3.SearchBar
useRef

4.SubNavbar
uses The useEffect
and useState

