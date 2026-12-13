import { Film } from '../types/types';

const getRatingLevel = (rating: number): string => {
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

const findFilmById = (
  films: Film[],
  id: string | undefined,
): Film | undefined => films.find((film) => film.id === Number(id));

const getRunTimeDetails = (time: number): string => {
  const hours = Math.floor(time / 60);
  const minutes = time % 60;

  const result = `${hours}h ${minutes}m`;
  return result;
};

const getDateTime = (date: string) => date.split('T')[0];

const getDateHuman = (date: string) => new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

export {
  getRatingLevel,
  findFilmById,
  getRunTimeDetails,
  getDateTime,
  getDateHuman
};
