import { Link } from 'react-router-dom';
import RegisterForm from '@/features/auth/components/Resitration Form/RegisterationForm';
import styles from './RegisterPage.module.css';

function RegisterPage() {
  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <h1>Create your account</h1>
        <p>Join ShopSprint and start shopping.</p>

        <RegisterForm />

        <p className={styles.footer}>
          Already have an account?{' '}
          <Link to="/login">Sign in</Link>
        </p>
      </div>
    </main>
  );
}

export default RegisterPage;