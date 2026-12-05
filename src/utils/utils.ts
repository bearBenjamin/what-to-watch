import { Film } from '../types/types';

export const getRatingLevel = (rating: number): string => {
  if (rating < 3) {
    return 'Bad';
  }
  if (rating < 5) {
    return 'Normal';
  }
  if (rating < 8) {
    return 'Good';
  }
  if (rating < 10) {
    return 'Very good';
  }
  return 'Awesome';
};

export const findFilmById = (
  films: Film[],
  id: string | undefined,
): Film | undefined => films.find((film) => film.id === Number(id));
