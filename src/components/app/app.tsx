import { MainPage } from '../../pages/main/main-page';
import LoginPage from '../../pages/login/login-page';
import MyList from '../../pages/my-list/my-list-page';
import MoviePage from '../../pages/movie-page/movie-page';
import AddReview from '../../pages/add-review/add-review';
import Player from '../../pages/player/player';
import NoFoundPage from '../../pages/no-found-page/no-found-page';
import PrivateRoute from '../../pages/private-route/private-route';
import { AppRoute, AuthorizationStatus } from '../../const';
import { Review, type Film } from '../../types/types';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

type AppProps = {
  infoPromo: Film;
  films: Film[];
  reviews: Review[];
};

function App({ infoPromo, films, reviews }: AppProps): JSX.Element {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path={AppRoute.Main}
          element={<MainPage infoPromo={infoPromo} films={films} />}
        />
        <Route path={AppRoute.LogIn} element={<LoginPage />} />
        <Route
          path={AppRoute.MyList}
          element={
            <PrivateRoute authorizationStatus={AuthorizationStatus.Auth}>
              <MyList films={films} />
            </PrivateRoute>
          }
        />
        <Route path={AppRoute.Film} element={<MoviePage films={ films} reviews={reviews} />} />
        <Route
          path={AppRoute.AddReview}
          element={
            <PrivateRoute authorizationStatus={AuthorizationStatus.Auth}>
              <AddReview films={ films } />
            </PrivateRoute>
          }
        />
        <Route path={AppRoute.Player} element={<Player films={ films } />} />
        <Route path="*" element={<NoFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
