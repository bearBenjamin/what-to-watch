import { MainPage, type PromoFilm } from '../../pages/main/main-page';
import LoginPage from '../../pages/login/login-page';
import MyList from '../../pages/my-list/my-list-page';
import MoviePage from '../../pages/movie-page/movie-page';
import AddReview from '../../pages/add-review/add-review';
import Player from '../../pages/player/player';
import NoFoundPage from '../../pages/no-found-page/no-found-page';
import PrivateRoute from '../../pages/private-route/private-route';
import { AppRoute, AuthorizationStatus } from '../../const';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

type AppProps = {
  countCard: number;
  infoPromo: PromoFilm;
};

function App({ countCard, infoPromo }: AppProps): JSX.Element {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path={AppRoute.Main}
          element={<MainPage countCard={countCard} infoPromo={infoPromo} />}
        />
        <Route path={AppRoute.LogIn} element={<LoginPage />} />
        <Route
          path={AppRoute.MyList}
          element={
            <PrivateRoute authorizationStatus={AuthorizationStatus.NoAuth}>
              <MyList />
            </PrivateRoute>
          }
        />
        <Route path={AppRoute.Film} element={<MoviePage />} />
        <Route
          path={AppRoute.AddReview}
          element={
            <PrivateRoute authorizationStatus={AuthorizationStatus.NoAuth}>
              <AddReview />
            </PrivateRoute>
          }
        />
        <Route path={AppRoute.Player} element={<Player />} />
        <Route path="*" element={<NoFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
