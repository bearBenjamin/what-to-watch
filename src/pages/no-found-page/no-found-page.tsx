import { Link } from 'react-router-dom';
import Logo from '../../components/logo/logo';

function NoFoundPage(): JSX.Element {
  return (
    <div className="user-page">
      <header className="page-header user-page__head">
        <div className="logo">
          <Logo />
        </div>
      </header>
      <h1 className="page-title user-page__title">404 Not Found</h1>
      <div className="sign-in user-page__content" style={{ textAlign: 'center' }}>
        <p style={{ fontSize: '24px', marginBottom: '20px' }}>
          Страница не найдена
        </p>
        <Link to="/" className="sign-in__btn" style={{ display: 'inline-block', textDecoration: 'none' }}>
          Вернуться на главную
        </Link>
      </div>
      <footer className="page-footer">
        <div className="logo">
          <Logo isLight />
        </div>

        <div className="copyright">
          <p>© 2019 What to watch Ltd.</p>
        </div>
      </footer>
    </div>
  );
}

export default NoFoundPage;
