import { useParams, Link, generatePath } from 'react-router-dom';
import Logo from '../../components/logo/logo';
import NoFoundPage from '../no-found-page/no-found-page';
import { type Film } from '../../types/types';
import { findFilmById } from '../../utils/utils';
import { AppRoute } from '../../const';
import { FormReview } from '../../components/form-review/form-review';

type AddReviewProps = {
  films: Film[];
}

function AddReview({films}: AddReviewProps): JSX.Element {
  const { id } = useParams();
  const currentFilm = findFilmById(films, id);

  if (!currentFilm) {
    return (
      <NoFoundPage />
    );
  }

  // eslint-disable-next-line no-console
  console.log('currentFilm: ', currentFilm);

  const { name, posterImage, backgroundColor, backgroundImage } = currentFilm;

  return (
    <section className="film-card film-card--full" style={{backgroundColor}}>
      <div className="film-card__header">
        <div className="film-card__bg">
          <img
            src={backgroundImage}
            alt={name}
          />
        </div>

        <h1 className="visually-hidden">WTW</h1>

        <header className="page-header">
          <div className="logo">
            <Logo />
          </div>

          <nav className="breadcrumbs">
            <ul className="breadcrumbs__list">
              <li className="breadcrumbs__item">
                <Link to={generatePath(AppRoute.Film, { id: String(id) })} className="breadcrumbs__link">
                  {name}
                </Link>
              </li>
              <li className="breadcrumbs__item">
                <a className="breadcrumbs__link">Add review</a>
              </li>
            </ul>
          </nav>

          <ul className="user-block">
            <li className="user-block__item">
              <div className="user-block__avatar">
                <img
                  src="img/avatar.jpg"
                  alt="User avatar"
                  width="63"
                  height="63"
                />
              </div>
            </li>
            <li className="user-block__item">
              <a className="user-block__link">Sign out</a>
            </li>
          </ul>
        </header>

        <div className="film-card__poster film-card__poster--small">
          <img
            src={posterImage}
            alt={`${name} poster`}
            width="218"
            height="327"
          />
        </div>
      </div>

      <div className="add-review">
        <FormReview />
      </div>
    </section>
  );
}

export default AddReview;
