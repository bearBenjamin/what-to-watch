type Film = {
  id: number;
  name: string;
  posterImage: string;
  previewImage: string;
  backgroundImage: string;
  backgroundColor: string;
  videoLink: string;
  previewVideoLink: string;
  description: string;
  rating: number;
  scoresCount: number;
  director: string;
  starring: string[];
  runTime: number;
  genre: string;
  released: number;
  isFavorite: boolean;
}

type Overview = Pick<Film, 'rating' | 'scoresCount' | 'description' | 'director' | 'starring'>
type Details = Pick<Film, 'director' | 'starring' | 'runTime' | 'genre' | 'released'>

type Review = {
  id: number;
  user: {
    id: number;
    name: string;
  };
  rating: number;
  comment: string;
  date: string;
};

export {
  type Film,
  type Overview,
  type Details,
  type Review
};
