import Logo from '../../components/logo/logo';
import { ListFilm } from '../../components/list-film/list-film';
import { type Film } from '../../types/types';

type MyListProps = {
  films: Film[];
}

function MyList({films}: MyListProps): JSX.Element {
  // eslint-disable-next-line no-console
  console.log('films: ', films);

  const myList = films.filter((film) => film.isFavorite === true);

  return (
    <div className="user-page">
      <header className="page-header user-page__head">
        <div className="logo">
          <Logo />
        </div>

        <h1 className="page-title user-page__title">My list</h1>

        <ul className="user-block">
          <li className="user-block__item">
            <div className="user-block__avatar">
              <img src="img/avatar.jpg" alt="User avatar" width="63" height="63" />
            </div>
          </li>
          <li className="user-block__item">
            <a className="user-block__link">Sign out</a>
          </li>
        </ul>
      </header>

      <section className="catalog">
        <h2 className="catalog__title visually-hidden">Catalog</h2>
        <ListFilm films={myList} />
      </section>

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

export default MyList;
