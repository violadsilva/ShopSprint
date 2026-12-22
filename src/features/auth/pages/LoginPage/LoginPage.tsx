
import { Link } from 'react-router-dom';

import LoginForm from '@/features/auth/components/LoginForm/LoginForm';
import styles from './LoginPage.module.css';

function LoginPage() {
  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <h1>Welcome back!</h1>
        <p>Sign in to continue shopping with ShopSprint.</p>

        <LoginForm />

        <p className={styles.footer}>
          New to ShopSprint?{' '}
          <Link to="/register">Create your account</Link>
        </p>
      </div>
    </main>
  );
}

export default LoginPage;
