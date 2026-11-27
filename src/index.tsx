import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './components/app/app';

const CARD_COUNT = 20;

const promoFilm = {
  titlePromo: 'The Grand Budapest Hotel',
  genrePromo: 'Drama',
  datePromo: '2014',
};

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement,
);

root.render(
  <React.StrictMode>
    <App countCard={CARD_COUNT} infoPromo={promoFilm} />
  </React.StrictMode>,
);
