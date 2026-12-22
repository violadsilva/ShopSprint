import { Outlet } from 'react-router-dom';
import Navbar from '@/features/navigation/components/Navbar/Navbar';
import Footer from '@/pages/Home/Footer/Footer';
function MainLayout() {
  return (
    <> 
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default MainLayout;