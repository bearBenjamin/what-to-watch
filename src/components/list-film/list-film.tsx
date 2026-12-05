import { FilmCard } from '../card/film-card';
import { type Film } from '../../types/types';
import { useState } from 'react';

type ListFilmProps = {
  films: Film[];
}

export function ListFilm ({ films }: ListFilmProps): JSX.Element {
  const [activeIdFilm, setActiveIdFilm] = useState<Film['id'] | null>(null);
  // eslint-disable-next-line no-console
  console.log('activeIdFilm: ', activeIdFilm);

  const handleCardHover = (filmId: Film['id'] | null) => {
    setActiveIdFilm(filmId);
  };

  const listFilm = films.map((film) => <FilmCard film={film} key={film.id} onCardHover={handleCardHover} />);

  return (
    <div className="catalog__films-list">
      {listFilm}
    </div>
  );
}
