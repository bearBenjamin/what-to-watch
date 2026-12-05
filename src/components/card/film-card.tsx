import { Link, generatePath, useNavigate } from 'react-router-dom';
import { type Film } from '../../types/types';
import { AppRoute } from '../../const';

type FilmProps = {
  film: Film;
  onCardHover?: (filmId: Film['id'] | null) => void;
}

export function FilmCard({ film, onCardHover }: FilmProps): JSX.Element {
  const { id, name, previewImage } = film;

  const navigate = useNavigate();
  const filmUrl = generatePath(AppRoute.Film, { id: String(id) });

  const handleCardClick = () => {
    navigate(filmUrl);
  };


  const handleMouseEnter = () => {
    onCardHover?.(id);
  };

  const handleMouseLeave = () => {
    onCardHover?.(null);
  };

  return (
    <article
      className="small-film-card catalog__films-card"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="small-film-card__image" onClick={handleCardClick} style={{ cursor: 'pointer' }}>
        <img
          src={previewImage}
          alt={name}
          width={280}
          height={175}
        />
      </div>
      <h3 className="small-film-card__title">
        <Link
          className="small-film-card__link"
          to={generatePath(AppRoute.Film, { id: String(id) })}
        >
          {name}
        </Link>
      </h3>
    </article>
  );
}
