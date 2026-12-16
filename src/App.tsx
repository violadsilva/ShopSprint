import { useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import HomePage from './pages/HomePage/HomePage';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <>
      <Navbar
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
      />
      <HomePage searchQuery={searchQuery} />
    </>
  );
}

export default App;