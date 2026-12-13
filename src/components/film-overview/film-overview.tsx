import { Fragment } from 'react';
import { Overview } from '../../types/types';
import { getRatingLevel } from '../../utils/utils';

type FilmOverviewProps = {
  film: Overview;
}

export function FilmOverview({ film }: FilmOverviewProps): JSX.Element {
  const { rating, scoresCount, description, director, starring } = film;
  const textRating = getRatingLevel(rating);

  return (
    <Fragment>
      <div className="film-rating">
        <div className="film-rating__score">{rating}</div>
        <p className="film-rating__meta">
          <span className="film-rating__level">{textRating}</span>
          <span className="film-rating__count">{scoresCount} ratings</span>
        </p>
      </div>

      <div className="film-card__text">
        <p>{description}</p>

        <p className="film-card__director">
          <strong>Director: {director}</strong>
        </p>

        <p className="film-card__starring">
          <strong>
                    Starring: {starring.join(', ')} and other
          </strong>
        </p>
      </div>
    </Fragment>
  );
}
