import { FilmCard } from '../card/film-card';
import { type Film } from '../../types/types';

type ListFilmProps = {
  films: Film[];
}

export function ListFilm ({ films }: ListFilmProps): JSX.Element {

  const listFilm = films.map((film) => <FilmCard film={film} key={film.id} />);

  return (
    <div className="catalog__films-list">
      {listFilm}
    </div>
  );
}
