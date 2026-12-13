const MAX_SIMILAR_FILMS_COUNT = 4;

const MIN_REVIEW_LENGTH = 50;
const MAX_REVIEW_LENGTH = 400;

const MAX_COUNT_RATING = 10;

const RATING_STARS = Array.from(
  { length: MAX_COUNT_RATING },
  (_, index) => index + 1,
).reverse();

enum AppRoute {
  Main = '/',
  LogIn = '/login',
  MyList = '/mylist',
  Film = '/films/:id',
  AddReview = '/films/:id/review',
  Player = '/player/:id'
}

enum AuthorizationStatus {
  Auth = 'AUTH',
  NoAuth = 'NO_AUTH',
  Unknow = 'UNKNOW'
}

enum FilmTab {
  Overview = 'Overview',
  Details = 'Details',
  Reviews = 'Reviews',
}

export { MAX_SIMILAR_FILMS_COUNT, MIN_REVIEW_LENGTH, MAX_REVIEW_LENGTH, RATING_STARS, AppRoute, AuthorizationStatus, FilmTab };
