import React from 'react';
import { useParams } from 'react-router-dom';
import { ListFilm } from '../../components/list-film/list-film';
import Logo from '../../components/logo/logo';
import { PlayButton } from '../../components/play-btn/play-btn';
import { AddReviewBtn } from '../../components/add-review-btn/add-review-btn';
import { MAX_SIMILAR_FILMS_COUNT } from '../../const';
import { type Film } from '../../types/types';
import { getRatingLevel } from '../../utils/utils';
import NoFoundPage from '../no-found-page/no-found-page';
import { findFilmById } from '../../utils/utils';

type MoviePageProps = {
  films: Film[];
}

function MoviePage({films}: MoviePageProps): JSX.Element {
  const { id } = useParams();
  const currentFilm = findFilmById(films, id);

  if (!currentFilm) {
    return (
      <NoFoundPage />
    );
  }

  const { name, backgroundImage, description, rating, scoresCount, director, starring, genre, released } = currentFilm;

  const textRating = getRatingLevel(rating);

  const similarFilms = films.filter((film) => film.genre === currentFilm.genre && film.id !== currentFilm.id)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, MAX_SIMILAR_FILMS_COUNT);

  return (
    <React.Fragment>
      <section className="film-card film-card--full">
        <div className="film-card__hero">
          <div className="film-card__bg">
            <img
              src={backgroundImage}
              alt={name}
            />
          </div>

          <h1 className="visually-hidden">WTW</h1>

          <header className="page-header film-card__head">
            <div className="logo">
              <Logo />
            </div>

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

          <div className="film-card__wrap">
            <div className="film-card__desc">
              <h2 className="film-card__title">{name}</h2>
              <p className="film-card__meta">
                <span className="film-card__genre">{genre}</span>
                <span className="film-card__year">{released}</span>
              </p>

              <div className="film-card__buttons">
                <PlayButton filmId={currentFilm.id} />
                <button className="btn btn--list film-card__button" type="button">
                  <svg viewBox="0 0 19 20" width="19" height="20">
                    <use xlinkHref="#add"></use>
                  </svg>
                  <span>My list</span>
                </button>
                <AddReviewBtn filmId={currentFilm.id} />
              </div>
            </div>
          </div>
        </div>

        <div className="film-card__wrap film-card__translate-top">
          <div className="film-card__info">
            <div className="film-card__poster film-card__poster--big">
              <img
                src="img/the-grand-budapest-hotel-poster.jpg"
                alt="The Grand Budapest Hotel poster"
                width="218"
                height="327"
              />
            </div>

            <div className="film-card__desc">
              <nav className="film-nav film-card__nav">
                <ul className="film-nav__list">
                  <li className="film-nav__item film-nav__item--active">
                    <a href="#" className="film-nav__link">
                      Overview
                    </a>
                  </li>
                  <li className="film-nav__item">
                    <a href="#" className="film-nav__link">
                      Details
                    </a>
                  </li>
                  <li className="film-nav__item">
                    <a href="#" className="film-nav__link">
                      Reviews
                    </a>
                  </li>
                </ul>
              </nav>

              <div className="film-rating">
                <div className="film-rating__score">{rating}</div>
                <p className="film-rating__meta">
                  <span className="film-rating__level">{textRating}</span>
                  <span className="film-rating__count">{scoresCount} ratings</span>
                </p>
              </div>

              <div className="film-card__text">
                <p>{description}</p>

                {/* <p>
                  Gustave prides himself on providing first-class service to the
                  hotels guests, including satisfying the sexual needs of the
                  many e&apos;lderly women who stay there. When one of Gustave&apos;s
                  lovers dies mysteriously, Gustave finds himself the recipient
                  of a priceless painting and the chief suspect in her murder.
                </p> */}

                <p className="film-card__director">
                  <strong>Director: {director}</strong>
                </p>

                <p className="film-card__starring">
                  <strong>
                    Starring: {starring.join(', ')} and other
                  </strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="page-content">
        <section className="catalog catalog--like-this">
          <h2 className="catalog__title">More like this</h2>
          <ListFilm films={similarFilms} />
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
    </React.Fragment>
  );
}

export default MoviePage;
