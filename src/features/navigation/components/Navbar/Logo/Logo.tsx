import {Link} from 'react-router-dom';
import styles from './Logo.module.css';

export default function Logo(){
    return(
        <div className = {styles.logo}>
            <Link to = "/" aria-label = "Go to ShopSprint homepage">
                <img src = "/ShopSprint Speedy Shopping Logo.png" alt ="ShopSprint"/>
            </Link>
        </div>
    )
}