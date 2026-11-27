import { MainPage, type PromoFilm } from '../../pages/main/main-page';

type AppProps = {
  countCard: number;
  infoPromo: PromoFilm;
}

function App({countCard, infoPromo}: AppProps): JSX.Element {
  return (
    <MainPage countCard={countCard} infoPromo={infoPromo} />
  );
}

export default App;
