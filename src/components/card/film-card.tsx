import { Link, generatePath, useNavigate } from 'react-router-dom';
import { type Film } from '../../types/types';
import { AppRoute } from '../../const';
import { VideoPrew } from '../video-prew/video-prew';
import { useState, useRef } from 'react';

type FilmProps = {
  film: Film;
}

export function FilmCard({ film }: FilmProps): JSX.Element {
  const [isPlaying, setPlaying] = useState(false);

  const { id, name, previewImage, previewVideoLink } = film;

  const navigate = useNavigate();
  const filmUrl = generatePath(AppRoute.Film, { id: String(id) });

  const handleCardClick = () => {
    navigate(filmUrl);
  };

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    timerRef.current = setTimeout(() => {
      setPlaying(true);
    }, 1000);
  };

  const handleMouseLeave = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    setPlaying(false);
  };

  return (
    <article
      className="small-film-card catalog__films-card"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="small-film-card__image" onClick={handleCardClick} style={{ cursor: 'pointer' }}>
        <VideoPrew src={previewVideoLink} poster={previewImage} isPlaying={isPlaying} muted />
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
