import styles from './Button.module.css';
import type { ReactNode } from "react";
type ButtonProps = {
 children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  disabled?: boolean;
  onClick?: () => void;
}

function Button({ children, variant = 'primary', disabled = false, onClick }: ButtonProps) {
    return (
    <button onClick={onClick} className={`${styles.button} ${styles[`button--${variant}`]}`} disabled={disabled}>
           {children}
        </button>
    );
}

export default Button;
