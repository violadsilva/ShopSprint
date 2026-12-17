import {Outlet} from 'react-router-dom';
function MainLayout (){
    return(
        <>
        <header>
        <Navbar/>
        </header>
        <Outlet/>
        <footer>
        <Footer/>
        </footer>
        </>
    )
}
export default MainLayout;
