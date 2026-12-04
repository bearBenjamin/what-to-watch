import { type Film } from '../../types/types';

type FilmProps = {
  film: Film;
  onCardHover: (filmId: Film['id'] | null) => void;
}

function FilmCard({ film, onCardHover }: FilmProps): JSX.Element {
  const {
    id,
    name,
    previewImage,
  } = film;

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
      <div className="small-film-card__image">
        <img
          src={previewImage}
          alt={name}
          width="280"
          height="175"
        />
      </div>
      <h3 className="small-film-card__title">
        <a className="small-film-card__link" href="film-page.html">
          {name}
        </a>
      </h3>
    </article>
  );
}

export default FilmCard;
